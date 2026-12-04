/* global document, window */
import { topics } from './guide-data.js'
const $ = (selector) => document.querySelector(selector)
let topicIndex = 0
let stepIndex = 0
let timer = null
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
const card = (title, text = '') =>
  `<div class="demo-card"><h4>${title}</h4>${text ? `<p>${text}</p>` : '<div class="demo-lines"><i></i><i></i></div>'}</div>`
const poster = () =>
  '<div class="demo-poster"><small>Twoje studio</small><h4>Tytuł Twojego<br />ogłoszenia</h4><span>Dzień i godzina</span><div class="poster-decoration"></div><small>Podgląd przykładowy</small></div>'
const chart = () =>
  '<div class="demo-chart" aria-label="Schemat wykresu, bez rzeczywistych danych"><span style="--bar:35%"></span><span style="--bar:62%"></span><span style="--bar:48%"></span><span style="--bar:80%"></span><span style="--bar:67%"></span><span style="--bar:94%"></span></div><small class="demo-muted">Wykres poglądowy · bez danych</small>'
function screenFor(step) {
  const [, , type, label, fields] = step
  let content = ''
  if (type === 'login')
    content =
      '<div class="demo-login"><img src="./mark.svg?v=20260912-brand2" alt="" width="94" height="94" /><h4>Tapin</h4><p>Panel Twojego studia</p></div>'
  if (type === 'loading')
    content =
      '<div class="demo-login"><img src="./mark.svg?v=20260912-brand2" alt="" width="94" height="94" /><h4>Otwieram Tapin…</h4><div class="demo-loader"><i></i></div><p>Jeśli pojawi się błąd, spróbuj ponownie.</p></div>'
  if (type === 'home')
    content =
      '<h4 class="screen-heading">Twoje studio</h4><div class="demo-totals"><span>Łącznie<b>—</b></span><span>Ten tydzień<b>—</b></span><span>Zapisy<b>—</b></span></div>' +
      card('Ogłoszenie') +
      '<div class="demo-menu"><span>Start</span><span>Nowe</span><span>Odśwież</span><span>Więcej</span></div>'
  if (type === 'board')
    content =
      '<h4 class="screen-heading">Tablica studia</h4>' +
      card('Ogłoszenie', 'Aktualna informacja lub wydarzenie') +
      '<div class="demo-switch">Widoczne <i></i></div>' +
      card('Wizytówka', 'Stała prezentacja studia')
  if (type === 'business')
    content =
      '<h4 class="screen-heading">Wizytówka</h4>' +
      chart() +
      card('Twoje studio', 'Opis · grafik · informacje') +
      '<span class="demo-tag">Bez daty ważności i zapisów</span>'
  if (type === 'form')
    content =
      '<h4 class="screen-heading">Uzupełnij pola</h4>' +
      fields
        .map(
          (field) =>
            `<div class="demo-field"><span>${field}</span><div>${field.includes('opcjonalnie') ? 'Opcjonalnie' : 'Twoja treść'}</div></div>`,
        )
        .join('')
  if (type === 'signup')
    content =
      '<h4 class="screen-heading">Zapisy klientek</h4><div class="demo-switch">Przyciski do zapisu <i></i></div>' +
      card('Kto idzie', 'Odpowiedzi przy ogłoszeniu') +
      '<div class="demo-totals"><span>Idę<b>—</b></span><span>Nie tym razem<b>—</b></span></div>'
  if (type === 'publish')
    content =
      '<h4 class="screen-heading">Wygląd i podgląd</h4>' +
      poster() +
      '<div class="demo-secondary">Zapisz szkic</div>'
  if (type === 'poster')
    content =
      '<div class="demo-menu"><span>Tło</span><span>Tekst</span><span>Cena</span></div>' +
      poster() +
      '<div class="demo-swatches" role="group" aria-label="Wypróbuj kolor makiety"><button type="button" data-color="mint" aria-label="Miętowy" aria-pressed="true"></button><button type="button" data-color="blue" aria-label="Błękitny" aria-pressed="false"></button><button type="button" data-color="sea" aria-label="Morski" aria-pressed="false"></button></div>'
  if (type === 'schedule')
    content =
      '<h4 class="screen-heading">Kiedy</h4><div class="demo-menu"><span>Pojedyncze terminy</span><span>Grafik tygodniowy</span></div><div class="demo-week"><span>Pn</span><span>Wt</span><span>Śr</span><span>Cz</span><span>Pt</span></div><div class="demo-schedule"><div>Nazwa zajęć <span>Godzina</span></div><div>Nazwa zajęć <span>Godzina</span></div><div>Nazwa zajęć <span>Godzina</span></div></div>'
  if (type === 'share')
    content =
      '<h4 class="screen-heading">Plakat i tekst</h4>' +
      poster() +
      '<div class="demo-message">Tekst ogłoszenia<br /><span>+ link do tablicy studia</span></div>'
  if (type === 'history')
    content =
      '<h4 class="screen-heading">Historia</h4><div class="demo-menu"><span>Szkice</span><span>Niewidoczne</span></div>' +
      card('Tytuł ogłoszenia', 'Szkic · dostępny dla właścicielki') +
      card('Wcześniejsze ogłoszenie', 'Do ponownego użycia')
  if (type === 'account')
    content =
      '<h4 class="screen-heading">Więcej</h4>' +
      card('Historia', 'Archiwum i szkice') +
      card('Wejścia', 'Wykres i liczby') +
      card('Konto', 'Logo, nazwa, wyloguj')
  if (type === 'stats')
    content =
      '<h4 class="screen-heading">Wejścia</h4><div class="demo-menu"><span>Dziś</span><span>Tydzień</span><span>Miesiąc</span><span>Rok</span></div>' +
      chart() +
      '<div class="demo-legend"><span>Tablica</span><span>Wizytówka</span><span>Ogłoszenie</span></div><div class="demo-totals"><span>Idę<b>—</b></span><span>Nie tym razem<b>—</b></span></div>'
  if (type === 'client')
    content =
      '<h4 class="screen-heading">Tablica studia</h4>' +
      poster() +
      '<span class="demo-tag">Widok klientki · bez konta</span>'
  if (type === 'cancel-attendance')
    content =
      '<h4 class="screen-heading">Odwołać obecność?</h4>' +
      card('Potwierdzenie', 'Potwierdź odwołanie swojej odpowiedzi.')
  if (type === 'confirm')
    content =
      '<h4 class="screen-heading">Zdjąć ogłoszenie?</h4>' +
      card(
        'Potwierdzenie',
        'Ogłoszenie zostanie w historii. Na tablicy zostanie wizytówka.',
      ) +
      '<span class="demo-secondary">Anuluj — pozostawia ogłoszenie</span>'
  if (type === 'empty')
    content =
      '<h4 class="screen-heading">Start</h4>' +
      card(
        'Miejsce na nowe ogłoszenie',
        'Szkice i wcześniejsze wpisy znajdziesz w historii.',
      ) +
      card('Wizytówka', 'Widoczna automatycznie')
  return `<div class="screen-frame">${content}<button type="button" class="demo-action target" data-hotspot><span class="click-ring"></span>${label}<img class="tap-pointer" src="./hand.svg" alt="" width="32" height="37" /></button></div>`
}
function stop() {
  if (timer) window.clearInterval(timer)
  timer = null
  $('#play-guide').textContent = '▶ Odtwórz pokaz'
  $('#play-guide').setAttribute('aria-pressed', 'false')
  $('#tutorial').classList.remove('playing')
}
function render() {
  const topic = topics[topicIndex]
  const step = topic.steps[stepIndex]
  $('#topic-name').textContent = topic.title
  $('#step-count').textContent = `Krok ${stepIndex + 1} z ${topic.steps.length}`
  $('#step-title').textContent = step[0]
  $('#step-copy').textContent = step[1]
  $('#click-label').textContent = `Na ekranie: ${step[3]}`
  $('#tutorial-screen').innerHTML = screenFor(step)
  $('#microsteps').replaceChildren(
    ...topic.steps.map((item, index) => {
      const button = document.createElement('button')
      button.type = 'button'
      button.textContent = String(index + 1)
      button.setAttribute('aria-label', `Krok ${index + 1}: ${item[0]}`)
      button.setAttribute('aria-pressed', String(index === stepIndex))
      button.addEventListener('click', () => {
        stop()
        stepIndex = index
        render()
      })
      return button
    }),
  )
  $('#tutorial-prev').disabled = stepIndex === 0
  $('#tutorial-next').textContent =
    stepIndex === topic.steps.length - 1 ? 'Następny temat' : 'Dalej'
  document
    .querySelectorAll('[data-topic]')
    .forEach((link, index) =>
      link.setAttribute('aria-current', index === topicIndex ? 'step' : 'false'),
    )
  $('#tutorial-screen [data-hotspot]').addEventListener('click', () => {
    stop()
    advance()
    $('#tutorial-screen [data-hotspot]').focus({ preventScroll: true })
  })
  document.querySelectorAll('[data-color]').forEach((button) =>
    button.addEventListener('click', () => {
      stop()
      const colors = { mint: '#bde5d8', blue: '#bdddf3', sea: '#94d5d7' }
      $('.demo-poster').style.background = colors[button.dataset.color]
      document
        .querySelectorAll('[data-color]')
        .forEach((item) => item.setAttribute('aria-pressed', String(item === button)))
    }),
  )
}
function selectTopic(index, updateHash = true) {
  topicIndex = index
  stepIndex = 0
  $('#full-instructions').replaceChildren(
    $('#chapter-' + (index + 1)).content.cloneNode(true),
  )
  $('.full-instructions').open = false
  if (updateHash) window.history.replaceState(null, '', '#manual-' + (index + 1))
  render()
}
function advance() {
  if (stepIndex < topics[topicIndex].steps.length - 1) {
    stepIndex++
    render()
  } else {
    stop()
    selectTopic((topicIndex + 1) % topics.length)
  }
}
$('#topic-grid').replaceChildren(
  ...topics.map((topic, index) => {
    const link = document.createElement('a')
    link.href = '#manual-' + (index + 1)
    link.dataset.topic = String(index)
    link.innerHTML = `<span aria-hidden="true">${topic.icon}</span><span>${topic.title}</span>`
    link.addEventListener('click', (event) => {
      event.preventDefault()
      stop()
      selectTopic(index)
      $('#tutorial').scrollIntoView({
        behavior: reducedMotion.matches ? 'instant' : 'smooth',
        block: 'start',
      })
    })
    return link
  }),
)
$('#tutorial-next').addEventListener('click', () => {
  stop()
  advance()
})
$('#tutorial-prev').addEventListener('click', () => {
  stop()
  stepIndex = Math.max(0, stepIndex - 1)
  render()
})
$('#play-guide').addEventListener('click', () => {
  if (timer) return stop()
  $('#play-guide').textContent = 'Ⅱ Zatrzymaj pokaz'
  $('#play-guide').setAttribute('aria-pressed', 'true')
  $('#tutorial').classList.add('playing')
  timer = window.setInterval(advance, 6500)
})
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stop()
})
function fromHash() {
  const match = window.location.hash.match(/^#manual-(\d+)$/)
  selectTopic(
    match ? Math.max(0, Math.min(topics.length - 1, Number(match[1]) - 1)) : 0,
    false,
  )
}
window.addEventListener('hashchange', () => {
  stop()
  fromHash()
})
fromHash()

let tourPlaying = false
function setTour(playing) {
  tourPlaying = playing
  $('#tour-image').src = playing
    ? './tapin-tour.gif?v=20260912-brand2'
    : './tapin-tour-still.webp?v=20260912-brand2'
  $('#tour-toggle').textContent = playing ? 'Ⅱ Zatrzymaj GIF' : '▶ Odtwórz GIF'
  $('#tour-toggle').setAttribute('aria-pressed', String(playing))
}
$('#tour-toggle').addEventListener('click', () => setTour(!tourPlaying))
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) setTour(false)
})
setTour(!reducedMotion.matches)
