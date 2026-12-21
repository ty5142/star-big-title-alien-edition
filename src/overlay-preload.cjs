const { contextBridge, ipcRenderer } = require('electron')
contextBridge.exposeInMainWorld('titles', {
  listen: callback => ipcRenderer.on('title', (_, value) => callback(value)),
  onClear: callback => ipcRenderer.on('clear-title', (_,finishSound) => callback(finishSound)),
  onVolume: callback => ipcRenderer.on('sound-volume', (_,volume) => callback(volume)),
  onPreview: callback => ipcRenderer.on('preview-sound', () => callback()),
  onLoops: callback => ipcRenderer.on('loops', (_,loops) => callback(loops)),
  onColour: callback => ipcRenderer.on('colour', (_,rgb) => callback(rgb)),
  onFrame: callback => ipcRenderer.on('frame', (_,frame) => callback(frame)),
  ready: id => ipcRenderer.send('title-ready', id),
})
