const { contextBridge, ipcRenderer } = require("electron")
contextBridge.exposeInMainWorld("sistema",{consultar: ()=>ipcRenderer.invoke("consultar")})