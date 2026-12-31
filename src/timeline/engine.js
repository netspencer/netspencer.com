/**
 * DIGITAL ARCHITECT — ELEVATION TIMELINE ENGINE
 * Production reverse-chronological horizontal drafting sheet for netspencer.com.
 */

import { PROFILE, TIMELINE_GROUPS } from './data.js'
import { renderArtifactPreview, mountInspectionExhibit } from './exhibits.js'

const THEME_STORAGE_KEY = 'netspencer-theme'

const FLAT_ITEMS = TIMELINE_GROUPS.flatMap((group) =>
  group.items.map((item) => ({ ...item, group }))
)

function getInitialTheme() {
  const docTheme = document.documentElement.dataset.theme
  if (docTheme === 'dark' || docTheme === 'light') return docTheme
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY)
    if (saved === 'dark' || saved === 'light') return saved
  } catch {
    // ignore storage errors
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function persistTheme(theme) {
  document.documentElement.dataset.theme = theme
  const metaTheme = document.querySelector('meta[name="theme-color"]')
  if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#111214' : '#f8f8f6')
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // ignore storage errors
  }
}

export function mountArchitectHomepage(root) {
  if (!root) return

  let theme = getInitialTheme()
  persistTheme(theme)

  let activeIdx = 0
  let openItemId = null
  let aboutOpen = false

  let sheetCounter = 0
  const groupsHtml = TIMELINE_GROUPS.map((group) => {
    const isMulti = group.items.length > 1
    const cardsHtml = group.items
      .map((item) => {
        sheetCounter += 1
        const sheetNum = String(sheetCounter).padStart(2, '0')
        return `
          <article
            class="el-stop"
            data-stop-id="${item.id}"
            data-group-id="${group.id}"
            style="--stem:${item.stemHeight}px"
          >
            <div class="el-callout">
              <span class="el-ref">DWG-${sheetNum}</span>
              <span class="el-metric">${item.metrics[0]?.label}: <b>${item.metrics[0]?.value}</b></span>
            </div>

            <button type="button" class="el-plate" data-open-stop="${item.id}">
              <span class="el-corner el-corner--tl" aria-hidden="true">+</span>
              <span class="el-corner el-corner--tr" aria-hidden="true">+</span>
              <span class="el-corner el-corner--bl" aria-hidden="true">+</span>
              <span class="el-corner el-corner--br" aria-hidden="true">+</span>
              <div class="el-plate-art">${renderArtifactPreview(item)}</div>
              <div class="el-plate-info">
                <div class="el-plate-row">
                  <h2>${item.title}</h2>
                  <span class="el-year">${item.yearRange}</span>
                </div>
                <p>${item.headline}</p>
              </div>
            </button>

            <div class="el-leader" aria-hidden="true">
              <span class="el-leader-stem"></span>
              <span class="el-leader-node"></span>
            </div>
          </article>`
      })
      .join('')

    return `
      <section class="el-group ${isMulti ? 'is-multi' : ''}" data-group-section="${group.id}" aria-label="${group.name}">
        <div class="el-zone-header">
          <div class="el-zone-sticky">
            <span class="el-zone-span">${group.span}</span>
            <strong class="el-zone-name">${group.name}</strong>
            <span class="el-zone-role">${group.role}</span>
            <span class="el-zone-city">${group.city}</span>
          </div>
          <div class="el-zone-bracket" aria-hidden="true"></div>
        </div>
        <div class="el-zone-cards">${cardsHtml}</div>
      </section>`
  }).join('')

  const rulerHtml = TIMELINE_GROUPS.map((group, gIdx) => {
    const dots = group.items
      .map(
        (item, iIdx) => `
          <button
            type="button"
            class="el-dot ${gIdx === 0 && iIdx === 0 ? 'is-near' : ''}"
            data-jump-stop="${item.id}"
            title="${group.name} — ${item.title} (${item.yearRange})"
            aria-label="${group.name}: ${item.title}"
          ></button>`
      )
      .join('')
    return `
      <div class="el-ruler-group ${gIdx === 0 ? 'is-active-group' : ''}" data-ruler-group="${group.id}">
        <div class="el-ruler-dots">${dots}</div>
        <button type="button" class="el-ruler-btn" data-jump-stop="${group.items[0].id}">
          <span class="el-ruler-year">${group.shortYear}</span>
          <span class="el-ruler-label">${group.name}</span>
        </button>
      </div>`
  }).join('')

  root.innerHTML = `
    <div class="da-app" id="da-app" data-theme="${theme}">
      <div class="da-grid-bg" aria-hidden="true"></div>

      <header class="da-header">
        <div class="da-brand">
          <a href="/" class="da-name">${PROFILE.name}</a>
          <span class="da-stamp">DIGITAL ARCHITECT · SHEET A-01</span>
        </div>

        <nav class="da-nav" aria-label="Primary">
          <button type="button" data-open-about>About</button>
          <a href="/writing/what-compounded/">Writing</a>
          <a href="/world/">World</a>
          <a href="mailto:${PROFILE.email}">Email</a>
          <button type="button" class="da-theme-btn" id="da-theme-toggle" title="Toggle light / dark sheet (D)" aria-label="Toggle light or dark mode">
            <span id="da-theme-icon" aria-hidden="true">${theme === 'dark' ? '☀' : '☾'}</span>
            <span id="da-theme-label">${theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
        </nav>
      </header>

      <main class="da-stage">
        <div class="el-track" id="el-track" tabindex="0" aria-label="Reverse-chronological career archive">
          <!-- Architectural Title Block -->
          <section class="el-titleblock" aria-label="Introduction">
            <div class="el-tb-head">
              <span>ARCHITECTURAL ARCHIVE</span>
              <span>PRESENT → 2007</span>
            </div>
            <div class="el-tb-main">
              <h1>Spencer<br/>Schoeben</h1>
              <p>${PROFILE.tagline}</p>
            </div>
            <div class="el-tb-grid">
              <div><small>CURRENT</small><strong class="el-tb-accent">Delphi · Founding Eng</strong></div>
              <div><small>DISCIPLINE</small><strong>Systems · AI · Product</strong></div>
              <div><small>LOCATION</small><strong>${PROFILE.location}</strong></div>
              <div><small>COORDS</small><strong>37.9060° N</strong></div>
            </div>
            <div class="el-tb-foot">
              <button type="button" class="da-btn-primary" data-scroll-first>Begin Inspection →</button>
              <a href="/embed.html" target="_blank" rel="noopener noreferrer" class="da-ghost-link">Digital Mind ↗</a>
            </div>
          </section>

          <!-- Continuous Elevation Drawing Plane -->
          <div class="el-plane">
            <div class="el-datum-line" aria-hidden="true"></div>
            ${groupsHtml}
          </div>

          <!-- 2007 Origin Closer -->
          <section class="el-closer" aria-label="Archive origin">
            <p class="el-closer-kicker">DATUM 00 · 2007</p>
            <h2>Every system traces back to curiosity.</h2>
            <p class="el-closer-copy">
              Twenty years from viewing source on a family computer to architecting systems that compound.
            </p>
            <button type="button" class="da-btn-primary" data-scroll-top>← Return to Present</button>
          </section>
        </div>
      </main>

      <footer class="el-ruler" aria-label="Chronological scale">
        <div class="el-progress" aria-hidden="true"><div class="el-progress-fill" id="el-progress-fill"></div></div>
        <div class="el-ruler-head">
          <span class="el-ruler-now" id="el-readout">Delphi · Overnight PR Agents · Late 2026</span>
          <span class="el-ruler-dir">SCALE PRESENT ← REWIND → 2007 · ← / → TO STEP · D FOR THEME</span>
        </div>
        <div class="el-ruler-groups">${rulerHtml}</div>
      </footer>

      <div class="da-overlay" id="da-modal" hidden></div>
    </div>
  `

  const app = root.querySelector('#da-app')
  const track = root.querySelector('#el-track')
  const modal = root.querySelector('#da-modal')
  const stops = Array.from(root.querySelectorAll('.el-stop'))
  const groups = Array.from(root.querySelectorAll('.el-group'))
  const dotTicks = Array.from(root.querySelectorAll('.el-dot'))
  const rulerGroups = Array.from(root.querySelectorAll('.el-ruler-group'))
  const readout = root.querySelector('#el-readout')
  const progressFill = root.querySelector('#el-progress-fill')
  const themeBtn = root.querySelector('#da-theme-toggle')
  const themeIcon = root.querySelector('#da-theme-icon')
  const themeLabel = root.querySelector('#da-theme-label')

  function applyTheme(next) {
    theme = next
    app.dataset.theme = theme
    persistTheme(theme)
    if (themeIcon) themeIcon.textContent = theme === 'dark' ? '☀' : '☾'
    if (themeLabel) themeLabel.textContent = theme === 'dark' ? 'Light' : 'Dark'
  }

  themeBtn?.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'))

  // Silky damped horizontal wheel inertia
  let targetScroll = 0
  let animFrame = null
  let usingSmoothWheel = false

  const tickSmooth = () => {
    const diff = targetScroll - track.scrollLeft
    if (Math.abs(diff) < 0.5) {
      track.scrollLeft = targetScroll
      animFrame = null
      usingSmoothWheel = false
      return
    }
    track.scrollLeft += diff * 0.14
    animFrame = requestAnimationFrame(tickSmooth)
  }

  app.addEventListener(
    'wheel',
    (e) => {
      if (openItemId || aboutOpen) return
      const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX
      if (delta === 0) return
      e.preventDefault()
      if (!usingSmoothWheel) {
        targetScroll = track.scrollLeft
        usingSmoothWheel = true
      }
      const max = Math.max(0, track.scrollWidth - track.clientWidth)
      targetScroll = Math.max(0, Math.min(max, targetScroll + delta * 1.25))
      if (!animFrame) animFrame = requestAnimationFrame(tickSmooth)
    },
    { passive: false }
  )

  // Drag to pan
  let dragging = false
  let startX = 0
  let startScroll = 0
  track.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, a')) return
    dragging = true
    usingSmoothWheel = false
    if (animFrame) {
      cancelAnimationFrame(animFrame)
      animFrame = null
    }
    startX = e.clientX
    startScroll = track.scrollLeft
    track.classList.add('is-dragging')
  })
  window.addEventListener('pointermove', (e) => {
    if (!dragging) return
    track.scrollLeft = startScroll - (e.clientX - startX)
  })
  window.addEventListener('pointerup', () => {
    dragging = false
    track.classList.remove('is-dragging')
  })

  const getCenter = (el) => {
    const tr = track.getBoundingClientRect()
    const er = el.getBoundingClientRect()
    return er.left - tr.left + track.scrollLeft + er.width / 2
  }
  const getLeft = (el) => {
    const tr = track.getBoundingClientRect()
    const er = el.getBoundingClientRect()
    return er.left - tr.left + track.scrollLeft
  }

  function updateActive() {
    const maxScroll = Math.max(1, track.scrollWidth - track.clientWidth)
    const progress = Math.max(0, Math.min(1, track.scrollLeft / maxScroll))
    if (progressFill) progressFill.style.transform = `scaleX(${progress})`

    const firstCenter = stops.length ? getCenter(stops[0]) : 0
    const lastCenter = stops.length ? getCenter(stops[stops.length - 1]) : 0
    const focusX = firstCenter + progress * (lastCenter - firstCenter)

    let bestIdx = 0
    let bestDist = Infinity
    stops.forEach((el, i) => {
      const dist = Math.abs(getCenter(el) - focusX)
      if (dist < bestDist) {
        bestDist = dist
        bestIdx = i
      }
    })

    activeIdx = bestIdx
    const activeEl = stops[bestIdx]
    const activeId = activeEl?.dataset.stopId
    const activeGroupId = activeEl?.dataset.groupId

    stops.forEach((el, i) => el.classList.toggle('is-focused', i === bestIdx))
    dotTicks.forEach((d) => d.classList.toggle('is-near', d.dataset.jumpStop === activeId))
    rulerGroups.forEach((g) => g.classList.toggle('is-active-group', g.dataset.rulerGroup === activeGroupId))
    groups.forEach((g) => g.classList.toggle('is-active-canopy', g.dataset.groupSection === activeGroupId))

    const item = FLAT_ITEMS[bestIdx]
    if (item && readout) {
      readout.textContent = `${item.group.name} · ${item.title} · ${item.yearRange}`
    }
  }

  track.addEventListener('scroll', updateActive, { passive: true })
  window.addEventListener('resize', updateActive, { passive: true })
  requestAnimationFrame(updateActive)

  function jumpToIndex(idx) {
    const clamped = Math.max(0, Math.min(stops.length - 1, idx))
    const el = stops[clamped]
    if (!el) return
    usingSmoothWheel = false
    if (animFrame) {
      cancelAnimationFrame(animFrame)
      animFrame = null
    }
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth)
    let dest
    if (clamped === stops.length - 1) dest = maxScroll
    else if (clamped === 0) dest = Math.min(maxScroll, Math.max(0, getLeft(el) - 96))
    else dest = Math.max(0, Math.min(maxScroll, getCenter(el) - track.clientWidth * 0.48))
    track.scrollTo({ left: dest, behavior: 'smooth' })
  }

  root.querySelectorAll('[data-jump-stop]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = FLAT_ITEMS.findIndex((item) => item.id === btn.dataset.jumpStop)
      if (idx >= 0) jumpToIndex(idx)
    })
  })

  root.querySelector('[data-scroll-first]')?.addEventListener('click', () => jumpToIndex(0))
  root.querySelector('[data-scroll-top]')?.addEventListener('click', () => {
    usingSmoothWheel = false
    track.scrollTo({ left: 0, behavior: 'smooth' })
  })

  function closeModal() {
    openItemId = null
    aboutOpen = false
    modal.hidden = true
    modal.innerHTML = ''
  }

  function openStopModal(id) {
    const idx = FLAT_ITEMS.findIndex((s) => s.id === id)
    if (idx < 0) return
    const item = FLAT_ITEMS[idx]
    const prev = FLAT_ITEMS[idx - 1]
    const next = FLAT_ITEMS[idx + 1]

    openItemId = id
    aboutOpen = false
    modal.hidden = false

    modal.innerHTML = `
      <div class="da-sheet" role="dialog" aria-modal="true" aria-label="${item.title}">
        <button type="button" class="da-close" data-close-modal aria-label="Close">✕</button>
        <div class="da-sheet-meta">
          <span>DWG-${String(idx + 1).padStart(2, '0')}</span>
          <span>·</span>
          <span>${item.group.name}</span>
          <span>·</span>
          <span>${item.yearRange}</span>
          <span>·</span>
          <span>${item.group.role}</span>
          <span>·</span>
          <span>${item.group.city}</span>
        </div>
        <h2 class="da-sheet-title">${item.title}</h2>
        <p class="da-sheet-headline">${item.headline}</p>

        <div id="da-sheet-exhibit"></div>

        <div class="da-sheet-cols">
          <div class="da-sheet-card">
            <h3>Hard Constraint</h3>
            <p>${item.constraint}</p>
          </div>
          <div class="da-sheet-card">
            <h3>Architecture &amp; Solution</h3>
            <p>${item.solution}</p>
          </div>
        </div>

        <div class="da-sheet-foot">
          <div class="da-sheet-metrics">
            ${item.metrics.map((m) => `<div><small>${m.label}</small><strong>${m.value}</strong></div>`).join('')}
          </div>
          <div class="da-sheet-links">
            ${item.articleHref ? `<a href="${item.articleHref}" class="da-btn-primary">Read 2026 Essay →</a>` : ''}
            <a href="/embed.html" target="_blank" rel="noopener noreferrer" class="da-btn-secondary">Ask Digital Mind ↗</a>
          </div>
        </div>

        <div class="da-sheet-pager">
          <button type="button" class="da-pager-btn" data-step-id="${prev?.id || ''}" ${prev ? '' : 'disabled'}>
            ← ${prev ? prev.title : 'Newest'}
          </button>
          <button type="button" class="da-pager-btn" data-step-id="${next?.id || ''}" ${next ? '' : 'disabled'}>
            ${next ? next.title : 'Origin (2007)'} →
          </button>
        </div>
      </div>`

    mountInspectionExhibit(modal.querySelector('#da-sheet-exhibit'), item)
    modal.querySelector('[data-close-modal]').addEventListener('click', closeModal)
    modal.querySelectorAll('[data-step-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!btn.dataset.stepId) return
        const nextIdx = FLAT_ITEMS.findIndex((s) => s.id === btn.dataset.stepId)
        if (nextIdx >= 0) {
          jumpToIndex(nextIdx)
          openStopModal(btn.dataset.stepId)
        }
      })
    })
  }

  function openAboutModal() {
    aboutOpen = true
    openItemId = null
    modal.hidden = false
    modal.innerHTML = `
      <div class="da-sheet da-sheet--about" role="dialog" aria-modal="true" aria-label="About ${PROFILE.name}">
        <button type="button" class="da-close" data-close-modal aria-label="Close">✕</button>
        <div class="da-sheet-meta">DIGITAL ARCHITECT · ${PROFILE.location} · ${PROFILE.coords}</div>
        <h2 class="da-sheet-title">${PROFILE.name}</h2>
        <p class="da-sheet-headline">${PROFILE.tagline}</p>
        <div class="da-about-stack">
          ${PROFILE.aboutCopy.map((p) => `<p>${p}</p>`).join('')}
        </div>
        <div class="da-sheet-links">
          <a href="mailto:${PROFILE.email}" class="da-btn-primary">${PROFILE.email}</a>
          ${PROFILE.links
            .map(
              (l) =>
                `<a href="${l.href}" ${l.external ? 'target="_blank" rel="noopener noreferrer"' : ''} class="da-btn-secondary">${l.label}</a>`
            )
            .join('')}
        </div>
      </div>`
    modal.querySelector('[data-close-modal]').addEventListener('click', closeModal)
  }

  root.querySelectorAll('[data-open-stop]').forEach((btn) => {
    btn.addEventListener('click', () => openStopModal(btn.dataset.openStop))
  })
  root.querySelector('[data-open-about]')?.addEventListener('click', openAboutModal)
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal()
  })

  window.addEventListener('keydown', (e) => {
    const tag = e.target?.tagName
    if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable) return

    if (e.key === 'Escape' && (openItemId || aboutOpen)) {
      closeModal()
      return
    }
    if (e.key.toLowerCase() === 'd' && !e.metaKey && !e.ctrlKey && !e.altKey) {
      applyTheme(theme === 'dark' ? 'light' : 'dark')
      return
    }
    if (aboutOpen) return

    if (openItemId) {
      const idx = FLAT_ITEMS.findIndex((s) => s.id === openItemId)
      if (e.key === 'ArrowLeft' && idx > 0) {
        e.preventDefault()
        jumpToIndex(idx - 1)
        openStopModal(FLAT_ITEMS[idx - 1].id)
      } else if (e.key === 'ArrowRight' && idx < FLAT_ITEMS.length - 1) {
        e.preventDefault()
        jumpToIndex(idx + 1)
        openStopModal(FLAT_ITEMS[idx + 1].id)
      }
      return
    }

    if (e.key === 'ArrowRight') {
      e.preventDefault()
      jumpToIndex(activeIdx + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      jumpToIndex(activeIdx - 1)
    } else if (e.key === 'Enter' && document.activeElement === track) {
      const current = FLAT_ITEMS[activeIdx]
      if (current) openStopModal(current.id)
    }
  })
}
