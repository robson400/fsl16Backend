// Main: cria a janela e executa as consultas ao sistema operacional.
import { app, BrowserWindow, ipcMain } from 'electron';
import { fileURLToPath } from 'node:url';
import { consultar } from './modules/monitor.js';

function criarJanela() {
  const janela = new BrowserWindow({
    width: 960,
    height: 730,
    minWidth: 460,
    minHeight: 500,
    backgroundColor: '#0c111b',
    autoHideMenuBar: true,
    webPreferences: {
      preload: fileURLToPath(new URL('./preload.cjs', import.meta.url)),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });
  janela.removeMenu();
  janela.loadFile(fileURLToPath(new URL('./index.html', import.meta.url)));
}

ipcMain.handle('consultar', () => consultar());

app.whenReady().then(() => {
  criarJanela();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) criarJanela();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
