const { titleText } = require('./titles.cjs')
const descriptions = require('./data/descriptions.json')
const { tintFor, GREEN } = require('./tints.cjs')

const isSystem = id => /SolarSystem$/i.test(id)
const isStar = id => /Star$/i.test(id)
const isPlanet = id => /^[A-Za-z]+\d+$/.test(id)
const isMoon = id => /^[A-Za-z]+\d+[a-z]$/.test(id)

// Generic kinds, checked in order, for places without a written description.
const KINDS = [
  [/_CLINIC$|^Hospital_/i, 'MEDICAL FACILITY'],
  [/^RR_JP_|Gateway$/i, 'JUMP GATEWAY STATION'],
  [/^JumpPoint_/i, 'JUMP POINT'],
  [/^RR_/i, 'REST STOP STATION'],
  [/DistributionCent(re|er)/i, 'DISTRIBUTION CENTRE'],
  [/Mining|HDMS|Quarry/i, 'MINING OUTPOST'],
  [/Farm|Agri/i, 'AGRICULTURAL OUTPOST'],
  [/Research|Lab/i, 'RESEARCH FACILITY'],
  [/Outlaw|Derelict|Abandoned/i, 'UNREGISTERED SETTLEMENT. EXERCISE CAUTION'],
  [/Station|Outpost/i, 'OUTPOST'],
  [/Hangar|Spaceport/i, 'HANGAR FACILITY'],
]

function kind(place) {
  const id = place.id
  if (Object.hasOwn(descriptions, id)) return descriptions[id]
  if (isSystem(id)) return 'STAR SYSTEM'
  if (isStar(id)) return 'STAR'
  if (isPlanet(id)) return 'PLANETARY BODY'
  if (isMoon(id)) return 'NATURAL SATELLITE'
  return KINDS.find(([pattern]) => pattern.test(id) || pattern.test(place.display_name || ''))?.[1] ?? ''
}

// What the player's own surroundings say. In a seat these are cabin readings,
// so they are not used there.
function atmosphere(r) {
  if (!r || r.seated || r.breathable == null) return ''
  if (r.breathable) return 'BREATHABLE ATMOSPHERE'
  if (r.pressure != null && r.pressure < 0.05) return 'VACUUM. EVA SUIT REQUIRED'
  if (r.pressure != null && r.pressure < 0.5) return 'LOW ATMOSPHERE. EVA SUIT ADVISED'
  return 'UNBREATHABLE ATMOSPHERE. HELMET REQUIRED'
}

const round = (value, digits = 0) => value.toLocaleString('en-US',
  { minimumFractionDigits:digits, maximumFractionDigits:digits })

function readingsLine(r) {
  if (!r) return ''
  const parts = []
  // Gravity, temperature and radiation on foot only; in a seat no readings
  // line is shown. Flight data (speed, altitude, heading) is never shown.
  if (r.seated) return ''
  if (r.gravity != null) parts.push('GRAV ' + round(r.gravity, 2) + 'G')
  if (r.temperature != null) parts.push('TEMP ' + round(r.temperature) + 'C')
  if (r.radiation != null) parts.push('RAD ' + (r.radiation < 0.001 ? 'NOMINAL' : 'ELEVATED'))
  return parts.join('  ')
}

// Turn an announced place into terminal lines. `hierarchy` is the full path the
// game reported; the readout stops at the announced place.
function readout(place, hierarchy, readings, mode = 'en', matchTint = true, base = GREEN.rgb) {
  const end = hierarchy?.findIndex(p => p.id === place.id) ?? -1
  const path = end >= 0 ? hierarchy.slice(0, end + 1) : [place]
  const name = p => titleText(p, mode === 'both' ? 'en' : mode).title
  const fix = []
  let site
  for (const p of path) {
    if (isSystem(p.id)) fix.push('SYS: ' + name(p))
    else if (isStar(p.id)) continue
    else if (isPlanet(p.id)) fix.push('BODY: ' + name(p))
    else if (isMoon(p.id)) fix.push('SAT: ' + name(p))
    else site = p
  }
  // Only the announced place is a site; intermediate zones are left out.
  if (site && site.id !== place.id) site = null
  const lines = ['> LOCATION FIX ACQUIRED']
  if (fix.length) lines.push('  ' + fix.join('  '))
  if (site) {
    const title = titleText(site, mode)
    lines.push('  SITE: ' + name(site) + (title.subtitle ? '  ' + title.subtitle : ''))
  }
  if (readings?.jurisdiction?.display_name) {
    lines.push('  JURISDICTION: ' + readings.jurisdiction.display_name.trim().toUpperCase())
  }
  const measured = readingsLine(readings)
  if (measured) lines.push('  ' + measured)
  const note = [kind(place), atmosphere(readings)].filter(Boolean).join('. ')
  if (note) lines.push('> ' + note + '.')
  // Matching on: the ship maker's colour (green on foot or for an unknown
  // maker). Matching off: the colour picked in settings, everywhere.
  return { lines, tint: matchTint ? tintFor(readings?.vehicle).rgb : base }
}

module.exports = { readout, kind, atmosphere, readingsLine }
