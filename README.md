# Haven — disposable Windows app workspaces

Haven is a Windows desktop launcher focused on privacy through **isolation**, not host-wide identifier spoofing. The first desktop build uses Windows Sandbox to run a selected portable app in a fresh guest. The real host's machine ID, serial numbers, MAC address, registry, and original app folder are not rewritten.

## What the Windows desktop build does

- Lets you choose a **dedicated folder containing a portable app** and the `.exe` inside it.
- Copies that folder to `%LOCALAPPDATA%\Haven\workspaces\<id>\app`; the original folder is left untouched.
- Generates a `.wsb` profile that mounts Haven's copy read-only, disables networking, clipboard redirection, camera/microphone input, printer redirection, and vGPU, then starts the selected executable.
- Uses a fresh, disposable Windows Sandbox session. Guest changes are discarded when its window closes. Delete the workspace to remove Haven's copied package.
- Keeps workspace metadata and copies on that PC; there is no account, telemetry, or cloud sync.

The initial version does **not** clone arbitrary installed programs. Apps that require installation, registry state, services, or files outside their selected portable folder are unsupported. Windows Sandbox provides a guest environment; it does not guarantee that every application-readable hardware attribute is hidden or create a custom spoofed hardware identity. Location masking is not claimed. Network is disabled by default.

## Requirements

- Windows 11 Pro, Enterprise, or Education, x64.
- The **Windows Sandbox** optional feature enabled; a restart may be required.
- Hardware virtualization enabled in firmware and supported by Windows.
- A portable app folder. Do not select a folder containing personal files.

To enable the feature manually: open **Turn Windows features on or off**, check **Windows Sandbox**, apply, and restart. Haven can open that Windows Features panel, but it does not silently enable system features or request administrator access.

## Run from source on Windows

Requires Node.js 22.12.0 or newer (current LTS recommended). In PowerShell, from the project folder:

```powershell
npm install
npm run desktop
```

To build a Windows x64 app bundle:

```powershell
npm run build:win
```

The output is `release\Haven-win32-x64\Haven.exe` plus its neighbouring Electron runtime files. Keep the whole output folder together; this is a portable app bundle, not a single-file installer. The build downloads the Windows Electron runtime from GitHub.

The browser-only design preview remains available with `npm start`; on a local PC set `$env:HOST = "127.0.0.1"` first. It cannot launch or isolate apps.

## Privacy and limitations

Haven deliberately avoids changing host identifiers. It does not modify the Windows machine GUID, firmware/SMBIOS serials, physical MAC address, or registry to spoof identity. Windows Sandbox supplies the guest environment; some attributes may still be visible to apps, so this is not an anonymity or anti-fingerprinting guarantee.

Only the selected portable app folder is copied and exposed to the guest, read-only. Windows Sandbox networking, clipboard, audio/video input, printer redirection, and vGPU are disabled in the generated profile. Other Windows resource surfaces are not claimed as blocked unless they are explicitly listed and verified. The guest is disposable; user data written inside it is lost when Sandbox closes.
