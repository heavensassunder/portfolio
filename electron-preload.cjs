"use strict";

const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("havenHost", Object.freeze({
  getStatus: () => ipcRenderer.invoke("haven:status"),
  selectPortableApp: () => ipcRenderer.invoke("haven:select-app"),
  createWorkspace: (payload) => ipcRenderer.invoke("haven:create-workspace", payload),
  launchWorkspace: (payload) => ipcRenderer.invoke("haven:launch-workspace", payload),
  deleteWorkspace: (payload) => ipcRenderer.invoke("haven:delete-workspace", payload),
  openWindowsFeatures: () => ipcRenderer.invoke("haven:open-features"),
}));
