import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'

const client = process.argv[2]

if (!client) {
  console.error('Uzycie: npm run deploy -- <client>')
  process.exit(1)
}

const plikKlienta = new URL(`../src/clients/${client}.js`, import.meta.url)

if (!existsSync(plikKlienta)) {
  console.error(`Nie ma pliku src/clients/${client}.js`)
  process.exit(1)
}

const plikFirebaserc = new URL('../.firebaserc', import.meta.url)

if (!existsSync(plikFirebaserc)) {
  console.error(
    'Brakuje pliku .firebaserc.\n' +
      'To ten plik laczy nazwy demo z projektami Firebase.\n' +
      'Zobacz GUIDE.md, sekcja "One-time setup".',
  )
  process.exit(1)
}

let projekty
try {
  projekty = JSON.parse(readFileSync(plikFirebaserc, 'utf8')).projects ?? {}
} catch {
  console.error(
    'Plik .firebaserc jest uszkodzony (nie da sie go odczytac jako JSON).\n' +
      'Zobacz GUIDE.md, sekcja "One-time setup", i porownaj\n' +
      'plik z przykladem.',
  )
  process.exit(1)
}

const identyfikatorProjektu = projekty[client]

if (!identyfikatorProjektu) {
  console.error(
    `W pliku .firebaserc brakuje wpisu dla klienta "${client}".\n` +
      'Dopisz go w sekcji "projects". Zobacz GUIDE.md, sekcja\n' +
      '"Adding a new client".',
  )
  process.exit(1)
}

if (identyfikatorProjektu.startsWith('WSTAW-')) {
  console.error(
    `W pliku .firebaserc wpis dla klienta "${client}" nie jest jeszcze wypelniony\n` +
      `(nadal jest tam tekst "${identyfikatorProjektu}").\n` +
      'Zanim opublikujesz to demo, zaloz dla niego projekt w konsoli Firebase\n' +
      'i wklej jego identyfikator w miejsce tego tekstu.\n' +
      'Instrukcja krok po kroku jest w pliku GUIDE.md, sekcja\n' +
      '"One-time setup".',
  )
  process.exit(1)
}

const { default: clientData } = await import(plikKlienta)

if (clientData.formKey === 'PODMIEN-MNIE') {
  console.warn(
    `UWAGA: client "${client}" nie ma jeszcze wlasnego klucza formularza\n` +
      '(pole formKey w pliku klienta to wciaz "PODMIEN-MNIE").\n' +
      'Strona sie opublikuje, ale formularz kontaktowy NIE BEDZIE DZIALAL,\n' +
      'dopoki nie wstawisz prawdziwego klucza z web3forms.com.\n' +
      'Instrukcja jest w pliku GUIDE.md, sekcja "Contact form key".',
  )
}

const kroki = [
  ['node', ['scripts/run.mjs', 'build', client]],
  ['npx', ['firebase', 'use', client]],
  ['npx', ['firebase', 'deploy', '--only', 'hosting']],
]

for (const [polecenie, argumenty] of kroki) {
  const wynik = spawnSync(polecenie, argumenty, { stdio: 'inherit', shell: true })
  if (wynik.status !== 0) {
    console.error(`Krok zakonczony bledem: ${polecenie} ${argumenty.join(' ')}`)
    process.exit(wynik.status ?? 1)
  }
}

console.log(`Opublikowano demo: ${client}`)
