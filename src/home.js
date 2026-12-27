import './styles/editorial.css'
import { ARTICLES } from './articles/registry.js'
import { getCaliforniaTime, getTimeAtmosphere } from './world/timeOfDay.js'

function renderArticles() {
  const container = document.getElementById('articles-list')
  if (!container) return

  container.innerHTML = ARTICLES.map((article) => {
    const lensLinks = article.lenses
      .filter((l) => l.id !== 'full')
      .map(
        (l) =>
          `<a href="${article.href}?lens=${l.id}" class="lens-chip">${l.label}</a>`
      )
      .join('')

    const arcHtml = article.arcStops
      .map((stop) => `<span class="arc-stop">${stop}</span>`)
      .join('<span class="arc-arrow" aria-hidden="true">&rarr;</span>')

    return `
      <article class="feature-article-card">
        <div class="feature-card-meta">
          <span class="mono-tag">${article.date}</span>
          <span class="meta-dot" aria-hidden="true">&middot;</span>
          <span class="mono-tag">${article.readMinutes} min read</span>
          <span class="meta-dot" aria-hidden="true">&middot;</span>
          <span class="mono-tag mono-tag--accent">${article.exhibitCount} interactive exhibits</span>
        </div>

        <a href="${article.href}" class="feature-card-link">
          <h3 class="feature-card-title">${article.title}</h3>
          <p class="feature-card-subtitle">${article.subtitle}</p>
          <p class="feature-card-dek">${article.dek}</p>
        </a>

        <div class="feature-card-arc" aria-label="Story arc">
          ${arcHtml}
        </div>

        <div class="feature-card-actions">
          <a href="${article.href}" class="btn-primary">
            Read essay
            <span aria-hidden="true">&rarr;</span>
          </a>
          <div class="lens-chip-group" aria-label="Open with a reading lens">
            <span class="lens-chip-prefix">Or open by lens:</span>
            ${lensLinks}
          </div>
        </div>
      </article>
    `
  }).join('')
}

function updateCaliforniaClock() {
  const el = document.getElementById('portal-ca-time')
  if (!el) return
  const ca = getCaliforniaTime()
  const atmo = getTimeAtmosphere(ca.decimalHour)
  el.textContent = `Mill Valley · ${ca.formatted} · ${atmo.label}`
}

renderArticles()
updateCaliforniaClock()
setInterval(updateCaliforniaClock, 30000)
