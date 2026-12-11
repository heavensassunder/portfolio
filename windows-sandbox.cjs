"use strict";

const path = require("node:path");

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function resolveSafeWindowsPath(rootPath, relativePath) {
  if (typeof rootPath !== "string" || !path.win32.isAbsolute(rootPath)) {
    throw new TypeError("The app package path must be an absolute Windows path.");
  }
  if (typeof relativePath !== "string" || relativePath.trim() === "" || path.win32.isAbsolute(relativePath)) {
    throw new TypeError("The executable must be relative to the app package folder.");
  }
  const root = path.win32.resolve(rootPath);
  const executable = path.win32.resolve(root, relativePath);
  const remainder = path.win32.relative(root, executable);
  if (!remainder || remainder === ".." || remainder.startsWith(`..${path.win32.sep}`) || path.win32.isAbsolute(remainder)) {
    throw new TypeError("The executable path must remain inside the app package folder.");
  }
  return executable;
}

function buildSandboxConfig(hostAppFolder, relativeExecutable) {
  if (typeof hostAppFolder !== "string" || !path.win32.isAbsolute(hostAppFolder)) {
    throw new TypeError("The mapped app folder must be an absolute Windows path.");
  }
  const hostFolder = path.win32.resolve(hostAppFolder);
  const sandboxExecutable = path.win32.join("C:\\HavenApp", path.win32.normalize(relativeExecutable));
  // Resolve against the mapped guest folder too; reject traversal before writing XML.
  resolveSafeWindowsPath("C:\\HavenApp", relativeExecutable);

  return `<?xml version="1.0" encoding="UTF-8"?>\n` +
`<Configuration>\n` +
`  <vGPU>Disable</vGPU>\n` +
`  <Networking>Disable</Networking>\n` +
`  <AudioInput>Disable</AudioInput>\n` +
`  <VideoInput>Disable</VideoInput>\n` +
`  <PrinterRedirection>Disable</PrinterRedirection>\n` +
`  <ClipboardRedirection>Disable</ClipboardRedirection>\n` +
`  <ProtectedClient>Enable</ProtectedClient>\n` +
`  <MappedFolders>\n` +
`    <MappedFolder>\n` +
`      <HostFolder>${escapeXml(hostFolder)}</HostFolder>\n` +
`      <SandboxFolder>C:\\HavenApp</SandboxFolder>\n` +
`      <ReadOnly>true</ReadOnly>\n` +
`    </MappedFolder>\n` +
`  </MappedFolders>\n` +
`  <LogonCommand>\n` +
`    <Command>${escapeXml(`"${sandboxExecutable}"`)}</Command>\n` +
`  </LogonCommand>\n` +
`</Configuration>\n`;
}

module.exports = { buildSandboxConfig, escapeXml, resolveSafeWindowsPath };
