const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronStore', {
  isDesktop: true,
  readAll: () => ipcRenderer.sendSync('store:readAll'),
  setItem: (key, value) => ipcRenderer.sendSync('store:setItem', key, value),
  removeItem: (key) => ipcRenderer.sendSync('store:removeItem', key),
  getDataPath: () => ipcRenderer.sendSync('store:getPath'),
});

contextBridge.exposeInMainWorld('electronUpdater', {
  isDesktopUpdater: true,
  installOtaUpdate: (baseUrl) => ipcRenderer.invoke('updater:installOta', baseUrl),
  getOtaStatus: () => ipcRenderer.sendSync('updater:getStatus'),
});

contextBridge.exposeInMainWorld('electronPdf', {
  savePdfWithDialog: (filename, base64Data) =>
    ipcRenderer.invoke('pdf:saveWithDialog', filename, base64Data),
  printHtmlWithDialog: (filename, htmlContent) =>
    ipcRenderer.invoke('pdf:printHtmlWithDialog', filename, htmlContent),
});
