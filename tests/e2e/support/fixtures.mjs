import { test as base, expect } from '@playwright/test'
import { AxeBuilder } from '@axe-core/playwright'

export const test = base.extend({
  /**
   * Collects everything that indicates a broken page: console errors,
   * uncaught exceptions and same-origin responses with an error status.
   */
  pageProblems: async ({ page, baseURL }, use) => {
    const problems = []
    page.on('console', (message) => {
      if (message.type() === 'error') problems.push(`console: ${message.text()}`)
    })
    page.on('pageerror', (error) => problems.push(`exception: ${error.message}`))
    page.on('response', (response) => {
      if (response.url().startsWith(baseURL) && response.status() >= 400) {
        problems.push(`HTTP ${response.status()}: ${response.url()}`)
      }
    })
    await use(problems)
  },

  /** Axe scan limited to WCAG 2.x A/AA rules. */
  makeAxeBuilder: async ({ page }, use) => {
    await use(() =>
      new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']),
    )
  },
})

export { expect }

/**
 * The control that opens the mobile menu. Templates use either a button named
 * "Menu" or a native <details>/<summary> disclosure (which has no ARIA role
 * Playwright can match, hence the tag selector).
 */
export function mobileMenuToggle(page) {
  return page
    .getByRole('button', { name: 'Menu', exact: true })
    .or(page.locator('summary', { hasText: 'Menu' }))
}

/** Fields of the contact form on /kontakt/ (labels differ slightly per template). */
export function contactForm(page) {
  const main = page.getByRole('main')
  return {
    name: main.getByRole('textbox', { name: /^Imię/ }),
    email: main.getByRole('textbox', { name: /e-mail/i }),
    message: main.getByRole('textbox', { name: 'Wiadomość' }),
    submit: main.getByRole('button', { name: 'Wyślij', exact: true }),
  }
}
