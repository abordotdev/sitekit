import { test, expect } from './support/fixtures.mjs'
import { SITES } from './support/sites.mjs'

// Accessibility of screens the page-by-page scan in accessibility.spec.mjs
// does not reach: the 404 page, the contact modal and the gallery lightbox.
// Known defects are marked with test.fail() and a BUG-REPORTS.md ID, so the
// suite stays green while the defect is open and turns red once it is fixed
// (then remove the test.fail line).

const BLOCKING_IMPACTS = ['serious', 'critical']

// Header button that opens the contact modal, and the modal container.
// Template markup, not client data, so it is listed here per site.
const CONTACT_MODALS = {
  windows: { button: 'Umów pomiar', modal: '#hl-modal-overlay' },
  'web-studio': { button: 'Darmowa wycena', modal: '#wf-modal-overlay' },
}

async function blockingViolations(makeAxeBuilder, include) {
  const builder = makeAxeBuilder()
  if (include) builder.include(include)
  const results = await builder.analyze()
  return results.violations
    .filter((violation) => BLOCKING_IMPACTS.includes(violation.impact))
    .map((violation) => ({
      rule: violation.id,
      targets: violation.nodes.map((node) => node.target.join(' ')),
    }))
}

const focusIsInside = (page, selector) =>
  page.evaluate((sel) => Boolean(document.activeElement?.closest(sel)), selector)

for (const site of SITES) {
  test.describe(`${site.id} › accessibility of dialogs and the 404 page`, () => {
    test.use({ baseURL: site.baseURL })

    test('404 page has no serious or critical axe violations', async ({
      page,
      makeAxeBuilder,
    }) => {
      test.fail(
        site.id === 'windows',
        'BUG-06: "Wróć na stronę główną" link contrast 3.6:1 on the windows 404 page',
      )
      const response = await page.goto('/this-page-does-not-exist/', {
        waitUntil: 'networkidle',
      })
      expect(response?.status()).toBe(404)
      expect(await blockingViolations(makeAxeBuilder)).toEqual([])
    })

    const modal = CONTACT_MODALS[site.id]

    test.describe('contact modal @desktop', () => {
      test.skip(!modal, 'This template has no contact modal')

      test.beforeEach(async ({ page }) => {
        await page.goto('/')
        await page.getByRole('banner').getByRole('button', { name: modal.button }).click()
        await expect(page.locator(modal.modal)).toBeVisible()
      })

      test('open modal has no serious or critical axe violations', async ({
        page,
        makeAxeBuilder,
      }) => {
        await expect(page.locator(modal.modal).getByRole('textbox').first()).toBeVisible()
        expect(await blockingViolations(makeAxeBuilder, modal.modal)).toEqual([])
      })

      test('Escape closes the modal', async ({ page }) => {
        await page.keyboard.press('Escape')
        await expect(page.locator(modal.modal)).toBeHidden()
      })

      test('keyboard focus moves into the modal when it opens', async ({ page }) => {
        test.fail(true, 'BUG-09: focus stays on the page behind the modal')
        await page.keyboard.press('Tab')
        expect(await focusIsInside(page, modal.modal)).toBe(true)
      })
    })

    test.describe('gallery lightbox @desktop', () => {
      test.skip(site.id !== 'windows', 'Only the window template has a lightbox')

      test('keyboard focus moves into the lightbox when a photo opens', async ({
        page,
      }) => {
        test.fail(true, 'BUG-09: focus stays on the gallery behind the lightbox')
        await page.goto('/galeria/')
        await page.locator('[data-hl-lb]').first().focus()
        await page.keyboard.press('Enter')
        await expect(page.locator('#hl-lb')).toBeVisible()
        await page.keyboard.press('Tab')
        expect(await focusIsInside(page, '#hl-lb')).toBe(true)
      })
    })
  })
}
