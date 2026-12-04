import { spawn, spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
const panelDir = join(root, 'panel')
const cacheDir = join(root, 'panel-cache')

/** Dema w panelu (bez example.js — to tylko wzorzec do kopiowania). */
export const DEMOS = [
  {
    id: 'tapin',
    industry: 'Aplikacja dla studia',
    port: 4310,
    staticPath: 'public/tapin',
    meta: {
      name: 'Tapin',
      tagline: 'Piszesz raz. Wysyłasz gdzie chcesz.',
      colors: { primary: '#526a80', accent: '#c5e2df', background: '#e8e9ec' },
      template: 'pearl',
    },
  },
  {
    id: 'windows',
    industry: 'Okna i moskitiery',
    port: 4301,
  },
  {
    id: 'social-media',
    industry: 'Social media',
    port: 4302,
  },
  {
    id: 'web-studio',
    industry: 'Strony WWW',
    port: 4303,
  },
  {
    id: 'webforge-reference',
    industry: 'Strony WWW',
    port: 4304,
  },
  {
    id: 'atelier',
    industry: 'Agencja WWW · boutique',
    port: 4308,
  },
  {
    id: 'aura',
    industry: 'YT · Rolki · Social',
    port: 4309,
  },
  {
    id: 'pilates',
    industry: 'Pilates / fitness',
    port: 4305,
  },
  {
    id: 'physiotherapist',
    industry: 'Fizjoterapia',
    port: 4306,
  },
  {
    id: 'shop',
    industry: 'Sklep / kwiaciarnia',
    port: 4307,
  },
  {
    id: 'artinspo',
    industry: 'Portfolio artystki',
    port: 4311,
    staticPath: 'showroom-static/artinspo',
    meta: {
      name: 'ArtInspo',
      tagline: 'Textured paintings, shown on the wall',
      colors: { primary: '#262624', accent: '#9c7a3a', background: '#d9d6cb' },
      template: 'artinspo',
    },
  },
]

const PANEL_PORT = 4300
const tylkoZbuduj = process.argv.includes('--build')
const pominBuild = process.argv.includes('--skip-build')
const tylkoJson = process.argv.includes('--json')

function buildClient(id) {
  console.log(`\n→ Buduję: ${id}`)
  const wynik = spawnSync('npm', ['run', 'build', '--', id], {
    cwd: root,
    shell: true,
    stdio: 'inherit',
    env: process.env,
  })
  if ((wynik.status ?? 1) !== 0) {
    throw new Error(`Build nieudany: ${id}`)
  }
  const cel = join(cacheDir, id)
  rmSync(cel, { recursive: true, force: true })
  mkdirSync(cacheDir, { recursive: true })
  cpSync(join(root, 'dist'), cel, { recursive: true })
  console.log(`  skopiowano → panel-cache/${id}`)
}

export async function readMeta(id) {
  const plik = join(root, 'src', 'clients', `${id}.js`)
  if (!existsSync(plik)) {
    throw new Error(`Brak pliku klienta: ${id}`)
  }
  const { default: client } = await import(pathToFileURL(plik).href + `?t=${Date.now()}`)
  return {
    id,
    name: client.name,
    tagline: client.tagline || '',
    subtitle: client.subtitle || '',
    colors: client.colors,
    template: client.template || 'classic',
  }
}

async function writeDemosJson(wpisy) {
  const dane = {
    generated: new Date().toISOString(),
    tryb: 'local',
    panelPort: PANEL_PORT,
    demos: wpisy,
  }
  writeFileSync(join(panelDir, 'dema.json'), JSON.stringify(dane, null, 2), 'utf8')
  console.log('\n✓ panel/dema.json')
}

function startServe(katalog, port, etykieta) {
  const dziecko = spawn('npx', ['--yes', 'serve', katalog, '-l', String(port)], {
    cwd: root,
    shell: true,
    stdio: 'ignore',
    env: process.env,
  })
  dziecko.on('exit', (kod) => {
    if (kod && kod !== 0) {
      console.error(`  serve ${etykieta} zakończył się kodem ${kod}`)
    }
  })
  console.log(`  serve ${etykieta} → http://127.0.0.1:${port}/`)
  return dziecko
}

async function main() {
  if (!existsSync(panelDir)) {
    throw new Error('Brak katalogu panel/')
  }

  const wpisy = []

  for (const demo of DEMOS) {
    if (demo.staticPath) {
      if (!existsSync(join(root, demo.staticPath, 'index.html'))) {
        throw new Error(`Missing static demo: ${demo.staticPath}/index.html`)
      }
    } else if (!pominBuild && !tylkoJson) {
      buildClient(demo.id)
    } else if (!tylkoJson && !existsSync(join(cacheDir, demo.id))) {
      console.error(`Brak panel-cache/${demo.id} — odpal bez --skip-build`)
      process.exit(1)
    }

    const meta = demo.meta ? { id: demo.id, ...demo.meta } : await readMeta(demo.id)
    wpisy.push({
      ...meta,
      industry: demo.industry,
      port: demo.port,
      url: `http://127.0.0.1:${demo.port}/`,
    })
  }

  await writeDemosJson(wpisy)

  if (tylkoZbuduj || tylkoJson) {
    return
  }

  console.log('\n→ Uruchamiam serwery…')
  const procesy = []
  for (const demo of DEMOS) {
    const directory = demo.staticPath
      ? join(root, demo.staticPath)
      : join(cacheDir, demo.id)
    procesy.push(startServe(directory, demo.port, demo.id))
  }
  procesy.push(startServe(panelDir, PANEL_PORT, 'PANEL'))

  const zatrzymaj = () => {
    for (const p of procesy) {
      try {
        p.kill()
      } catch {
        /* ignore */
      }
    }
    process.exit(0)
  }
  process.on('SIGINT', zatrzymaj)
  process.on('SIGTERM', zatrzymaj)

  console.log('\n========================================')
  console.log(`  PANEL: http://127.0.0.1:${PANEL_PORT}/`)
  console.log('========================================')
  console.log('Kliknij kartę dema, żeby otworzyć podgląd.')
  console.log('Ctrl+C zatrzymuje wszystkie serwery.')
  console.log('(Firebase: później — uzupełnij .firebaserc i publikuj)\n')

  await new Promise(() => {})
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  main().catch((err) => {
    console.error(err.message || err)
    process.exit(1)
  })
}
