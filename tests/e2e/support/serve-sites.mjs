// Builds every site from SITES with the regular production build and serves
// each build output on its own port. Used as Playwright's webServer.
//
// Set E2E_SKIP_BUILD=1 to reuse the builds already in dist-e2e/.
import { spawnSync } from 'node:child_process'
import { cpSync, existsSync, readFileSync, rmSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SITES } from './sites.mjs'

const root = fileURLToPath(new URL('../../../', import.meta.url))
const outRoot = join(root, 'dist-e2e')

const CONTENT_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.glb': 'model/gltf-binary',
  '.splinecode': 'application/octet-stream',
}

function build(id) {
  console.log(`[e2e] building ${id}`)
  const result = spawnSync(process.execPath, ['scripts/run.mjs', 'build', id], {
    cwd: root,
    stdio: 'inherit',
  })
  if (result.status !== 0) {
    throw new Error(`Build failed for client "${id}"`)
  }
  const target = join(outRoot, id)
  rmSync(target, { recursive: true, force: true })
  cpSync(join(root, 'dist'), target, { recursive: true })
}

function resolveFile(dir, urlPath) {
  const decoded = decodeURIComponent(urlPath.split('?')[0])
  const candidate = normalize(join(dir, decoded))
  if (!candidate.startsWith(dir + sep) && candidate !== dir) return null
  if (existsSync(candidate) && statSync(candidate).isDirectory()) {
    const index = join(candidate, 'index.html')
    return existsSync(index) ? index : null
  }
  return existsSync(candidate) ? candidate : null
}

function serve(id, port) {
  const dir = join(outRoot, id)
  const server = createServer((req, res) => {
    const file = resolveFile(dir, req.url ?? '/')
    if (!file) {
      const notFound = join(dir, '404.html')
      res.writeHead(404, { 'content-type': CONTENT_TYPES['.html'] })
      res.end(existsSync(notFound) ? readFileSync(notFound) : 'Not found')
      return
    }
    const type = CONTENT_TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream'
    res.writeHead(200, { 'content-type': type })
    res.end(readFileSync(file))
  })
  server.listen(port, '127.0.0.1', () => {
    console.log(`[e2e] ${id} -> http://127.0.0.1:${port}/`)
  })
}

if (process.env.E2E_SKIP_BUILD !== '1') {
  for (const site of SITES) build(site.id)
}
for (const site of SITES) serve(site.id, site.port)
