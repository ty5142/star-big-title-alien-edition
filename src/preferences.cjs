const fs = require('node:fs')
const path = require('node:path')

const valid = {
  mode: v => ['en','zh','both'].includes(v),
  ui: v => ['en','zh'].includes(v),
  sound: v => typeof v === 'boolean',
  // Colour the readout by the ship's manufacturer (otherwise always green).
  tint: v => typeof v === 'boolean',
  // Hue of the readout's own colour (140 is the default green).
  hue: v => Number.isInteger(v) && v >= 0 && v <= 359,
  volume: v => Number.isInteger(v) && v >= 0 && v <= 100,
  // Terminal frame: size in percent, position as percent of the free space.
  scale: v => Number.isInteger(v) && v >= 50 && v <= 200,
  x: v => Number.isInteger(v) && v >= 0 && v <= 100,
  y: v => Number.isInteger(v) && v >= 0 && v <= 100,
  // Background opacity of the panel, percent.
  bg: v => Number.isInteger(v) && v >= 0 && v <= 100,
}

function preferences(folder, locale) {
  const file = path.join(folder,'settings.json')
  const value = { mode:'both', ui:/^zh\b/i.test(locale) ? 'zh' : 'en', sound:true, volume:50, tint:true, hue:140,
    scale:100, x:3, y:92, bg:100 }
  try {
    const saved = JSON.parse(fs.readFileSync(file, 'utf8'))
    for (const [key,accepts] of Object.entries(valid)) {
      if (accepts(saved?.[key])) value[key] = saved[key]
    }
  } catch { /* New profile or damaged file: start with safe defaults. */ }

  function set(key, next) {
    if (typeof key !== 'string' || !Object.hasOwn(valid,key) || !valid[key](next)) return false
    if (value[key] === next) return true
    try {
      fs.writeFileSync(file + '.tmp', JSON.stringify({...value,[key]:next}) + '\n')
      fs.renameSync(file + '.tmp',file)
      value[key] = next
      return true
    } catch { return false }
  }
  return { value, set, valid: (key, v) => Object.hasOwn(valid,key) && valid[key](v) }
}

module.exports = { preferences }
