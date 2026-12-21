const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('settings', {
  state: () => ipcRenderer.invoke('settings'),
  licenses: () => ipcRenderer.invoke('licenses'),
  change: (key, value) => ipcRenderer.invoke('preference',key,value),
  previewSound: () => ipcRenderer.invoke('preview-sound'),
  adjustVolume: volume => ipcRenderer.invoke('adjust-volume',volume),
  adjustFrame: (key, value) => ipcRenderer.invoke('adjust-frame',key,value),
  adjustColour: hue => ipcRenderer.invoke('adjust-colour',hue),
  testReadout: () => ipcRenderer.invoke('test-readout'),
  connect: secret => ipcRenderer.invoke('connect',secret),
  disconnect: () => ipcRenderer.invoke('disconnect'),
  forget: () => ipcRenderer.invoke('forget'),
  listen: callback => ipcRenderer.on('state', (_,state) => callback(state)),
})
