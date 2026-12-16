const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronStore', {
  isDesktop: true,
  readAll: () => ipcRenderer.sendSync('store:readAll'),
  setItem: (key, value) => ipcRenderer.sendSync('store:setItem', key, value),
  removeItem: (key) => ipcRenderer.sendSync('store:removeItem', key),
  getDataPath: () => ipcRenderer.sendSync('store:getPath'),
});
