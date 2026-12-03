// Preload: expoe somente a operacao de consulta ao Renderer.
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('sistema', {
  consultar: () => ipcRenderer.invoke('consultar')
});
