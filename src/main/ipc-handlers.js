/**
 * UniDesk - IPC Handlers
 * Secure inter-process communication bridge between Main and Renderer processes.
 */

const { ipcMain, app } = require('electron');
const storage = require('./storage');

function setupIpcHandlers(mainWindow) {
  // Database operations
  ipcMain.handle('db:read-all', async () => {
    return storage.readAll();
  });

  ipcMain.handle('db:get', async (event, key) => {
    return storage.get(key);
  });

  ipcMain.handle('db:set', async (event, { key, value }) => {
    return storage.set(key, value);
  });

  ipcMain.handle('db:get-path', async () => {
    return storage.getDatabasePath();
  });

  // Application diagnostic metadata
  ipcMain.handle('app:get-info', async () => {
    return {
      appName: 'UniDesk',
      appVersion: app.getVersion(),
      electronVersion: process.versions.electron,
      chromeVersion: process.versions.chrome,
      nodeVersion: process.versions.node,
      platform: process.platform,
      arch: process.arch,
      userDataPath: app.getPath('userData'),
      databasePath: storage.getDatabasePath()
    };
  });

  // Window management handlers (cross-platform controls)
  ipcMain.handle('window:minimize', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.minimize();
    }
  });

  ipcMain.handle('window:maximize', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      if (mainWindow.isMaximized()) {
        mainWindow.unmaximize();
      } else {
        mainWindow.maximize();
      }
      return mainWindow.isMaximized();
    }
    return false;
  });

  ipcMain.handle('window:close', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.close();
    }
  });

  ipcMain.handle('window:is-maximized', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      return mainWindow.isMaximized();
    }
    return false;
  });
}

module.exports = { setupIpcHandlers };
