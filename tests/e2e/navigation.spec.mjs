import { test, expect, mobileMenuToggle } from './support/fixtures.mjs'
import { SITES, pageTitle } from './support/sites.mjs'
import { findBrokenInternalLinks } from './support/crawl.mjs'

for (const site of SITES) {
  test.describe(`${site.id} › navigation`, () => {
    test.use({ baseURL: site.baseURL })

    test.describe('desktop header menu @desktop', () => {
      test('shows every menu item from the client data', async ({ page }) => {
        await page.goto('/')
        const header = page.getByRole('banner')
        for (const item of site.menu) {
          const link = header.getByRole('link', { name: item.label, exact: true })
          await expect.soft(link).toBeVisible()
          await expect.soft(link).toHaveAttribute('href', item.href)
        }
      })

      for (const item of site.menu) {
        test(`"${item.label}" opens ${item.href}`, async ({ page }) => {
          await page.goto('/kontakt/')
          await page
            .getByRole('banner')
            .getByRole('link', { name: item.label, exact: true })
            .click()
          await expect(page).toHaveURL(item.href)
          await expect(page).toHaveTitle(pageTitle(site, item.label))
        })
      }
    })

    test.describe('mobile menu @mobile', () => {
      const contactItem = site.menu.at(-1)

      test('is collapsed until the toggle is used', async ({ page }) => {
        await page.goto('/')
        await expect(mobileMenuToggle(page)).toBeVisible()
        await expect(
          page.getByRole('link', { name: contactItem.label, exact: true }).first(),
        ).not.toBeInViewport()
      })

      test('shows every menu item after opening', async ({ page }) => {
        await page.goto('/')
        await mobileMenuToggle(page).click()
        for (const item of site.menu) {
          await expect
            .soft(page.getByRole('link', { name: item.label, exact: true }).first())
            .toBeInViewport()
        }
      })

      test(`navigates to "${contactItem.label}" from the opened menu`, async ({
        page,
      }) => {
        await page.goto('/')
        await mobileMenuToggle(page).click()
        await page
          .getByRole('link', { name: contactItem.label, exact: true })
          .first()
          .click()
        await expect(page).toHaveURL(contactItem.href)
        await expect(page).toHaveTitle(pageTitle(site, contactItem.label))
      })
    })

    test.describe('links', () => {
      test('no internal link on the site leads to an error page', async ({ page }) => {
        test.slow()
        const broken = await findBrokenInternalLinks(page, site.baseURL)
        expect(broken).toEqual([])
      })

      test('an unknown address returns 404 with a way back home', async ({ page }) => {
        const response = await page.goto('/this-page-does-not-exist/')
        expect(response?.status()).toBe(404)
        await expect(
          page.getByRole('heading', { level: 1, name: 'Nie znaleziono strony' }),
        ).toBeVisible()
        await page.getByRole('link', { name: 'Wróć na stronę główną' }).click()
        await expect(page).toHaveURL('/')
      })
    })
  })
}
