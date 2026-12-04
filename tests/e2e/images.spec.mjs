import { test, expect } from './support/fixtures.mjs'
import { SITES } from './support/sites.mjs'

for (const site of SITES) {
  test.describe(`${site.id} › images`, () => {
    test.use({ baseURL: site.baseURL })

    for (const item of site.menu) {
      test(`every visible image on the ${item.label} page loads`, async ({ page }) => {
        await page.goto(item.href)
        // Images with an empty src are placeholders filled in by script
        // (e.g. a closed lightbox) and are not part of the page content.
        const images = page.locator('img[src]:not([src=""])').filter({ visible: true })

        for (const image of await images.all()) {
          const src = await image.getAttribute('src')
          // Lazy images only load near the viewport, so bring each one into view.
          await image.scrollIntoViewIfNeeded()
          await expect
            .poll(() => image.evaluate((img) => (img.complete ? img.naturalWidth : 0)), {
              message: `image ${src} should load`,
            })
            .toBeGreaterThan(0)
        }
      })
    }
  })
}
