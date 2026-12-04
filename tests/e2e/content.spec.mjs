import { test, expect } from './support/fixtures.mjs'
import { SITES, telHref } from './support/sites.mjs'

for (const site of SITES) {
  const { client } = site

  test.describe(`${site.id} › client data`, () => {
    test.use({ baseURL: site.baseURL })

    test.describe('on every page', () => {
      for (const item of site.menu) {
        test(`${item.label} page shows the business name in the header`, async ({
          page,
        }) => {
          await page.goto(item.href)
          await expect(page.getByRole('banner').getByText(client.name)).toBeVisible()
        })
      }
    })

    test.describe('home page', () => {
      test.beforeEach(async ({ page }) => {
        await page.goto('/')
      })

      test('shows the tagline as the main heading', async ({ page }) => {
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(client.tagline)
      })

      test('offers a click-to-call link with the phone number', async ({ page }) => {
        const call = page.getByRole('main').getByRole('link', { name: client.phone })
        await expect(call.first()).toBeVisible()
        await expect(call.first()).toHaveAttribute('href', telHref(site))
      })
    })

    test.describe('contact page', () => {
      test.beforeEach(async ({ page }) => {
        await page.goto('/kontakt/')
      })

      test('shows the phone number as a tel: link', async ({ page }) => {
        const phone = page.getByRole('main').getByRole('link', { name: client.phone })
        await expect(phone.first()).toBeVisible()
        await expect(phone.first()).toHaveAttribute('href', telHref(site))
      })

      test('shows the e-mail address as a mailto: link', async ({ page }) => {
        const email = page.getByRole('link', { name: client.email, exact: true })
        await expect(email.first()).toBeVisible()
        await expect(email.first()).toHaveAttribute('href', `mailto:${client.email}`)
      })

      test('shows the street address', async ({ page }) => {
        await expect(
          page.getByRole('main').getByText(client.address, { exact: true }),
        ).toBeVisible()
      })

      for (const [day, range] of Object.entries(client.hours)) {
        test(`shows opening hours for "${day}": ${range}`, async ({ page }) => {
          const row = page
            .getByRole('main')
            .getByRole('listitem')
            .filter({ hasText: day })
            .filter({ hasText: range })
          await expect(row).toBeVisible()
        })
      }
    })

    test.describe('offer page', () => {
      for (const service of client.services) {
        test(`lists "${service.name}" with its price`, async ({ page }) => {
          await page.goto('/oferta/')
          const main = page.getByRole('main')
          await expect(main.getByRole('heading', { name: service.name })).toBeVisible()
          await expect(main.getByText(service.price, { exact: true })).toBeVisible()
        })
      }
    })

    test.describe(`${client.specialty} page`, () => {
      for (const entry of client.specialtyItems) {
        test(`lists "${entry.name}"`, async ({ page }) => {
          await page.goto('/branzowa/')
          await expect(
            page.getByRole('main').getByRole('heading', { name: entry.name }),
          ).toBeVisible()
        })
      }
    })

    test.describe('gallery page', () => {
      test.skip(!client.gallery, 'Gallery is disabled for this client')

      for (const photo of client.photos) {
        test(`shows the photo "${photo.description}"`, async ({ page }) => {
          await page.goto('/galeria/')
          await expect(
            page.getByRole('main').getByRole('img', { name: photo.description }),
          ).toBeVisible()
        })
      }
    })

    test.describe('blog', () => {
      test.skip(site.posts.length === 0, 'Blog is disabled for this client')

      for (const post of site.posts) {
        test(`links to the post "${post.title}" and opens it`, async ({ page }) => {
          await page.goto('/blog/')
          await page.getByRole('link', { name: post.title }).click()
          await expect(page).toHaveURL(`/blog/${post.slug}/`)
          await expect(page.getByRole('heading', { level: 1 })).toHaveText(post.title)
        })
      }
    })
  })
}
