import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { cpSync, mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { DEMOS, readMeta } from './panel.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))

export function createHostingPlan(projectId) {
  if (!/^[a-z][a-z0-9-]{4,28}[a-z0-9]$/.test(projectId || '')) {
    throw new Error(
      'Podaj identyfikator projektu Firebase: npm run showroom:build -- PROJECT_ID',
    )
  }
  const suffix = createHash('sha256').update(projectId).digest('hex').slice(0, 8)
  return [
    { id: 'panel', site: projectId },
    ...DEMOS.map(({ id }) => ({ id, site: `${id.slice(0, 18)}-${suffix}` })),
  ].map(({ id, site }) => ({
    id,
    site,
    url: `https://${site}.web.app/`,
  }))
}

async function buildShowroom(projectId) {
  const plan = createHostingPlan(projectId)
  const outputRoot = join(root, 'dist-showroom')
  mkdirSync(outputRoot, { recursive: true })
  // Every build is isolated so a failed build cannot leave a deployable mix of versions.
  const output = mkdtempSync(join(outputRoot, 'release-'))
  const entries = []
  for (const demo of DEMOS) {
    console.log(`Buduję demo: ${demo.id}`)
    const destination = join(output, demo.id)
    if (demo.staticPath) {
      cpSync(join(root, demo.staticPath), destination, { recursive: true })
    } else {
      const result = spawnSync(
        process.execPath,
        [
          join(root, 'node_modules/astro/bin/astro.mjs'),
          'build',
          '--outDir',
          destination,
        ],
        { cwd: root, env: { ...process.env, CLIENT: demo.id }, stdio: 'inherit' },
      )
      if (result.status !== 0) throw new Error(`Nie udało się zbudować: ${demo.id}`)
    }
    const meta = demo.meta ? { id: demo.id, ...demo.meta } : await readMeta(demo.id)
    entries.push({
      ...meta,
      industry: demo.industry,
      url: plan.find(({ id }) => id === demo.id).url,
    })
  }
  const panel = join(output, 'panel')
  cpSync(join(root, 'panel'), panel, { recursive: true })
  writeJson(join(panel, 'dema.json'), {
    generated: new Date().toISOString(),
    tryb: 'demo',
    demos: entries,
  })
  const hosting = plan.map(({ id, site }) => ({
    site,
    public: join(output, id).replaceAll('\\', '/'),
    ignore: [
      '**/.*',
      '**/node_modules/**',
      ...(id !== 'tapin' && id !== 'panel'
        ? [
            'tapin/**',
            ...DEMOS.filter((demo) => demo.id !== id).map(
              (demo) => `images/${demo.id}/**`,
            ),
          ]
        : []),
    ],
    cleanUrls: true,
    headers: [
      { source: '**', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    ],
  }))
  writeJson(join(output, 'firebase.json'), { hosting })
  writeJson(join(output, 'sites.json'), { projectId, sites: plan })
  console.log(`\nPaczka: ${output}`)
  console.log(`Panel po publikacji: ${plan[0].url}`)
  console.log('Paczka jest lokalna. Nic nie zostało opublikowane.')
}

function writeJson(path, value) {
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, JSON.stringify(value, null, 2) + '\n')
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  buildShowroom(process.argv[2]).catch((error) => {
    console.error(error.message)
    process.exitCode = 1
  })
}
