/**
 * Visits every page reachable through same-origin links, starting at "/", and
 * returns the links that answered with an error status. Each entry names the
 * page the link was first found on, so a failure points straight at the source.
 */
export async function findBrokenInternalLinks(page, baseURL) {
  const origin = new URL(baseURL).origin
  const foundOn = new Map([['/', '(start)']])
  const queue = ['/']
  const broken = []

  while (queue.length > 0) {
    const path = queue.shift()
    const response = await page.goto(path)
    const status = response?.status() ?? 0
    if (status >= 400) {
      broken.push({ path, status, linkedFrom: foundOn.get(path) })
      continue
    }
    const hrefs = await page
      .locator('a[href]')
      .evaluateAll((links) => links.map((a) => a.href))
    for (const href of hrefs) {
      const url = new URL(href)
      if (url.origin !== origin || foundOn.has(url.pathname)) continue
      foundOn.set(url.pathname, path)
      queue.push(url.pathname)
    }
  }
  return broken
}
