/**
 * Reusable Dynamic Article Engine for netspencer.com.
 *
 * Powers long-form essays with:
 * - Adaptive Reading Lenses (Full, Systems, Product, Leadership, Highlights)
 * - Per-section inline expand/collapse when filtered
 * - "Compounded from" cross-reference chips with jump + return toast
 * - Live movement/chapter rail & reading progress bar
 * - Pluggable interactive exhibit mounting
 */

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function renderBlock(block) {
  if (block.type === 'p') {
    return `<p>${block.html ?? escapeHtml(block.text)}</p>`
  }
  if (block.type === 'h3') {
    return `<h3>${escapeHtml(block.text)}</h3>`
  }
  if (block.type === 'quote') {
    return `<blockquote class="essay-quote"><p>${escapeHtml(block.text)}</p></blockquote>`
  }
  if (block.type === 'table') {
    const headers = block.headers
      .map((h, i) => `<th class="${i > 0 && block.alignRight ? 'is-num' : ''}">${escapeHtml(h)}</th>`)
      .join('')
    const rows = block.rows
      .map(
        (row) =>
          `<tr>${row
            .map((cell, i) => `<td class="${i > 0 && block.alignRight ? 'is-num' : ''}">${escapeHtml(cell)}</td>`)
            .join('')}</tr>`
      )
      .join('')
    return `
      <div class="essay-table-wrap">
        <table class="essay-table">
          <thead><tr>${headers}</tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `
  }
  return ''
}

