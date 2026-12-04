import { spawn } from 'node:child_process'
import { existsSync, readdirSync, rmSync } from 'node:fs'

const [polecenie, client] = process.argv.slice(2)

if (!polecenie || !client) {
  console.error('Uzycie: npm run dev -- <client>')
  console.error('        npm run build -- <client>')
  process.exit(1)
}

if (!existsSync(new URL(`../src/clients/${client}.js`, import.meta.url))) {
  console.error(`Nie ma pliku src/clients/${client}.js`)
  process.exit(1)
}

const proces = spawn('npx', ['astro', polecenie], {
  stdio: 'inherit',
  shell: true,
  env: { ...process.env, CLIENT: client },
})

proces.on('exit', (kod) => {
  if (polecenie === 'build' && (kod ?? 1) === 0) {
    removeOtherImages(client)
  }
  process.exit(kod ?? 1)
})

// public/images/ zawiera podkatalogi wszystkich klientow naraz (to jedyny
// wspolny katalog public/). Astro kopiuje go w calosci do dist/, wiec po
// zbudowaniu strony trzeba wyciac katalogi klientow innych niz ten, dla
// ktorego wlasnie budujemy — inaczej kazde demo publikuje cudze zdjecia.
function removeOtherImages(client) {
  const katalogZdjec = new URL('../dist/images/', import.meta.url)
  if (!existsSync(katalogZdjec)) return
  for (const wpis of readdirSync(katalogZdjec, { withFileTypes: true })) {
    if (wpis.isDirectory() && wpis.name !== client) {
      rmSync(new URL(`${wpis.name}/`, katalogZdjec), { recursive: true, force: true })
    }
  }
}
