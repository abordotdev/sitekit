import test from 'node:test'
import assert from 'node:assert/strict'
import { resolveSections } from '../src/lib/sections.js'

test('accepts known sections', () => {
  assert.doesNotThrow(() => resolveSections(['hero'], { hero: {} }))
})

test('throws when a section has no component', () => {
  assert.throws(() => resolveSections(['hero', 'offer'], { hero: {} }), /offer/)
})
