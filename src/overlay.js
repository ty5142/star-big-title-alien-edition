const container = document.querySelector('#titles')
const screen = document.querySelector('#screen')
const arrival = document.querySelector('#arrival')
const CHAR_MS = 14
const LINE_MS = 110
let active, typing
let frame = { scale:100, x:3, y:92, bg:100 }

// Place the panel inside the window: x and y are percent of the free space,
// so 0 is flush left/top and 100 flush right/bottom.
function place() {
  container.style.setProperty('--scale', frame.scale / 100)
  container.style.setProperty('--bg', (frame.bg ?? 100) / 100)
  const free = (outer, inner) => Math.max(0, outer - inner)
  container.style.left = free(innerWidth, container.offsetWidth) * frame.x / 100 + 'px'
  container.style.top = free(innerHeight, container.offsetHeight) * frame.y / 100 + 'px'
}
// Size the panel to the finished text so it neither grows nor moves while typing.
// A hidden copy is measured so text already on screen is left alone.
function measure(lines) {
  container.style.setProperty('--scale', frame.scale / 100)
  const probe = container.cloneNode(true)
  probe.removeAttribute('id')
  probe.hidden = false
  probe.style.cssText += ';visibility:hidden;width:auto;height:auto;left:0;top:0;animation:none'
  // Measure every line with the real cursor after it, since the cursor is
  // wider than a character and would otherwise wrap the longest line.
  const pre = probe.querySelector('pre')
  pre.textContent = ''
  lines.forEach((line, i) => {
    if (i) pre.append('\n')
    pre.append(line)
    const cursor = document.createElement('span')
    cursor.className = 'cursor'
    pre.append(cursor)
  })
  document.body.append(probe)
  const box = probe.getBoundingClientRect()
  container.style.width = Math.ceil(box.width) + 2 + 'px'
  container.style.height = Math.ceil(box.height) + 1 + 'px'
  probe.remove()
  place()
}
window.titles.onColour(rgb => {
  document.documentElement.style.setProperty('--rgb', rgb.join(','))
})
window.titles.onFrame(next => {
  frame = next
  if (active) measure(active.lines || [])
})
window.addEventListener('resize', () => { if (active) measure(active.lines || []) })

// The volume slider, 0 to 1. 50% is the reference: every sound plays at its
// tuned level there, quieter below and up to about twice as loud at 100%.
const BASELINE = .5, CHIME_LEVEL = .35
let master = 0
const level = factor => Math.min(1, master * factor / BASELINE)
// One preloaded voice for both settings preview and location changes.
arrival.volume = 0
window.titles.onVolume(volume => {
  master = volume
  arrival.volume = level(CHIME_LEVEL)
  if (!volume) { arrival.pause(); chatterOff(true); humOff(true) }
})
function playSound() {
  if (!master) return
  arrival.currentTime = 0
  arrival.play().catch(error => {
    if (error.name !== 'AbortError') console.warn('Unable to play arrival sound', error.name)
  })
}
window.titles.onPreview(playSound)

