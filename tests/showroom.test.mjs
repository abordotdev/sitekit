import test from 'node:test'
import assert from 'node:assert/strict'
import { createHostingPlan } from '../scripts/showroom.mjs'

test('all eleven demos and the panel receive distinct public sites in one project', () => {
  const sites = createHostingPlan('showroom-preview')
  assert.equal(sites.length, 12)
  assert.equal(new Set(sites.map(({ site }) => site)).size, 12)
  assert.equal(sites[0].url, 'https://showroom-preview.web.app/')
  assert.ok(sites.some(({ id }) => id === 'tapin'))
  for (const { site, url } of sites) {
    assert.match(site, /^[a-z0-9-]{1,30}$/)
    assert.equal(new URL(url).protocol, 'https:')
  }
})

test('site names stay stable and differ between projects', () => {
  assert.deepEqual(
    createHostingPlan('showroom-preview'),
    createHostingPlan('showroom-preview'),
  )
  assert.notEqual(
    createHostingPlan('showroom-preview')[1].site,
    createHostingPlan('another-preview')[1].site,
  )
})

test('missing and unsafe project identifiers are rejected before building', () => {
  assert.throws(() => createHostingPlan())
  assert.throws(() => createHostingPlan('../outside'))
  assert.throws(() => createHostingPlan('project;command'))
})
