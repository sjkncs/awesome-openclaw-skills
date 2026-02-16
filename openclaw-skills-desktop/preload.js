const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('openclaw', {
  installSkill: (slug) => ipcRenderer.invoke('install-skill', slug),
  getInstalledSkills: () => ipcRenderer.invoke('get-installed-skills'),
  getVersion: () => ipcRenderer.invoke('get-openclaw-version'),
  onGatewayStatus: (callback) => ipcRenderer.on('gateway-status', (_, data) => callback(data)),
  onGatewayMessage: (callback) => ipcRenderer.on('gateway-message', (_, data) => callback(data))
});
