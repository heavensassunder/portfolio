"use strict";

const path = require("node:path");
const { packager } = require("@electron/packager");

const projectRoot = path.resolve(__dirname, "..");
const outputDirectory = path.join(projectRoot, "release");
const ignored = [
  /[\\/]\.git(?:[\\/]|$)/,
  /[\\/]node_modules(?:[\\/]|$)/,
  /[\\/]release(?:[\\/]|$)/,
  /[\\/]\.arena-build(?:[\\/]|$)/,
  /[\\/]tests?(?:[\\/]|$)/,
  /[\\/]Haven-Windows-11-Source\.zip$/,
];

async function main() {
  const packages = await packager({
    dir: projectRoot,
    name: "Haven",
    platform: "win32",
    arch: "x64",
    electronVersion: "45.7.0",
    out: outputDirectory,
    overwrite: true,
    prune: true,
    asar: true,
    ignore: ignored,
  });
  for (const packagePath of packages) console.log(`Windows app bundle created: ${packagePath}`);
  console.log("Run Haven.exe from inside the generated Haven-win32-x64 folder. Keep its neighbouring files together.");
}

main().catch((error) => {
  console.error("Windows packaging failed:", error);
  process.exitCode = 1;
});
