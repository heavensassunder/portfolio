"use strict";

const { app, BrowserWindow, dialog, ipcMain } = require("electron");
const fs = require("node:fs/promises");
const path = require("node:path");
const { randomUUID } = require("node:crypto");
const { spawn } = require("node:child_process");
const { buildSandboxConfig, resolveSafeWindowsPath } = require("./windows-sandbox.cjs");

const PRODUCT_NAME = "Haven";
const MAX_PACKAGE_BYTES = 1024 * 1024 * 1024;
const MAX_PACKAGE_FILES = 20000;
const pendingSelections = new Map();
let mainWindow = null;

app.setName(PRODUCT_NAME);
const localAppData = process.env.LOCALAPPDATA || path.join(app.getPath("userData"), "Local");
app.setPath("userData", path.join(localAppData, PRODUCT_NAME));

function assertWindows() {
  if (process.platform !== "win32") {
    throw new Error("The Haven desktop executable currently supports Windows 11 only.");
  }
}

function assertWorkspaceId(id) {
  if (typeof id !== "string" || !/^[a-z0-9-]{8,64}$/i.test(id)) {
    throw new TypeError("Invalid workspace identifier.");
  }
  return id;
}

function getSandboxExecutable() {
  const windowsDirectory = process.env.WINDIR || "C:\\Windows";
  return path.join(windowsDirectory, "System32", "WindowsSandbox.exe");
}

async function sandboxStatus() {
  if (process.platform !== "win32") {
    return {
      platform: process.platform,
      available: false,
      message: "Windows Sandbox can only be checked from the packaged Windows app.",
    };
  }
  const executable = getSandboxExecutable();
  try {
    await fs.access(executable);
    return {
      platform: "win32",
      available: true,
      message: "Windows Sandbox executable detected. Virtualization and Windows policy still determine whether a session can launch.",
    };
  } catch {
    return {
      platform: "win32",
      available: false,
      message: "Windows Sandbox is not detected. Enable the optional Windows feature and restart the PC.",
    };
  }
}

async function selectPortableApp() {
  assertWindows();
  const folderChoice = await dialog.showOpenDialog(mainWindow, {
    title: "Choose a dedicated portable app folder",
    buttonLabel: "Choose folder",
    properties: ["openDirectory", "createDirectory"],
  });
  if (folderChoice.canceled || !folderChoice.filePaths[0]) return { canceled: true };

  const folderPath = await fs.realpath(folderChoice.filePaths[0]);
  const executableChoice = await dialog.showOpenDialog(mainWindow, {
    title: "Choose the app executable inside that folder",
    buttonLabel: "Choose .exe",
    defaultPath: folderPath,
    properties: ["openFile"],
    filters: [{ name: "Windows executable", extensions: ["exe"] }],
  });
  if (executableChoice.canceled || !executableChoice.filePaths[0]) return { canceled: true };

  const executablePath = await fs.realpath(executableChoice.filePaths[0]);
  const relativeExecutable = path.relative(folderPath, executablePath);
  if (!relativeExecutable || relativeExecutable === ".." || relativeExecutable.startsWith(`..${path.sep}`) || path.isAbsolute(relativeExecutable)) {
    throw new Error("Choose an .exe located inside the dedicated app folder.");
  }
  const executableStat = await fs.stat(executablePath);
  if (!executableStat.isFile() || path.extname(executablePath).toLowerCase() !== ".exe") {
    throw new Error("The selected file is not a Windows .exe.");
  }

  // The original path stays in the main process only. The renderer receives a short-lived token.
  const token = randomUUID();
  pendingSelections.clear();
  pendingSelections.set(token, {
    folderPath,
    relativeExecutable,
    folderName: path.basename(folderPath),
    executableName: path.basename(executablePath),
  });
  return {
    canceled: false,
    token,
    folderName: path.basename(folderPath),
    executableName: path.basename(executablePath),
    appName: path.parse(executablePath).name,
  };
}

async function copyDedicatedPackage(source, destination) {
  const sourceRoot = await fs.realpath(source);
  const tally = { files: 0, bytes: 0 };

  async function assertInsideSourceRoot(sourcePath) {
    const actualPath = await fs.realpath(sourcePath);
    const relative = path.relative(sourceRoot, actualPath);
    if (!relative || relative === ".." || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
      throw new Error("The app folder contains a link or junction that points outside the selected folder.");
    }
  }

  async function copyDirectory(from, to) {
    const entries = await fs.readdir(from, { withFileTypes: true });
    await fs.mkdir(to, { recursive: true });
    for (const entry of entries) {
      const sourcePath = path.join(from, entry.name);
      const destinationPath = path.join(to, entry.name);
      await assertInsideSourceRoot(sourcePath);
      if (entry.isSymbolicLink()) {
        throw new Error(`The app folder contains a symbolic link (${entry.name}). Remove links and try again.`);
      }
      if (entry.isDirectory()) {
        await copyDirectory(sourcePath, destinationPath);
      } else if (entry.isFile()) {
        const stat = await fs.stat(sourcePath);
        if (stat.nlink > 1) throw new Error(`The app folder contains a hard-linked file (${entry.name}); remove it and try again.`);
        tally.files += 1;
        tally.bytes += stat.size;
        if (tally.files > MAX_PACKAGE_FILES) throw new Error("The selected app folder has too many files to package safely.");
        if (tally.bytes > MAX_PACKAGE_BYTES) throw new Error("The selected app folder is larger than 1 GB.");
        await fs.copyFile(sourcePath, destinationPath);
      } else {
        throw new Error(`The app folder contains an unsupported item (${entry.name}).`);
      }
    }
  }

  await copyDirectory(source, destination);
  return tally;
}

