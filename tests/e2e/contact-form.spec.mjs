import { test, expect, contactForm } from './support/fixtures.mjs'
import { SITES } from './support/sites.mjs'

// The form posts to Web3Forms. Every test intercepts that endpoint, so no
// request ever leaves the machine.
const FORM_ENDPOINT = 'https://api.web3forms.com/submit'

const isMissing = (field) => field.evaluate((el) => el.validity.valueMissing)

for (const site of SITES) {
  const { client } = site

  test.describe(`${site.id} › contact form`, () => {
    test.use({ baseURL: site.baseURL })

    let submissions
    test.beforeEach(async ({ page }) => {
      submissions = []
      await page.route(FORM_ENDPOINT, async (route) => {
        submissions.push(route.request())
        await route.fulfill({
          status: 200,
          contentType: 'text/html; charset=utf-8',
          body: '<!doctype html><html lang="en"><title>Stub</title><h1>Received</h1></html>',
        })
      })
      await page.goto('/kontakt/')
    })

    test('labels every field', async ({ page }) => {
      const form = contactForm(page)
      await expect(form.name).toBeVisible()
      await expect(form.email).toBeVisible()
      await expect(form.message).toBeVisible()
      await expect(form.submit).toBeVisible()
    })

    test('blocks an empty submission and flags the required fields', async ({ page }) => {
      const form = contactForm(page)
      await form.submit.click()

      await expect(page).toHaveURL('/kontakt/')
      expect(await isMissing(form.name)).toBe(true)
      expect(await isMissing(form.email)).toBe(true)
      expect(await isMissing(form.message)).toBe(true)
      expect(submissions).toHaveLength(0)
    })

    test('rejects an invalid e-mail address', async ({ page }) => {
      const form = contactForm(page)
      await form.name.fill('Anna Testowa')
      await form.email.fill('not-an-email')
      await form.message.fill('Dzień dobry, proszę o kontakt.')
      await form.submit.click()

      await expect(page).toHaveURL('/kontakt/')
      expect(await form.email.evaluate((el) => el.validity.typeMismatch)).toBe(true)
      expect(submissions).toHaveLength(0)
    })

    test('sends a valid message to the form service with the client key', async ({
      page,
    }) => {
      const form = contactForm(page)
      await form.name.fill('Anna Testowa')
      await form.email.fill('anna@example.com')
      await form.message.fill('Dzień dobry, proszę o kontakt.')

      const requestPromise = page.waitForRequest(FORM_ENDPOINT)
      await form.submit.click()
      const request = await requestPromise

      expect(request.method()).toBe('POST')
      const fields = new URLSearchParams(request.postData() ?? '')
      expect(Object.fromEntries(fields)).toMatchObject({
        access_key: client.formKey,
        name: 'Anna Testowa',
        email: 'anna@example.com',
        message: 'Dzień dobry, proszę o kontakt.',
      })
      expect(fields.get('subject')).toContain(client.name)
      // The hidden honeypot checkbox must stay unchecked for real visitors.
      expect(fields.has('botcheck')).toBe(false)
    })
  })
}
