import {app, BrowserWindow, ipcMain} from "electron"
import { fileURLToPath } from "node:url"
import { consultar } from "./modules/monitor.js"

ipcMain.handle("consultar", () => consultar())

app.whenReady().then(()=>{
    const janela = new BrowserWindow({
        width: 900,
        height: 650,
        webPreferences: {
            preload: fileURLToPath(new URL("./preload.cjs", import.meta.url)), contextIsolation: true, nodeIntegration: false, sandbox:true
        }
    })
    janela.loadFile(fileURLToPath(new URL("./index.html", import.meta.url)))
})

app.on("window-all-closed", ()=> app.quit())