import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const data = JSON.parse(readFileSync(new URL('../panel/dema.json', import.meta.url)))

test('panel dema.json uses the English keys the showroom reads', () => {
  assert.ok(Array.isArray(data.demos) && data.demos.length > 0)
  for (const d of data.demos) {
    assert.equal(typeof d.name, 'string', `missing name on ${d.id}`)
    assert.ok(d.name.length > 0, `empty name on ${d.id}`)
    assert.equal(typeof d.colors?.primary, 'string', `missing colors.primary on ${d.id}`)
    assert.equal(typeof d.url, 'string', `missing url on ${d.id}`)
  }
})
