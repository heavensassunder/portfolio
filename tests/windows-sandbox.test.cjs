"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { buildSandboxConfig, resolveSafeWindowsPath } = require("../windows-sandbox.cjs");

test("strict Sandbox profile disables shared host capabilities and maps the package read-only", () => {
  const xml = buildSandboxConfig("C:\\Users\\Tester\\AppData\\Local\\Haven\\workspaces\\demo\\app", "bin\\portable.exe");
  assert.match(xml, /<Networking>Disable<\/Networking>/);
  assert.match(xml, /<ClipboardRedirection>Disable<\/ClipboardRedirection>/);
  assert.match(xml, /<AudioInput>Disable<\/AudioInput>/);
  assert.match(xml, /<VideoInput>Disable<\/VideoInput>/);
  assert.match(xml, /<PrinterRedirection>Disable<\/PrinterRedirection>/);
  assert.match(xml, /<vGPU>Disable<\/vGPU>/);
  assert.match(xml, /<ReadOnly>true<\/ReadOnly>/);
  assert.match(xml, /<ProtectedClient>Enable<\/ProtectedClient>/);
  assert.match(xml, /<SandboxFolder>C:\\HavenApp<\/SandboxFolder>/);
});

test("XML values are escaped before being written to a Sandbox profile", () => {
  const xml = buildSandboxConfig("C:\\Apps\\Research & Notes", "sample.exe");
  assert.match(xml, /Research &amp; Notes/);
});

test("only relative executable paths inside the package folder are accepted", () => {
  assert.equal(
    resolveSafeWindowsPath("C:\\HavenApp", "tools\\portable.exe"),
    "C:\\HavenApp\\tools\\portable.exe",
  );
  assert.throws(() => resolveSafeWindowsPath("C:\\HavenApp", "..\\outside.exe"), /inside/);
  assert.throws(() => resolveSafeWindowsPath("C:\\HavenApp", "D:\\outside.exe"), /relative/);
});
