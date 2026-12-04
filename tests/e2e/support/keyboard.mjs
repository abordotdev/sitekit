import { expect } from '@playwright/test'

/**
 * Presses Tab through the whole page (until focus leaves the document or
 * `maxStops` is reached) and returns every focused element that does not end
 * up inside the viewport. The viewport check retries, because some templates
 * scroll the focused element into view with a smooth-scroll animation.
 */
export async function findOffscreenFocusStops(page, maxStops = 60) {
  const offscreen = []
  const focused = page.locator(':focus')

  for (let stop = 1; stop <= maxStops; stop++) {
    await page.keyboard.press('Tab')
    const description = await page.evaluate(() => {
      const el = document.activeElement
      if (!el || el === document.body) return null
      const name = (el.getAttribute('aria-label') || el.textContent || '').trim()
      return `${el.tagName.toLowerCase()} "${name.slice(0, 40)}"`
    })
    if (!description) break
    try {
      await expect(focused).toBeInViewport({ timeout: 1500 })
    } catch {
      offscreen.push(`tab stop ${stop}: ${description}`)
    }
  }
  return offscreen
}
