const path = require('node:path')
const fs = require('node:fs')
const { BrowserWindow, screen, ipcMain } = require('electron')
const { gameRect } = require('./game-window.cjs')
const { readout } = require('./readout.cjs')
const idleSize = { width:64, height:64 }
// Long enough for the lines to type out and be read.
const HOLD_MS = 10000
const SAMPLE = [
  { id:'StantonSolarSystem', display_name:'Stanton System' }, { id:'StantonStar', display_name:'Stanton' },
  { id:'Stanton1', display_name:'Hurston' }, { id:'Stanton1a', display_name:'Arial' },
  { id:'Stanton1a_HurdynMining_HDMSBezdek', display_name:'HDMS-Bezdek' },
]
const SAMPLE_READINGS = { jurisdiction:{ id:'sample', display_name:'Hurston Dynamics' }, seated:false,
  gravity:0.32, temperature:-41, radiation:0, breathable:false, pressure:0.2 }

function createOverlay() {
  const window = new BrowserWindow({
    show:false, ...idleSize, transparent:true, frame:false, backgroundColor:'#00000000',
    focusable:false, skipTaskbar:true, hasShadow:false, resizable:false, movable:false,
    fullscreenable:false, minimizable:false, maximizable:false,
    webPreferences: { preload:path.join(__dirname,'overlay-preload.cjs'), partition:'overlay',
      contextIsolation:true, sandbox:true, nodeIntegration:false, backgroundThrottling:false,
      autoplayPolicy:'no-user-gesture-required' },
  })
  window.setIgnoreMouseEvents(true)
  window.setAlwaysOnTop(true, 'screen-saver')
  window.webContents.setWindowOpenHandler(() => ({ action:'deny' }))
  window.webContents.on('will-navigate', event => event.preventDefault())
  // Windows fades in a newly shown native window. Keep it mapped and switch
  // only the text, with a tiny empty surface between titles.
  const loaded = window.loadFile(path.join(__dirname, 'overlay.html')).then(() => {
    if (window.isDestroyed()) return
    window.showInactive()
    // Looping sounds play through Web Audio, which loops without a gap.
    const read = name => fs.readFileSync(path.join(__dirname, name))
    window.webContents.send('loops', { hum:read('hum.wav'), chatter:read('chatter.wav') })
  })
  let id = 0, checking, timeout, live = false, visible = false, matchTint = true, base = [125,255,168]

  function hide(finishSound = false) {
    if (!live && !timeout && !pending) return
    ++id
    visible = false
    clearInterval(checking)
    clearTimeout(timeout)
    live = false
    timeout = pending = null
    if (!window.isDestroyed()) {
      window.webContents.send('clear-title',finishSound)
      // After a natural end, leave room for the power-off animation.
      const token = id
      const shrink = () => {
        if (token === id && !window.isDestroyed()) window.setBounds({ ...window.getBounds(), ...idleSize })
      }
      if (finishSound) setTimeout(shrink, 420)
      else shrink()
    }
  }

  function follow() {
    const bounds = gameRect()
    if (!bounds) {
      hide()
      return false
    }
    const target = screen.screenToDipRect(null, bounds)
    const last = window.getBounds()
    if (Object.keys(target).some(k => last[k] !== target[k])) window.setBounds(target)
    return true
  }

  let pending
  function ready(event, token) {
    if (window.isDestroyed() || event.sender !== window.webContents || pending !== token) return
    pending = null
    if (live && !follow()) return
    if (live) checking = setInterval(follow, 100)
    timeout = setTimeout(() => hide(true), HOLD_MS)
  }
  ipcMain.on('title-ready', ready)

  function show(place, mode, previewBounds, sample) {
    hide()
    if (mode === 'off') return false
    live = !previewBounds
    if (previewBounds) window.setBounds(previewBounds)
    else if (!follow()) return false
    const token = ++id
    pending = token
    visible = true
    loaded.then(() => {
      if (token === id && !window.isDestroyed()) {
        window.webContents.send('title',
          { ...readout(place, sample?.hierarchy, sample?.readings, mode, matchTint, base), id:token })
      }
    })
    return true
  }

  function destroy() {
    hide()
    ipcMain.removeListener('title-ready', ready)
    if (!window.isDestroyed()) window.destroy()
  }
  function sound(channel, volume) {
    loaded.then(() => {
      if (!window.isDestroyed()) window.webContents.send(channel,volume)
    })
  }
  // A sample readout on the game window, or on the main screen when the game
  // is not in front, so the frame can be sized and placed without travelling.
  function test(mode) {
    const game = gameRect()
    const bounds = game ? screen.screenToDipRect(null, game) : screen.getPrimaryDisplay().bounds
    return show(SAMPLE.at(-1), mode, bounds, { hierarchy:SAMPLE, readings:SAMPLE_READINGS })
  }
  return { show, hide, destroy, test, showing: () => visible,
    setTint: on => { matchTint = on },
    // Colour picked in settings; `live` also recolours a readout on screen.
    setColour: (rgb, live) => { base = rgb; if (live) sound('colour', rgb) },
    setFrame: frame => sound('frame', frame),
    setVolume: volume => sound('sound-volume',volume),
    previewSound: () => sound('preview-sound'),
  }
}
module.exports = { createOverlay }
