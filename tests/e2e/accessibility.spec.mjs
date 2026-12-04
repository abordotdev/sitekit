import { test, expect } from './support/fixtures.mjs'
import { SITES } from './support/sites.mjs'
import { findOffscreenFocusStops } from './support/keyboard.mjs'

const BLOCKING_IMPACTS = ['serious', 'critical']

for (const site of SITES) {
  test.describe(`${site.id} › accessibility`, () => {
    test.use({ baseURL: site.baseURL })

    for (const item of site.menu) {
      test(`${item.label} page has no serious or critical axe violations`, async ({
        page,
        makeAxeBuilder,
      }, testInfo) => {
        await page.goto(item.href, { waitUntil: 'networkidle' })

        const results = await makeAxeBuilder().analyze()
        await testInfo.attach('axe-results.json', {
          body: JSON.stringify(results.violations, null, 2),
          contentType: 'application/json',
        })

        const blocking = results.violations
          .filter((violation) => BLOCKING_IMPACTS.includes(violation.impact))
          .map((violation) => ({
            rule: violation.id,
            impact: violation.impact,
            targets: violation.nodes.map((node) => node.target.join(' ')),
          }))
        expect(blocking).toEqual([])
      })
    }

    test('keyboard focus never moves to an element outside the viewport', async ({
      page,
    }) => {
      await page.goto('/')

      const offscreen = await findOffscreenFocusStops(page)
      expect(offscreen).toEqual([])
    })
  })
}
