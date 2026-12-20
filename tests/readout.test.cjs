const test = require('node:test')
const assert = require('node:assert/strict')
const { readout } = require('../src/readout.cjs')

const path = [
  { id:'StantonSolarSystem', display_name:'Stanton System' },
  { id:'StantonStar', display_name:'Stanton' },
  { id:'Stanton1', display_name:'Hurston' },
  { id:'Stanton1a', display_name:'Arial' },
  { id:'Stanton1a_HurdynMining_HDMSBezdek', display_name:'HDMS-Bezdek' },
]
const onFoot = { jurisdiction:{ id:'j', display_name:'Hurston Dynamics' }, seated:false,
  gravity:0.32, temperature:-41.4, radiation:0, breathable:false, pressure:0.2 }

test('on foot at an outpost reads like the mock-up', () => {
  assert.deepEqual(readout(path.at(-1), path, onFoot).lines, [
    '> LOCATION FIX ACQUIRED',
    '  SYS: STANTON  BODY: HURSTON  SAT: ARIAL',
    '  SITE: HDMS-BEZDEK',
    '  JURISDICTION: HURSTON DYNAMICS',
    '  GRAV 0.32G  TEMP -41C  RAD NOMINAL',
    '> MINING OUTPOST. LOW ATMOSPHERE. EVA SUIT ADVISED.',
  ])
})

test('seated shows no readings line, no flight data and no cabin atmosphere', () => {
  const lines = readout(path.at(-1), path,
    { ...onFoot, seated:true, altitude:4837.2, speed:192.75, heading:-18 }).lines
  assert.deepEqual(lines, [
    '> LOCATION FIX ACQUIRED',
    '  SYS: STANTON  BODY: HURSTON  SAT: ARIAL',
    '  SITE: HDMS-BEZDEK',
    '  JURISDICTION: HURSTON DYNAMICS',
    '> MINING OUTPOST.',
  ])
  assert.ok(!lines.some(l => /ALT|SPD|HDG/.test(l)))
})

test('a moon arrival has no site line and stops at the moon', () => {
  const lines = readout(path[3], path, null).lines
  assert.deepEqual(lines, ['> LOCATION FIX ACQUIRED', '  SYS: STANTON  BODY: HURSTON  SAT: ARIAL', '> MOON OF HURSTON.'])
})

test('unknown places fall back to a generic kind and the game name', () => {
  const place = { id:'RR_XYZ_L9', display_name:'Somewhere Rest' }
  const lines = readout(place, [path[0], place], { breathable:true, seated:false }).lines
  assert.deepEqual(lines, ['> LOCATION FIX ACQUIRED', '  SYS: STANTON', '  SITE: SOMEWHERE REST',
    '> REST STOP STATION. BREATHABLE ATMOSPHERE.'])
})

test('Chinese subtitle mode keeps English labels and adds the Chinese site name', () => {
  const lines = readout(path.at(-1), path, null, 'both').lines
  assert.match(lines[2], /^  SITE: HDMS-BEZDEK  \S+/)
})
