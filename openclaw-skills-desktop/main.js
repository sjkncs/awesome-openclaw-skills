const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { exec } = require('child_process');
const WebSocket = require('ws');

let mainWindow;
let wsConnection = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 900,
    minHeight: 600,
    title: 'OpenClaw Skills Manager',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    },
    backgroundColor: '#0f172a',
    show: false
  });

  mainWindow.loadFile('index.html');
  mainWindow.once('ready-to-show', () => mainWindow.show());
  mainWindow.on('closed', () => { mainWindow = null; });
}

// Connect to local OpenClaw Gateway
function connectToGateway() {
  const gatewayUrl = 'ws://127.0.0.1:18789';
  try {
    wsConnection = new WebSocket(gatewayUrl);
    wsConnection.on('open', () => {
      if (mainWindow) mainWindow.webContents.send('gateway-status', { connected: true, url: gatewayUrl });
    });
    wsConnection.on('message', (data) => {
      if (mainWindow) mainWindow.webContents.send('gateway-message', data.toString());
    });
    wsConnection.on('close', () => {
      if (mainWindow) mainWindow.webContents.send('gateway-status', { connected: false, url: gatewayUrl });
      setTimeout(connectToGateway, 5000);
    });
    wsConnection.on('error', () => {
      if (mainWindow) mainWindow.webContents.send('gateway-status', { connected: false, url: gatewayUrl });
    });
  } catch (e) {
    if (mainWindow) mainWindow.webContents.send('gateway-status', { connected: false, url: gatewayUrl });
  }
}

// Install a skill via ClawHub CLI
ipcMain.handle('install-skill', async (event, skillSlug) => {
  return new Promise((resolve) => {
    exec(`npx clawhub@latest install ${skillSlug} --yes`, { timeout: 120000 }, (error, stdout, stderr) => {
      if (error) {
        resolve({ success: false, message: stderr || error.message });
      } else {
        resolve({ success: true, message: stdout });
      }
    });
  });
});

// Get installed skills
ipcMain.handle('get-installed-skills', async () => {
  const skillsDir = path.join(process.env.USERPROFILE || process.env.HOME, '.openclaw', 'workspace', 'skills');
  const fs = require('fs');
  try {
    const dirs = fs.readdirSync(skillsDir, { withFileTypes: true })
      .filter(d => d.isDirectory())
      .map(d => d.name);
    return { success: true, skills: dirs };
  } catch (e) {
    return { success: false, skills: [], message: e.message };
  }
});

// Get OpenClaw version
ipcMain.handle('get-openclaw-version', async () => {
  return new Promise((resolve) => {
    exec('openclaw --version', { timeout: 10000 }, (error, stdout) => {
      if (error) resolve({ version: 'Not installed' });
      else resolve({ version: stdout.trim().split('\n').pop().trim() });
    });
  });
});

app.whenReady().then(() => {
  createWindow();
  connectToGateway();
});

app.on('window-all-closed', () => {
  if (wsConnection) wsConnection.close();
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
