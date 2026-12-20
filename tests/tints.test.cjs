const test = require('node:test')
const assert = require('node:assert/strict')
const { tintFor, GREEN } = require('../src/tints.cjs')
const { readout } = require('../src/readout.cjs')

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
