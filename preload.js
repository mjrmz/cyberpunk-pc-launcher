const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('launcher', {
  onAdminShortcut: (callback) => {
    ipcRenderer.on('show-admin-overlay', callback);
  }
});