// Terminal sounds: screen chatter while a line types, a chirp when it ends,
// and the ship hum under the whole readout. All follow the volume slider.
// The two loops play through Web Audio: an <audio loop> leaves a small gap at
// each repeat, which is heard as a pop.
const lineSound = document.querySelector('#line')
const closeSound = document.querySelector('#close')
const CHATTER_LEVEL = .55, LINE_LEVEL = .6, HUM_LEVEL = .22
let audio
const buffers = {}
window.titles.onLoops(async loops => {
  try {
    audio ??= new AudioContext()
    for (const [name, bytes] of Object.entries(loops)) {
      const data = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength)
      buffers[name] = await audio.decodeAudioData(data)
    }
  } catch (error) { console.warn('Unable to load loop sounds', error.name) }
})
class Loop {
  constructor(name) { this.name = name }
  get playing() { return !!this.source }
  start(volume, fadeMs) {
    const buffer = buffers[this.name]
    if (!buffer || !audio) return
    this.stop(15)
    audio.resume().catch(() => {})
    const t = audio.currentTime, gain = audio.createGain(), source = audio.createBufferSource()
    gain.gain.setValueAtTime(0, t)
    gain.gain.linearRampToValueAtTime(volume, t + Math.max(.004, fadeMs / 1000))
    source.buffer = buffer
    source.loop = true
    source.connect(gain).connect(audio.destination)
    // Start somewhere new in the loop so repeats do not all sound the same.
    source.start(t, Math.random() * buffer.duration)
    this.source = source
    this.gain = gain
  }
  stop(fadeMs) {
    if (!this.source) return
    const { source, gain } = this
    this.source = this.gain = null
    const t = audio.currentTime, end = t + Math.max(.012, fadeMs / 1000)
    gain.gain.cancelScheduledValues(t)
    gain.gain.setValueAtTime(gain.gain.value, t)
    gain.gain.linearRampToValueAtTime(0, end)
    source.stop(end + .01)
  }
}
const chatterLoop = new Loop('chatter'), humLoop = new Loop('hum')
function chatterOn() {
  if (master && !chatterLoop.playing) chatterLoop.start(level(CHATTER_LEVEL), 4)
}
function chatterOff(now = false) { chatterLoop.stop(now ? 15 : 100) }
function humOn() { if (master) humLoop.start(level(HUM_LEVEL), 500) }
function humOff(now = false) { humLoop.stop(now ? 20 : 700) }
// The glitch-out as the screen powers off, at the line-end chirp's level.
function closeBlip() {
  if (!master) return
  closeSound.volume = level(LINE_LEVEL)
  closeSound.currentTime = 0
  closeSound.play().catch(() => {})
}
function blip() {
  if (!master) return
  lineSound.volume = level(LINE_LEVEL)
  lineSound.currentTime = 0
  lineSound.play().catch(() => {})
}

// Split "LABEL: value" pairs so labels can be drawn dimmer.
function segments(line) {
  const parts = []
  const pattern = /([A-Z]+:)/g
  let last = 0, match
  while ((match = pattern.exec(line))) {
    if (match.index > last) parts.push([line.slice(last, match.index), ''])
    parts.push([match[1], 'field'])
    last = match.index + match[1].length
  }
  if (last < line.length) parts.push([line.slice(last), ''])
  return parts
}

const wait = ms => new Promise(resolve => setTimeout(resolve, ms))

async function type(lines, token) {
  screen.textContent = ''
  const cursor = document.createElement('span')
  cursor.className = 'cursor'
  for (const [index, line] of lines.entries()) {
    if (index) screen.append('\n')
    chatterOn()
    for (const [text, kind] of segments(line)) {
      const span = document.createElement('span')
      if (kind) span.className = kind
      screen.append(span)
      for (const char of text) {
        if (active !== token) return chatterOff(true)
        span.textContent += char
        span.after(cursor)
        await wait(CHAR_MS)
      }
    }
    screen.append(cursor)
    chatterOff()
    blip()
    await wait(LINE_MS)
  }
}

const CRT_ON_MS = 360, CRT_OFF_MS = 340
let offTimer
function powerOn() {
  clearTimeout(offTimer)
  container.classList.remove('off', 'on')
  void container.offsetWidth
  container.classList.add('on')
}
window.titles.onClear(finishSound => {
  active = null
  clearTimeout(offTimer)
  if (finishSound && !container.hidden) {
    // Natural end: play the power-off before hiding.
    closeBlip()
    container.classList.remove('on')
    container.classList.add('off')
    offTimer = setTimeout(() => {
      if (active) return
      container.hidden = true
      container.classList.remove('off')
      screen.textContent = ''
    }, CRT_OFF_MS)
  } else {
    container.hidden = true
    container.classList.remove('on', 'off')
    screen.textContent = ''
  }
  chatterOff(true)
  humOff(!finishSound)
  if (!finishSound) arrival.pause()
})
window.titles.listen(async value => {
  active = value
  container.hidden = false
  container.style.visibility = 'hidden'
  screen.textContent = ''
  await document.fonts.load('16px VT323').catch(() => {})
  await document.fonts.ready
  if (active !== value) return
  document.documentElement.style.setProperty('--rgb', (value.tint || [125,255,168]).join(','))
  screen.textContent = ''
  measure(value.lines || [])
  powerOn()
  container.style.visibility = 'visible'
  playSound()
  humOn()
  window.titles.ready(value.id)
  // Let the screen warm up before text appears.
  await wait(CRT_ON_MS)
  if (active !== value) return
  typing = type(value.lines || [], value)
})
