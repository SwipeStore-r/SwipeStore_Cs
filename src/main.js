const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1100,
    height: 750,
    icon: path.join(__dirname, '../assets/icon.png'),
    backgroundColor: '#000000',
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  mainWindow.loadFile(path.join(__dirname, 'index.html'));

  // Handle web app popups cleanly (no URL bar, no right-click Inspect)
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    const webAppWin = new BrowserWindow({
      width: 1024,
      height: 720,
      icon: path.join(__dirname, '../assets/icon.png'),
      autoHideMenuBar: true,
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true
      }
    });

    webAppWin.loadURL(url);
    webAppWin.webContents.on('context-menu', (e) => e.preventDefault());

    return { action: 'deny' };
  });
}

app.whenReady().then(createWindow);
