import { test, expect } from './support/fixtures.mjs'
import { SITES, pageTitle } from './support/sites.mjs'

for (const site of SITES) {
  const { client } = site
  const description = client.pageDescription || client.subtitle || client.tagline

  test.describe(`${site.id} › SEO basics`, () => {
    test.use({ baseURL: site.baseURL })

    for (const item of site.menu) {
      test.describe(`${item.label} page (${item.href})`, () => {
        test.beforeEach(async ({ page }) => {
          await page.goto(item.href)
        })

        test('has a title made of the page name and the business name', async ({
          page,
        }) => {
          await expect(page).toHaveTitle(pageTitle(site, item.label))
        })

        test('has the meta description from the client data', async ({ page }) => {
          await expect(page.locator('meta[name="description"]')).toHaveAttribute(
            'content',
            description,
          )
        })

        test('declares Polish as the document language', async ({ page }) => {
          await expect(page.locator('html')).toHaveAttribute('lang', 'pl')
        })

        test('has exactly one non-empty h1', async ({ page }) => {
          // Counted in the DOM, not the accessibility tree: crawlers see hidden h1s too.
          const h1 = page.locator('h1')
          await expect(h1).toHaveCount(1)
          await expect(h1).not.toBeEmpty()
        })
      })
    }

    test('demo sites ask search engines not to index them', async ({ page }) => {
      test.skip(!client.demo, 'Only demo sites carry the noindex flag')
      await page.goto('/')
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
        'content',
        'noindex, nofollow',
      )
    })
  })
}
