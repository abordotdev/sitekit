import test from 'node:test'
import assert from 'node:assert/strict'
import { buildMenu } from '../src/lib/menu.js'

const base = { blog: true, gallery: true, specialty: 'grafik' }
const hrefs = (k) => buildMenu(k).map((p) => p.href)

test('full menu has seven items', () => {
  assert.equal(buildMenu(base).length, 7)
})

test('starts with the home page', () => {
  assert.deepEqual(buildMenu(base)[0], { label: 'Start', href: '/' })
})

test('ends with contact', () => {
  assert.equal(hrefs(base).at(-1), '/kontakt/')
})

test('disabled blog disappears from the menu', () => {
  assert.ok(!hrefs({ ...base, blog: false }).includes('/blog/'))
})

test('disabled gallery disappears from the menu', () => {
  assert.ok(!hrefs({ ...base, gallery: false }).includes('/galeria/'))
})

test('specialty tab label comes from the client field', () => {
  const label = (b) =>
    buildMenu({ ...base, specialty: b }).find((p) => p.href === '/branzowa/').label
  assert.equal(label('Grafik zajęć'), 'Grafik zajęć')
  assert.equal(label('Cennik napraw'), 'Cennik napraw')
})
