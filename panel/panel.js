const grid = document.getElementById('siatka')
const status = document.getElementById('status')
const count = document.getElementById('licznik')

function showError(text) {
  status.hidden = false
  status.classList.add('error')
  status.textContent = text
}

try {
  const res = await fetch('./dema.json', { cache: 'no-store' })
  if (!res.ok) throw new Error('HTTP ' + res.status)
  const data = await res.json()
  document.querySelector('.brand-env').textContent =
    data.tryb === 'local' ? 'local' : 'demo'
  const demos = data.demos || []

  count.textContent = demos.length
    ? `${demos.length} ${demos.length === 1 ? 'demo' : 'dem'}`
    : '0 dem'

  if (!demos.length) {
    showError('Brak dem — odpal: npm run panel')
  } else {
    status.hidden = true
  }

  for (const d of demos) {
    const c1 = d.colors?.primary || '#3fd0ff'
    const c2 = d.colors?.accent || '#5a6a88'
    const bg = d.colors?.background || '#1a1f2a'

    const a = document.createElement('a')
    a.className = 'karta'
    a.href = d.url
    a.target = '_blank'
    a.rel = 'noopener noreferrer'
    a.style.setProperty('--c1', c1)
    a.style.setProperty('--c2', c2)
    a.setAttribute('aria-label', `Otwórz podgląd: ${d.name}`)

    a.innerHTML = `
      <div class="karta-head">
        <p class="karta-branza">${escapeHtml(d.industry || d.template || '')}</p>
        <span class="karta-chip" aria-hidden="true"></span>
      </div>
      <h2 class="karta-nazwa">${escapeHtml(d.name)}</h2>
      <p class="karta-haslo">${escapeHtml(d.tagline || d.subtitle || '')}</p>
      <div class="karta-stopka">
        <div class="swatche" aria-hidden="true">
          <i class="swatch" style="background:${c1}"></i>
          <i class="swatch" style="background:${c2}"></i>
          <i class="swatch" style="background:${bg}"></i>
        </div>
        <span class="karta-cta">otwórz <i aria-hidden="true">→</i></span>
      </div>
    `
    grid.appendChild(a)
  }
} catch (err) {
  count.textContent = 'błąd'
  showError('Brak dema.json — odpal: npm run panel')
  console.error(err)
}

function escapeHtml(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}
