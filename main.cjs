/* eslint-env node */
const { app, BrowserWindow, ipcMain } = require('electron');
const { execFile } = require('child_process');
const path = require('path');

const enginePath = app.isPackaged
  ? path.join(process.resourcesPath, 'engine', 'CinemaEngin.exe')
  : path.resolve(__dirname, 'CinemaEngin', 'bin', 'Release', 'net10.0', 'win-x64', 'publish', 'CinemaEngin.exe');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    backgroundColor: '#080808',
    autoHideMenuBar: true, // Remove a barra de menu feia de cima
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    }
  });

  // Ajuste aqui: path.join(__dirname, 'dist', 'index.html')
  if (app.isPackaged) {
    win.loadFile(path.join(__dirname, 'dist', 'index.html'));
  } else {
    win.loadURL('http://localhost:5173');
  }
}

ipcMain.handle('emitir-bilhete', async (event, dados) => {
  return new Promise((resolve) => {
    execFile(enginePath, [dados.filme, dados.tipo, dados.assento], (error, stdout) => {
      if (error) {
        resolve({ sucesso: false, erro: "Motor C# offline." });
        return;
      }
      const linhas = stdout.split('\n');
      const bilhete = {};
      linhas.forEach(l => {
        const [chave, valor] = l.split('|');
        if (chave && valor) bilhete[chave.toLowerCase().trim()] = valor.trim();
      });
      resolve({ sucesso: true, bilhete });
    });
  });
});

app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });