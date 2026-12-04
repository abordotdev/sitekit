import { test, expect } from './support/fixtures.mjs'
import { SITES } from './support/sites.mjs'

for (const site of SITES) {
  test.describe(`${site.id} › page health`, () => {
    test.use({ baseURL: site.baseURL })

    for (const item of site.menu) {
      test.describe(`${item.label} page`, () => {
        test('loads without console errors, exceptions or failed requests', async ({
          page,
          pageProblems,
        }) => {
          await page.goto(item.href, { waitUntil: 'networkidle' })
          expect(pageProblems).toEqual([])
        })

        test('fits the viewport width without horizontal scrolling', async ({ page }) => {
          await page.goto(item.href, { waitUntil: 'networkidle' })
          const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth - window.innerWidth,
          )
          expect(overflow).toBeLessThanOrEqual(0)
        })
      })
    }
  })
}
