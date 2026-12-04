// Lighthouse audit of the e2e client sites (performance, accessibility,
// best practices, SEO), on a phone and a desktop profile.
//
// Uses the production builds in dist-e2e/ made by the e2e suite, so run
// `npm run test:e2e` (or tests/e2e/support/serve-sites.mjs) once first.
// Serves each build on its own local port, runs Lighthouse in the Chromium
// that Playwright installed, prints a score table and saves the full HTML
// reports to test-results/lighthouse/.
//
// Usage: npm run test:lighthouse
//        LH_PORT_BASE=5590 npm run test:lighthouse   (pick other ports)
//        LH_MIN_SCORE=90 npm run test:lighthouse     (fail below a score)
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'
import * as chromeLauncher from 'chrome-launcher'
import lighthouse from 'lighthouse'
import desktopConfig from 'lighthouse/core/config/desktop-config.js'

const SITE_IDS = ['pilates', 'windows', 'web-studio']
const CATEGORIES = ['performance', 'accessibility', 'best-practices', 'seo']
const PORT_BASE = Number(process.env.LH_PORT_BASE ?? 4431)
const MIN_SCORE = Number(process.env.LH_MIN_SCORE ?? 0)

const root = fileURLToPath(new URL('../../', import.meta.url))
const outDir = join(root, 'test-results', 'lighthouse')

const CONTENT_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
}

function serve(dir, port) {
  const server = createServer((req, res) => {
    let file = normalize(join(dir, decodeURIComponent((req.url ?? '/').split('?')[0])))
    if (!file.startsWith(dir + sep) && file !== dir) {
      res.writeHead(403)
      res.end()
      return
    }
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html')
    if (!existsSync(file)) {
      res.writeHead(404, { 'content-type': CONTENT_TYPES['.html'] })
      res.end(readFileSync(join(dir, '404.html')))
      return
    }
    const type = CONTENT_TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream'
    res.writeHead(200, { 'content-type': type })
    res.end(readFileSync(file))
  })
  return new Promise((resolve) => server.listen(port, '127.0.0.1', () => resolve(server)))
}

mkdirSync(outDir, { recursive: true })
const chrome = await chromeLauncher.launch({
  chromePath: chromium.executablePath(),
  chromeFlags: ['--headless=new', '--no-first-run'],
})

const rows = []
try {
  for (const [index, id] of SITE_IDS.entries()) {
    const dir = join(root, 'dist-e2e', id)
    if (!existsSync(join(dir, 'index.html'))) {
      throw new Error(`No build in dist-e2e/${id}. Run npm run test:e2e first.`)
    }
    const port = PORT_BASE + index
    const server = await serve(dir, port)
    for (const [profile, config] of [
      ['phone', undefined],
      ['desktop', desktopConfig],
    ]) {
      const result = await lighthouse(
        `http://127.0.0.1:${port}/`,
        {
          port: chrome.port,
          output: 'html',
          logLevel: 'error',
          onlyCategories: CATEGORIES,
        },
        config,
      )
      writeFileSync(join(outDir, `${id}-${profile}.html`), result.report)
      const scores = Object.fromEntries(
        CATEGORIES.map((c) => [c, Math.round(result.lhr.categories[c].score * 100)]),
      )
      rows.push({ site: id, profile, ...scores })
    }
    server.close()
  }
} finally {
  await chrome.kill()
}

console.table(rows)
writeFileSync(join(outDir, 'summary.json'), JSON.stringify(rows, null, 2))
console.log(`Full reports: ${outDir}`)

const low = rows.flatMap((row) =>
  CATEGORIES.filter((c) => row[c] < MIN_SCORE).map(
    (c) => `${row.site} ${row.profile} ${c}`,
  ),
)
if (low.length > 0) {
  console.error(`Below ${MIN_SCORE}: ${low.join(', ')}`)
  process.exitCode = 1
}
