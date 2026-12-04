import { test, expect } from './support/fixtures.mjs'
import { SITES } from './support/sites.mjs'

// Visual regression: the first screen of key pages compared with a stored
// baseline image (tests/e2e/visual.spec.mjs-snapshots/).
//
// Fonts render differently per operating system, so the baselines are only
// valid on the system they were recorded on (Windows). On other systems the
// tests are skipped instead of failing on font smoothing.
// Update the baselines after an intended design change:
//   npx playwright test tests/e2e/visual.spec.mjs --update-snapshots
const PAGES = [
  { name: 'home', path: '/' },
  { name: 'contact', path: '/kontakt/' },
]

for (const site of SITES) {
  test.describe(`${site.id} › visual`, () => {
    test.use({ baseURL: site.baseURL })
    test.skip(process.platform !== 'win32', 'Baselines were recorded on Windows')

    for (const { name, path } of PAGES) {
      test(`${name} page looks like the baseline`, async ({ page }) => {
        await page.goto(path, { waitUntil: 'networkidle' })
        await page.evaluate(() => document.fonts.ready)
        await expect(page).toHaveScreenshot(`${site.id}-${name}.png`, {
          animations: 'disabled',
          caret: 'hide',
          maxDiffPixelRatio: 0.01,
        })
      })
    }
  })
}
