const test = require('node:test')
const assert = require('node:assert/strict')
const { tintFor, GREEN } = require('../src/tints.cjs')
const { readout } = require('../src/readout.cjs')
const { hueToRgb, DEFAULT_HUE } = require('../src/colour.cjs')

test('class-name prefix picks the maker in any language', () => {
  assert.equal(tintFor({ class_name:'DRAK_Cutlass_Black', manufacturer:'德雷克星际' }).key, 'drake')
  assert.equal(tintFor({ class_name:'RSI_Aurora_MR', manufacturer:'' }).key, 'rsi')
  assert.equal(tintFor({ class_name:'AEGS_Gladius', manufacturer:'Aegis Dynamics' }).key, 'aegis')
})

test('manufacturer name is the fallback, unknown or on foot stays green', () => {
  assert.equal(tintFor({ class_name:'', manufacturer:'Musashi Industrial & Starflight Concern' }).key, 'misc')
  assert.equal(tintFor({ class_name:'XYZ_Thing', manufacturer:'Nobody' }), GREEN)
  assert.equal(tintFor(null), GREEN)
})

test('the readout carries the tint', () => {
  const place = { id:'Stanton1', display_name:'Hurston' }
  assert.deepEqual(readout(place, [place], { seated:true, vehicle:{ class_name:'ORIG_600i', manufacturer:'Origin Jumpworks' } }).tint,
    tintFor({ class_name:'ORIG_600i' }).rgb)
  assert.deepEqual(readout(place, [place], { seated:false, vehicle:null }).tint, GREEN.rgb)
})

test('with matching switched off a ship still reads green', () => {
  const place = { id:'Stanton1', display_name:'Hurston' }
  const seated = { seated:true, vehicle:{ class_name:'DRAK_Cutlass_Black', manufacturer:'Drake Interplanetary' } }
  assert.deepEqual(readout(place, [place], seated, 'en', false).tint, GREEN.rgb)
  assert.notDeepEqual(readout(place, [place], seated, 'en', true).tint, GREEN.rgb)
})

test('switch on uses maker colours (green otherwise); switch off uses the picked colour everywhere', () => {
  assert.deepEqual(hueToRgb(DEFAULT_HUE), GREEN.rgb)
  const blue = hueToRgb(210), place = { id:'Stanton1', display_name:'Hurston' }
  const drake = { seated:true, vehicle:{ class_name:'DRAK_Cutlass_Black' } }, onFoot = { seated:false }
  const unknown = { seated:true, vehicle:{ class_name:'ZZZ_X' } }
  assert.deepEqual(readout(place, [place], drake, 'en', true, blue).tint, tintFor(drake.vehicle).rgb)
  assert.deepEqual(readout(place, [place], onFoot, 'en', true, blue).tint, GREEN.rgb)
  assert.deepEqual(readout(place, [place], unknown, 'en', true, blue).tint, GREEN.rgb)
  for (const r of [drake, onFoot, unknown]) assert.deepEqual(readout(place, [place], r, 'en', false, blue).tint, blue)
})

test('every hue stays readable on the dark panel', () => {
  const lin = c => (c / 255) ** 2.2
  for (let h = 0; h < 360; h += 5) {
    const [r, g, b] = hueToRgb(h)
    assert.ok(.2126 * lin(r) + .7152 * lin(g) + .0722 * lin(b) >= .35, 'hue ' + h)
  }
})