export function mountDynamicArticle(article, exhibits = {}) {
  const root = document.getElementById('article-root')
  if (!root) return

  const sectionById = new Map(article.sections.map((s) => [s.id, s]))
  const validLenses = new Set(article.lenses.map((l) => l.id))
  const params = new URLSearchParams(window.location.search)
  const initialLens = validLenses.has(params.get('lens')) ? params.get('lens') : 'full'

  const state = {
    lens: initialLens,
    expandedIds: new Set(),
    returnTargetId: null,
  }

  function estimateWords(sections, lens) {
    let words = 0
    const countBlocks = (blocks = []) =>
      blocks.reduce((sum, b) => {
        if (b.text) return sum + b.text.split(/\s+/).length
        if (b.rows) return sum + b.rows.flat().join(' ').split(/\s+/).length
        return sum
      }, 0)

    words += countBlocks(article.prologue)
    for (const s of sections) {
      if (lens === 'full') {
        words += countBlocks(s.blocks)
      } else if (lens === 'highlights') {
        words += (s.summary || '').split(/\s+/).length + 25
      } else if (s.lenses.includes(lens) || state.expandedIds.has(s.id)) {
        words += countBlocks(s.blocks)
      }
    }
    return Math.max(2, Math.round(words / 225))
  }

  const prologueHtml = article.prologue.map(renderBlock).join('')

  const movementsNavHtml = article.movements
    .map(
      (m, idx) => `
      <li>
        <a href="#${m.sectionId}" class="movement-link" data-jump-section="${m.sectionId}">
          <span class="movement-num">${String(idx + 1).padStart(2, '0')}</span>
          <span class="movement-copy">
            <span class="movement-title">${escapeHtml(m.title)}</span>
            <span class="movement-desc">${escapeHtml(m.desc)}</span>
          </span>
        </a>
      </li>
    `
    )
    .join('')

  const railHtml = article.movements
    .map(
      (m, idx) => `
      <a href="#${m.sectionId}" class="rail-item" data-rail-movement="${m.id}" data-jump-section="${m.sectionId}">
        <span class="rail-dot" aria-hidden="true"></span>
        <span class="rail-text">
          <span class="rail-date">${escapeHtml(m.period)}</span>
          <span class="rail-name">${escapeHtml(m.shortTitle)}</span>
        </span>
      </a>
    `
    )
    .join('')

  const sectionsHtml = article.sections
    .map((sec) => {
      const compoundedHtml =
        sec.compoundedFrom && sec.compoundedFrom.length > 0
          ? `
            <div class="compounded-strip" aria-label="Built on earlier work">
              <span class="compounded-label">Compounded from</span>
              ${sec.compoundedFrom
                .map((srcId) => {
                  const src = sectionById.get(srcId)
                  if (!src) return ''
                  return `<button type="button" class="compounded-chip" data-callback-from="${sec.id}" data-callback-to="${src.id}">
                    <span aria-hidden="true">&#8627;</span> ${escapeHtml(src.shortLabel || src.title)}
                  </button>`
                })
                .join('')}
            </div>
          `
          : ''

      const pullQuoteBlock = sec.blocks.find((b) => b.type === 'quote')

      const exhibitHtml = sec.exhibit
        ? `
          <aside class="exhibit-shell" data-exhibit-id="${sec.exhibit.id}" aria-label="${escapeHtml(sec.exhibit.title)}">
            <div class="exhibit-head">
              <span class="exhibit-kicker">${escapeHtml(sec.exhibit.kicker)}</span>
              <h4 class="exhibit-title">${escapeHtml(sec.exhibit.title)}</h4>
            </div>
            <div class="exhibit-body" id="exhibit-${sec.exhibit.id}"></div>
          </aside>
        `
        : ''

      return `
        <section
          id="${sec.id}"
          class="essay-section"
          data-section-id="${sec.id}"
          data-movement="${sec.movement}"
          data-lenses="${sec.lenses.join(',')}"
        >
          <div class="section-meta-row">
            <span class="section-date">${escapeHtml(sec.dateLabel)}</span>
            <button type="button" class="section-toggle-btn" data-toggle-section="${sec.id}" hidden>
              Read full section
            </button>
          </div>

          <h2 class="section-heading">${escapeHtml(sec.title)}</h2>
          ${compoundedHtml}

          <div class="section-summary-card" hidden>
            <p class="section-summary-text">${escapeHtml(sec.summary)}</p>
            ${
              pullQuoteBlock
                ? `<blockquote class="section-summary-quote">&ldquo;${escapeHtml(pullQuoteBlock.text)}&rdquo;</blockquote>`
                : ''
            }
            <button type="button" class="section-expand-inline" data-toggle-section="${sec.id}">
              Expand full section &darr;
            </button>
          </div>

          <div class="section-full-prose">
            ${sec.blocks.map(renderBlock).join('')}
          </div>

          ${exhibitHtml}
        </section>
      `
    })
    .join('')

  root.innerHTML = `
    <div class="reading-progress" aria-hidden="true">
      <div class="reading-progress-bar" id="reading-progress-bar"></div>
    </div>

    <header class="article-topbar">
      <div class="article-topbar-inner">
        <a href="/" class="topbar-home">
          <span aria-hidden="true">&larr;</span>
          <span>netspencer</span>
        </a>
        <span class="topbar-now" id="topbar-now">${escapeHtml(article.title)}</span>
        <div class="topbar-actions">
          <button type="button" class="topbar-btn" id="btn-toc-toggle" aria-expanded="false" aria-controls="mobile-toc">
            Contents
          </button>
          <a href="/world/" class="topbar-world-link">World</a>
        </div>
      </div>
    </header>

    <div class="mobile-toc" id="mobile-toc" hidden>
      <div class="mobile-toc-panel">
        <div class="mobile-toc-head">
          <span class="mono-tag">How the work traveled</span>
          <button type="button" class="mobile-toc-close" id="btn-toc-close" aria-label="Close contents">&times;</button>
        </div>
        <div class="mobile-toc-lenses" id="mobile-lens-bar"></div>
        <nav class="mobile-toc-list" aria-label="Article chapters">
          ${railHtml}
        </nav>
      </div>
    </div>

    <div class="article-layout">
      <aside class="article-rail" aria-label="Reading timeline">
        <div class="rail-sticky">
          <div class="rail-head">
            <span class="rail-kicker">2026 Arc</span>
            <span class="rail-pct" id="rail-pct">0%</span>
          </div>
          <nav class="rail-list">
            ${railHtml}
          </nav>
          <div class="rail-lens-box">
            <span class="rail-kicker">Lens</span>
            <div class="rail-lens-pills" id="rail-lens-pills"></div>
          </div>
        </div>
      </aside>

      <article class="article-column">
        <header class="article-hero">
          <p class="article-kicker">${escapeHtml(article.subtitle)}</p>
          <h1 class="article-title">${escapeHtml(article.title)}</h1>
          <div class="article-byline">
            <span>${escapeHtml(article.author)}</span>
            <span aria-hidden="true">&middot;</span>
            <span>${escapeHtml(article.date)}</span>
            <span aria-hidden="true">&middot;</span>
            <span id="read-time-label">${article.readMinutes} min read</span>
          </div>

          <div class="article-prologue">
            ${prologueHtml}
          </div>

          <div class="lens-console" role="region" aria-label="Dynamic reading controls">
            <div class="lens-console-top">
              <div>
                <p class="lens-console-label">Dynamic reading lens</p>
                <p class="lens-console-desc" id="lens-description"></p>
              </div>
              <span class="lens-console-stat" id="lens-stat"></span>
            </div>
            <div class="lens-tabs" id="hero-lens-tabs" role="tablist" aria-label="Reading lens"></div>
          </div>

          <div class="how-traveled">
            <h2 class="how-traveled-heading">How the work traveled</h2>
            <p class="how-traveled-note">${escapeHtml(article.traveledNote)}</p>
            <ol class="movements-list">
              ${movementsNavHtml}
            </ol>
          </div>
        </header>

        <div class="article-body">
          ${sectionsHtml}
        </div>

        <footer class="article-footer">
          <div class="article-colophon">
            <p class="colophon-label">End of essay</p>
            <p class="colophon-text">
              Written in Mill Valley, December 2026.
            </p>
            <div class="colophon-actions">
              <a href="/" class="btn-secondary">&larr; Back to netspencer.com</a>
              <a href="/world/" class="btn-primary">Step into my California world &rarr;</a>
            </div>
          </div>
        </footer>
      </article>
    </div>

    <div class="return-toast" id="return-toast" hidden>
      <span id="return-toast-text">Jumped to earlier section</span>
      <button type="button" id="return-toast-btn">Return &crarr;</button>
      <button type="button" class="return-toast-dismiss" id="return-toast-close" aria-label="Dismiss">&times;</button>
    </div>
  `

  // Mount interactive exhibits
  for (const sec of article.sections) {
    if (!sec.exhibit) continue
    const mountEl = document.getElementById(`exhibit-${sec.exhibit.id}`)
    const fn = exhibits[sec.exhibit.id]
    if (mountEl && typeof fn === 'function') {
      fn(mountEl, {
        jumpToSection: (targetId) => jumpTo(targetId, sec.id),
      })
    }
  }

  // Render lens selectors (hero, rail, mobile)
  const heroLensTabs = document.getElementById('hero-lens-tabs')
  const railLensPills = document.getElementById('rail-lens-pills')
  const mobileLensBar = document.getElementById('mobile-lens-bar')

  function renderLensControls() {
    const activeLensObj = article.lenses.find((l) => l.id === state.lens) || article.lenses[0]
    document.getElementById('lens-description').textContent = activeLensObj.description

    const matchingCount =
      state.lens === 'full'
        ? article.sections.length
        : state.lens === 'highlights'
          ? article.sections.length
          : article.sections.filter((s) => s.lenses.includes(state.lens)).length

    const mins = estimateWords(article.sections, state.lens)
    document.getElementById('read-time-label').textContent = `${mins} min read`
    document.getElementById('lens-stat').textContent =
      state.lens === 'full'
        ? `${article.sections.length} sections · ~${mins} min`
        : state.lens === 'highlights'
          ? `All ${article.sections.length} summarized · ~${mins} min`
          : `${matchingCount} of ${article.sections.length} focused · ~${mins} min`

    const tabsHtml = article.lenses
      .map(
        (l) => `
        <button
          type="button"
          role="tab"
          aria-selected="${l.id === state.lens}"
          class="lens-tab ${l.id === state.lens ? 'is-active' : ''}"
          data-set-lens="${l.id}"
        >
          ${escapeHtml(l.label)}
        </button>
      `
      )
      .join('')

    heroLensTabs.innerHTML = tabsHtml
    railLensPills.innerHTML = article.lenses
      .map(
        (l) => `
        <button
          type="button"
          class="rail-lens-btn ${l.id === state.lens ? 'is-active' : ''}"
          data-set-lens="${l.id}"
        >
          ${escapeHtml(l.shortLabel || l.label)}
        </button>
      `
      )
      .join('')
    mobileLensBar.innerHTML = tabsHtml
  }

  function applyLens() {
    renderLensControls()

    root.querySelectorAll('.essay-section').forEach((el) => {
      const id = el.dataset.sectionId
      const lenses = (el.dataset.lenses || '').split(',').filter(Boolean)
      const isExpanded = state.expandedIds.has(id)

      const summaryCard = el.querySelector('.section-summary-card')
      const fullProse = el.querySelector('.section-full-prose')
      const toggleBtn = el.querySelector('.section-toggle-btn')

      const shouldCollapse =
        !isExpanded &&
        (state.lens === 'highlights' || (state.lens !== 'full' && !lenses.includes(state.lens)))

      el.classList.toggle('is-collapsed', shouldCollapse)
      el.classList.toggle(
        'is-focused',
        state.lens !== 'full' && state.lens !== 'highlights' && lenses.includes(state.lens)
      )

      summaryCard.hidden = !shouldCollapse
      fullProse.hidden = shouldCollapse

      if (state.lens === 'full') {
        toggleBtn.hidden = true
      } else if (shouldCollapse) {
        toggleBtn.hidden = false
        toggleBtn.textContent = 'Read full section'
      } else if (isExpanded) {
        toggleBtn.hidden = false
        toggleBtn.textContent = 'Collapse section'
      } else {
        toggleBtn.hidden = true
      }
    })

    // Sync URL quietly
    const nextUrl = new URL(window.location.href)
    if (state.lens === 'full') nextUrl.searchParams.delete('lens')
    else nextUrl.searchParams.set('lens', state.lens)
    window.history.replaceState(null, '', nextUrl)
  }

  function setLens(nextLens) {
    if (!validLenses.has(nextLens)) return
    state.lens = nextLens
    state.expandedIds.clear()
    applyLens()
  }

  const returnToast = document.getElementById('return-toast')
  const returnToastText = document.getElementById('return-toast-text')

  function jumpTo(targetId, fromId = null) {
    const targetEl = document.getElementById(targetId)
    if (!targetEl) return

    // Auto-expand collapsed target section so the reader sees it immediately
    if (targetEl.classList.contains('is-collapsed')) {
      state.expandedIds.add(targetId)
      applyLens()
    }

    targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
    targetEl.classList.remove('is-flash')
    void targetEl.offsetWidth
    targetEl.classList.add('is-flash')

    if (fromId && fromId !== targetId) {
      const fromSec = sectionById.get(fromId)
      state.returnTargetId = fromId
      returnToastText.textContent = `From “${fromSec?.title || 'earlier'}”`
      returnToast.hidden = false
    }
  }

  // Event delegation for lens, section expand, callbacks, jumps
  root.addEventListener('click', (e) => {
    const lensBtn = e.target.closest('[data-set-lens]')
    if (lensBtn) {
      setLens(lensBtn.dataset.setLens)
      return
    }

    const toggleBtn = e.target.closest('[data-toggle-section]')
    if (toggleBtn) {
      const id = toggleBtn.dataset.toggleSection
      if (state.expandedIds.has(id)) state.expandedIds.delete(id)
      else state.expandedIds.add(id)
      applyLens()
      return
    }

    const cbBtn = e.target.closest('[data-callback-to]')
    if (cbBtn) {
      jumpTo(cbBtn.dataset.callbackTo, cbBtn.dataset.callbackFrom)
      return
    }

    const jumpLink = e.target.closest('[data-jump-section]')
    if (jumpLink) {
      e.preventDefault()
      closeMobileToc()
      jumpTo(jumpLink.dataset.jumpSection)
    }
  })

  // Return toast controls
  document.getElementById('return-toast-btn').addEventListener('click', () => {
    if (state.returnTargetId) {
      const id = state.returnTargetId
      state.returnTargetId = null
      returnToast.hidden = true
      jumpTo(id)
    }
  })
  document.getElementById('return-toast-close').addEventListener('click', () => {
    state.returnTargetId = null
    returnToast.hidden = true
  })

  // Mobile TOC
  const mobileToc = document.getElementById('mobile-toc')
  const tocToggle = document.getElementById('btn-toc-toggle')
  const tocClose = document.getElementById('btn-toc-close')

  function closeMobileToc() {
    mobileToc.hidden = true
    tocToggle.setAttribute('aria-expanded', 'false')
  }

  tocToggle.addEventListener('click', () => {
    const open = mobileToc.hidden
    mobileToc.hidden = !open
    tocToggle.setAttribute('aria-expanded', String(open))
  })
  tocClose.addEventListener('click', closeMobileToc)
  mobileToc.addEventListener('click', (e) => {
    if (e.target === mobileToc) closeMobileToc()
  })
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileToc.hidden) closeMobileToc()
  })

  // Reading progress & active section tracker
  const progressBar = document.getElementById('reading-progress-bar')
  const railPct = document.getElementById('rail-pct')
  const topbarNow = document.getElementById('topbar-now')

  function updateProgress() {
    const doc = document.documentElement
    const max = Math.max(1, doc.scrollHeight - window.innerHeight)
    const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100))
    progressBar.style.width = `${pct.toFixed(1)}%`
    if (railPct) railPct.textContent = `${Math.round(pct)}%`
  }

  window.addEventListener('scroll', updateProgress, { passive: true })
  window.addEventListener('resize', updateProgress, { passive: true })

  const sectionEls = [...root.querySelectorAll('.essay-section')]
  const movementById = new Map(article.movements.map((m) => [m.id, m]))

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((en) => en.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (!visible.length) return
      const activeEl = visible[0].target
      const movementId = activeEl.dataset.movement
      const sec = sectionById.get(activeEl.dataset.sectionId)
      const mov = movementById.get(movementId)

      if (sec) {
        topbarNow.textContent = `${sec.title}`
      }
      root.querySelectorAll('[data-rail-movement]').forEach((item) => {
        item.classList.toggle('is-active', item.dataset.railMovement === movementId)
      })
      if (mov) {
        topbarNow.title = `${mov.period} — ${mov.title}`
      }
    },
    { rootMargin: '-18% 0px -68% 0px', threshold: 0 }
  )

  sectionEls.forEach((el) => observer.observe(el))

  applyLens()
  updateProgress()

  // Handle initial hash jump if provided
  if (window.location.hash) {
    const hashId = window.location.hash.slice(1)
    if (sectionById.has(hashId)) {
      requestAnimationFrame(() => jumpTo(hashId))
    }
  }
}