function workspaceDirectory(id) {
  return path.join(app.getPath("userData"), "workspaces", assertWorkspaceId(id));
}

async function createWorkspacePackage({ id, token }) {
  assertWindows();
  const workspaceId = assertWorkspaceId(id);
  if (typeof token !== "string" || !pendingSelections.has(token)) {
    throw new Error("Select the portable app folder again before saving this workspace.");
  }
  const selection = pendingSelections.get(token);
  const root = workspaceDirectory(workspaceId);
  const stagingRoot = path.join(app.getPath("userData"), "staging", `${workspaceId}-${randomUUID()}`);
  const packageDirectory = path.join(stagingRoot, "app");

  try {
    const sourceExecutable = resolveSafeWindowsPath(selection.folderPath, selection.relativeExecutable);
    await fs.access(sourceExecutable);
    await copyDedicatedPackage(selection.folderPath, packageDirectory);
    const copiedExecutable = resolveSafeWindowsPath(packageDirectory, selection.relativeExecutable);
    await fs.access(copiedExecutable);
    await fs.mkdir(path.dirname(root), { recursive: true });
    await fs.rm(root, { recursive: true, force: true });
    await fs.rename(stagingRoot, root);
  } catch (error) {
    await fs.rm(stagingRoot, { recursive: true, force: true }).catch(() => {});
    throw error;
  }

  pendingSelections.delete(token);
  return {
    ok: true,
    executableRelative: selection.relativeExecutable,
    folderName: selection.folderName,
    executableName: selection.executableName,
  };
}

async function launchWorkspace({ id, executableRelative }) {
  assertWindows();
  const status = await sandboxStatus();
  if (!status.available) throw new Error(status.message);
  const packageDirectory = path.join(workspaceDirectory(id), "app");
  const executable = resolveSafeWindowsPath(packageDirectory, executableRelative);
  await fs.access(executable);

  const sandboxConfig = buildSandboxConfig(packageDirectory, executableRelative);
  const sessionsDirectory = path.join(app.getPath("userData"), "sessions");
  await fs.mkdir(sessionsDirectory, { recursive: true });
  const configPath = path.join(sessionsDirectory, `${assertWorkspaceId(id)}-${randomUUID()}.wsb`);
  await fs.writeFile(configPath, sandboxConfig, { encoding: "utf8", flag: "wx" });

  const sandboxProcess = spawn(getSandboxExecutable(), [configPath], {
    detached: true,
    stdio: "ignore",
    windowsHide: false,
  });
  await new Promise((resolve, reject) => {
    sandboxProcess.once("error", reject);
    sandboxProcess.once("spawn", resolve);
  });
  sandboxProcess.unref();
  return { ok: true, message: "A fresh Windows Sandbox session was started." };
}

async function deleteWorkspacePackage(id) {
  assertWindows();
  const workspaceId = assertWorkspaceId(id);
  const target = workspaceDirectory(workspaceId);
  await fs.rm(target, { recursive: true, force: true });
  const sessionsDirectory = path.join(app.getPath("userData"), "sessions");
  const sessionFiles = await fs.readdir(sessionsDirectory).catch(() => []);
  await Promise.all(sessionFiles
    .filter((name) => name.startsWith(`${workspaceId}-`) && name.endsWith(".wsb"))
    .map((name) => fs.rm(path.join(sessionsDirectory, name), { force: true })));
  return { ok: true };
}

async function openWindowsFeatures() {
  assertWindows();
  const executable = path.join(process.env.WINDIR || "C:\\Windows", "System32", "OptionalFeatures.exe");
  const child = spawn(executable, [], { detached: true, stdio: "ignore", windowsHide: false });
  await new Promise((resolve, reject) => {
    child.once("error", reject);
    child.once("spawn", resolve);
  });
  child.unref();
  return { ok: true };
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1390,
    height: 930,
    minWidth: 920,
    minHeight: 680,
    backgroundColor: "#f5f7f4",
    title: PRODUCT_NAME,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, "electron-preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
    },
  });

  mainWindow.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  mainWindow.webContents.on("will-navigate", (event, url) => {
    if (!url.startsWith("file://")) event.preventDefault();
  });
  mainWindow.once("ready-to-show", () => mainWindow.show());
  mainWindow.on("closed", () => { mainWindow = null; });
  mainWindow.loadFile(path.join(__dirname, "public", "index.html"));
}

ipcMain.handle("haven:status", sandboxStatus);
ipcMain.handle("haven:select-app", async () => {
  try { return await selectPortableApp(); }
  catch (error) { return { error: error.message || "Could not select the app folder." }; }
});
ipcMain.handle("haven:create-workspace", async (_event, payload) => {
  try { return await createWorkspacePackage(payload || {}); }
  catch (error) { return { error: error.message || "Could not copy the app package." }; }
});
ipcMain.handle("haven:launch-workspace", async (_event, payload) => {
  try { return await launchWorkspace(payload || {}); }
  catch (error) { return { error: error.message || "Windows Sandbox could not be started." }; }
});
ipcMain.handle("haven:delete-workspace", async (_event, payload) => {
  try { return await deleteWorkspacePackage(payload?.id); }
  catch (error) { return { error: error.message || "Could not remove the local app package." }; }
});
ipcMain.handle("haven:open-features", async () => {
  try { return await openWindowsFeatures(); }
  catch (error) { return { error: error.message || "Could not open Windows Features." }; }
});

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
app.on("before-quit", () => { pendingSelections.clear(); });
