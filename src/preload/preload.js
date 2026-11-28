/**
 * UniDesk - Secure Preload Bridge
 * Uses contextBridge to expose isolated, minimal, safe APIs to the renderer.
 * Enforces: contextIsolation = true, nodeIntegration = false, sandbox = true.
 */

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  storage: {
    readAll: () => ipcRenderer.invoke('db:read-all'),
    get: (key) => ipcRenderer.invoke('db:get', key),
    set: (key, value) => ipcRenderer.invoke('db:set', { key, value }),
    getDatabasePath: () => ipcRenderer.invoke('db:get-path')
  },
  app: {
    getInfo: () => ipcRenderer.invoke('app:get-info')
  },
  window: {
    minimize: () => ipcRenderer.invoke('window:minimize'),
    maximize: () => ipcRenderer.invoke('window:maximize'),
    close: () => ipcRenderer.invoke('window:close'),
    isMaximized: () => ipcRenderer.invoke('window:is-maximized')
  },
  platform: process.platform
});
