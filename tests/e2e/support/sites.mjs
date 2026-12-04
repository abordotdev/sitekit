// Client sites exercised by the e2e suite, with the expected values read from
// the same client data modules the build uses. Tests assert against these
// values instead of hard-coding copy, so the suite follows the data.
import { readdirSync, readFileSync } from 'node:fs'
import { validateClient } from '../../../src/lib/client.js'
import { buildMenu } from '../../../src/lib/menu.js'

// One client per distinct layout family, each with a different feature mix:
// - pilates:    "classic" template, blog and gallery enabled
// - windows:    "window" template, custom gallery, contact modal
// - web-studio: "code-studio" template, no blog, no gallery
const SITE_LIST = [
  { id: 'pilates', port: 4411 },
  { id: 'windows', port: 4412 },
  { id: 'web-studio', port: 4413 },
]

const contentRoot = new URL('../../../src/content/blog/', import.meta.url)

function readBlogPosts(id) {
  const dir = new URL(`${id}/`, contentRoot)
  let files
  try {
    files = readdirSync(dir).filter((f) => f.endsWith('.md'))
  } catch {
    return []
  }
  return files.map((file) => {
    const source = readFileSync(new URL(file, dir), 'utf8')
    const title = /^title:\s*(.+)$/m.exec(source)?.[1].trim() ?? ''
    return { slug: file.replace(/\.md$/, ''), title }
  })
}

async function loadSite({ id, port }) {
  const module = await import(`../../../src/clients/${id}.js`)
  const client = validateClient(module.default)
  return {
    id,
    port,
    baseURL: `http://127.0.0.1:${port}`,
    client,
    menu: buildMenu(client),
    posts: client.blog ? readBlogPosts(id) : [],
  }
}

export const SITES = await Promise.all(SITE_LIST.map(loadSite))

/** Expected document title, same format as every template layout. */
export const pageTitle = (site, label) => `${label} — ${site.client.name}`

/** Phone number as it appears in tel: links (spaces removed). */
export const telHref = (site) => `tel:${site.client.phone.replace(/\s/g, '')}`
