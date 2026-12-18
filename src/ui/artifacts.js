/**
 * Tactile physical artifact renderers.
 * Each artifact feels like a real object picked up in California rather than
 * a generic SaaS modal: lined field journals, 3D flippable postcards, carved
 * redwood trail signs, Polaroid prints, canyon radio, cassette tape, wine label.
 */

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function renderParagraphs(paragraphs = []) {
  return paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')
}

function renderCloseBtn(dark = false) {
  return `
    <button
      type="button"
      class="artifact-close ${dark ? 'artifact-close--dark' : ''}"
      data-close-artifact
      aria-label="Close artifact"
    >
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
        <path d="M5 5l10 10M15 5L5 15" />
      </svg>
    </button>
  `
}

export function renderArtifactHtml(artifact, region, { timeAtmo, soundEnabled }) {
  const kind = artifact.kind || 'journal'

  // 1. LINED FIELD JOURNAL / LOGBOOK
  if (kind === 'journal') {
    const notebook = artifact.id === 'mv-deck-notebook'
    const tips = [
      'Set the sun dial to Night and tap the sky to draw a constellation.',
      'Try the radio in the fog below Mount Tam. Each station has its own sound.',
      'There’s something at the end of the Manhattan Beach pier at dusk.',
      'I left a few books under the cypress in Big Sur.',
    ]
    const today = Math.floor(Date.now() / 86400000) % tips.length
    return `
      <article class="artifact-card artifact-journal" role="dialog" aria-modal="true" aria-label="${escapeHtml(artifact.title)}">
        <div class="journal-ribbon" aria-hidden="true"></div>
        ${renderCloseBtn()}
        <div class="journal-meta">
          <span class="stamp-tag">${escapeHtml(artifact.stamp || region.name)}</span>
          <span class="mono-meta">${escapeHtml(artifact.date || region.coords)}</span>
        </div>
        <h2 class="artifact-heading">${escapeHtml(artifact.heading || artifact.title)}</h2>
        ${artifact.subhead ? `<p class="artifact-subhead">${escapeHtml(artifact.subhead)}</p>` : ''}
        <div class="journal-body">
          ${renderParagraphs(artifact.paragraphs)}
        </div>
        ${notebook ? '<p class="notebook-tip">P.S. ' + tips[today] + '</p>' : ''}
        ${artifact.pullQuote ? `<blockquote class="journal-quote">&ldquo;${escapeHtml(artifact.pullQuote)}&rdquo;</blockquote>` : ''}
        <div class="journal-footer">
          ${
            notebook
              ? '<button class="tactile-link" data-studio>Visit the studio →</button><a class="tactile-link" href="mailto:spencer@netspencer.com">Say hello</a>'
              : artifact.url
              ? `<a class="tactile-link" href="${escapeHtml(artifact.url)}" target="_blank" rel="noopener noreferrer">Visit ${escapeHtml(artifact.heading)} &rarr;</a>`
              : `<span class="mono-meta">${escapeHtml(artifact.footnote || region.elevation)}</span>`
          }
        </div>
      </article>
    `
  }

  // 2. SIERRA CABIN LOGBOOK (Work history woven as a trail log)
  if (kind === 'logbook') {
    const rows = (artifact.entries || [])
      .map(
        (e) => `
          <li class="logbook-entry">
            <div class="logbook-entry-top">
              <a class="tactile-link logbook-name" href="${escapeHtml(e.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(e.name)}</a>
              <span class="mono-meta">${escapeHtml(e.role)}</span>
            </div>
            <p class="logbook-note">${escapeHtml(e.note)}</p>
          </li>
        `
      )
      .join('')
    return `
      <article class="artifact-card artifact-journal artifact-logbook" role="dialog" aria-modal="true" aria-label="${escapeHtml(artifact.title)}">
        ${renderCloseBtn()}
        <div class="journal-meta">
          <span class="stamp-tag">${escapeHtml(artifact.stamp)}</span>
          <span class="mono-meta">${escapeHtml(region.coords)}</span>
        </div>
        <h2 class="artifact-heading">${escapeHtml(artifact.heading)}</h2>
        <p class="artifact-subhead">${escapeHtml(artifact.subhead)}</p>
        <ol class="logbook-list">${rows}</ol>
      </article>
    `
  }

  // 3. STUDIO WINDOW — DELPHI PORTAL
  if (kind === 'studio') {
    return `
      <article class="artifact-card artifact-studio" role="dialog" aria-modal="true" aria-label="${escapeHtml(artifact.title)}">
        ${renderCloseBtn(true)}
        <div class="journal-meta">
          <span class="stamp-tag stamp-tag--amber">${escapeHtml(artifact.stamp)}</span>
          <span class="mono-meta text-amber-100/60">${escapeHtml(artifact.role)}</span>
        </div>
        <h2 class="artifact-heading text-amber-50">${escapeHtml(artifact.heading)}</h2>
        <div class="studio-body">
          ${renderParagraphs(artifact.paragraphs)}
        </div>
        <div class="studio-actions">
          <button type="button" class="studio-btn-primary" data-open-delphi>
            <span class="studio-dot" aria-hidden="true"></span>
            Step inside &amp; talk to my Delphi
          </button>
          <a class="studio-btn-ghost" href="${escapeHtml(artifact.url)}" target="_blank" rel="noopener noreferrer">
            delphi.ai &nearr;
          </a>
        </div>
        <div class="studio-embed-shell" data-delphi-shell hidden>
          <div class="studio-embed-bar">
            <span class="mono-meta text-amber-100/70">SPENCER&rsquo;S DIGITAL MIND · MILL VALLEY STUDIO</span>
            <button type="button" class="mono-meta text-amber-200/80 hover:text-amber-100 cursor-pointer" data-close-delphi>Minimize</button>
          </div>
          <iframe
            data-delphi-frame
            data-src="${escapeHtml(artifact.delphiEmbedUrl)}"
            title="Talk to Spencer Schoeben's Delphi digital mind"
            class="studio-iframe"
          ></iframe>
        </div>
      </article>
    `
  }

  // 4. CARVED REDWOOD TRAIL SIGN
  if (kind === 'trail-sign') {
    const stops = (artifact.stops || [])
      .map(
        (s) => `
          <li class="trail-stop ${s.current ? 'is-current' : ''}">
            <div class="trail-stop-row">
              <span class="trail-place">${escapeHtml(s.place)}</span>
              <span class="trail-miles">${escapeHtml(s.miles)}</span>
            </div>
            <p class="trail-note">${escapeHtml(s.note)}</p>
          </li>
        `
      )
      .join('')
    return `
      <article class="artifact-card artifact-trail-sign" role="dialog" aria-modal="true" aria-label="${escapeHtml(artifact.title)}">
        ${renderCloseBtn(true)}
        <div class="trail-nails" aria-hidden="true"><span></span><span></span></div>
        <div class="trail-header">
          <span class="mono-meta text-amber-200/70">${escapeHtml(artifact.stamp)}</span>
          <h2 class="trail-heading">${escapeHtml(artifact.heading)}</h2>
          <p class="trail-sub">${escapeHtml(artifact.subhead)}</p>
        </div>
        <ol class="trail-list">${stops}</ol>
      </article>
    `
  }

  // 5. 35MM POLAROID SNAPSHOT
  if (kind === 'polaroid') {
    return `
      <article class="artifact-card artifact-polaroid" role="dialog" aria-modal="true" aria-label="${escapeHtml(artifact.title)}">
        ${renderCloseBtn()}
        <div class="polaroid-photo" style="background-image: url('${escapeHtml(region.image)}'); background-position: ${escapeHtml(artifact.cropPos || '50% 50%')};">
          <span class="polaroid-stamp">${escapeHtml(artifact.stamp)}</span>
        </div>
        <div class="polaroid-caption-block">
          <p class="polaroid-caption">${escapeHtml(artifact.caption)}</p>
          <span class="mono-meta">${escapeHtml(artifact.date)}</span>
        </div>
        <div class="polaroid-story">
          ${renderParagraphs(artifact.paragraphs)}
        </div>
      </article>
    `
  }

  // 6. 3D FLIPPABLE VINTAGE CALIFORNIA POSTCARD
  if (kind === 'postcard') {
    return `
      <div class="postcard-scene" role="dialog" aria-modal="true" aria-label="${escapeHtml(artifact.title)}">
        <div class="postcard-card is-flipped" data-postcard>
          <div class="postcard-face postcard-front">
            ${renderCloseBtn(true)}
            <div class="postcard-art" style="background-image: url('${escapeHtml(region.image)}'); background-position: ${escapeHtml(artifact.cropPos || '50% 50%')};">
              <div class="postcard-front-overlay">
                <span class="mono-meta text-amber-100/90">${escapeHtml(artifact.frontSubtitle)}</span>
                <h2 class="postcard-front-title">${escapeHtml(artifact.frontTitle)}</h2>
              </div>
            </div>
            <div class="postcard-bar">
              <span class="mono-meta">${escapeHtml(artifact.stamp)}</span>
              <button type="button" class="postcard-flip-btn" data-flip-postcard>Flip to read back &rarr;</button>
            </div>
          </div>

          <div class="postcard-face postcard-back">
            ${renderCloseBtn()}
            <div class="postcard-back-grid">
              <div class="postcard-message">
                <p class="postcard-to">${escapeHtml(artifact.toLine)}</p>
                ${renderParagraphs(artifact.paragraphs)}
                <p class="postcard-signoff">${escapeHtml(artifact.signoff)}</p>
              </div>
              <div class="postcard-address-col">
                <div class="postcard-postage">
                  <span>CA</span>
                  <small>USA</small>
                </div>
                <div class="postcard-cancel">${escapeHtml(artifact.postmark)}</div>
                <div class="postcard-lines" aria-hidden="true">
                  <span></span><span></span><span></span>
                </div>
                <button type="button" class="postcard-flip-btn postcard-flip-btn--light" data-flip-postcard>&larr; See front picture</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  }

  // 7. CANYON ANALOG RADIO & ELSEWHERE LINKS
  if (kind === 'radio') {
    const channels = (artifact.channels || [])
      .map(
        (c, i) => `
          <button type="button" class="radio-station ${i === 1 ? 'is-active' : ''}" data-radio-freq="${c.tone}" data-radio-idx="${i}">
            <span class="radio-freq">${escapeHtml(c.freq)}</span>
            <span class="radio-name">${escapeHtml(c.name)}</span>
          </button>
        `
      )
      .join('')
    const links = (artifact.links || [])
      .map(
        (l) => `
          <a class="radio-link" href="${escapeHtml(l.href)}" ${l.href.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>
            <span class="radio-link-label">${escapeHtml(l.label)}</span>
            <span class="mono-meta">${escapeHtml(l.handle)} &nearr;</span>
          </a>
        `
      )
      .join('')
    return `
      <article class="artifact-card artifact-radio" role="dialog" aria-modal="true" aria-label="${escapeHtml(artifact.title)}">
        ${renderCloseBtn(true)}
        <div class="radio-grille" aria-hidden="true"></div>
        <div class="journal-meta">
          <span class="stamp-tag stamp-tag--amber">${escapeHtml(artifact.stamp)}</span>
          <span class="mono-meta text-amber-100/60">${soundEnabled ? 'SIGNAL LIVE' : 'CLICK DIAL TO TUNE'}</span>
        </div>
        <h2 class="artifact-heading text-amber-50">${escapeHtml(artifact.heading)}</h2>
        <p class="text-sm text-amber-100/70 mb-4">${escapeHtml(artifact.subhead)}</p>
        <div class="radio-dial-box">
          <div class="radio-stations">${channels}</div>
          <p class="radio-readout" data-radio-readout>${escapeHtml(artifact.channels[1]?.vibe || '')}</p>
        </div>
        <div class="radio-links">${links}</div>
      </article>
    `
  }

  // 8. LETTERPRESS WINE LABEL (Sonoma & Napa)
  if (kind === 'wine-label') {
    return `
      <article class="artifact-card artifact-wine" role="dialog" aria-modal="true" aria-label="${escapeHtml(artifact.title)}">
        ${renderCloseBtn()}
        <div class="wine-border">
          <p class="mono-meta tracking-[0.22em] text-center">${escapeHtml(artifact.vintage)}</p>
          <div class="wine-ornament" aria-hidden="true">&#10045;</div>
          <h2 class="wine-heading">${escapeHtml(artifact.heading)}</h2>
          <p class="wine-varietal">${escapeHtml(artifact.varietal)}</p>
          <div class="wine-divider" aria-hidden="true"></div>
          <div class="wine-body">${renderParagraphs(artifact.paragraphs)}</div>
          <p class="wine-notes">${escapeHtml(artifact.notes)}</p>
        </div>
      </article>
    `
  }

  // 9. SUN-FADED CALIFORNIA CASSETTE TAPE
  if (kind === 'cassette') {
    const tracks = (artifact.tracks || [])
      .map(
        (t) => `
          <li class="cassette-track">
            <span class="mono-meta">${escapeHtml(t.num)}</span>
            <span class="cassette-track-title">${escapeHtml(t.title)}</span>
            <span class="cassette-track-mood">${escapeHtml(t.mood)}</span>
          </li>
        `
      )
      .join('')
    return `
      <article class="artifact-card artifact-cassette" role="dialog" aria-modal="true" aria-label="${escapeHtml(artifact.title)}">
        ${renderCloseBtn()}
        <div class="cassette-shell" data-cassette-shell>
          <div class="cassette-label">
            <div class="flex items-center justify-between">
              <span class="mono-meta text-[10px]">${escapeHtml(artifact.stamp)}</span>
              <span class="mono-meta text-[10px]">CR-O2 · HIGH BIAS</span>
            </div>
            <h2 class="cassette-title">${escapeHtml(artifact.tapeTitle)}</h2>
            <p class="cassette-sub">${escapeHtml(artifact.tapeSub)}</p>
            <div class="cassette-window">
              <div class="cassette-reel" aria-hidden="true"></div>
              <div class="cassette-tape-strip" aria-hidden="true"></div>
              <div class="cassette-reel" aria-hidden="true"></div>
            </div>
          </div>
          <button type="button" class="cassette-play-btn" data-toggle-tape>
            <span data-tape-label>&#9654; Play Golden Hour Chords</span>
          </button>
        </div>
        <ol class="cassette-tracklist">${tracks}</ol>
        <p class="mono-meta text-[11px] opacity-70 mt-3">${escapeHtml(artifact.footnote)}</p>
      </article>
    `
  }

  // 10. VINTAGE SIERRA PASS
  if (kind === 'pass') {
    return `
      <article class="artifact-card artifact-pass" role="dialog" aria-modal="true" aria-label="${escapeHtml(artifact.title)}">
        ${renderCloseBtn()}
        <div class="pass-hole" aria-hidden="true"></div>
        <div class="pass-header">
          <span class="mono-meta text-amber-50/85">${escapeHtml(artifact.passNumber)}</span>
          <h2 class="pass-title">${escapeHtml(artifact.passTitle)}</h2>
          <span class="mono-meta text-amber-100/80">${escapeHtml(artifact.stamp)}</span>
        </div>
        <div class="pass-body">
          ${renderParagraphs(artifact.paragraphs)}
        </div>
      </article>
    `
  }

  // 11. DOG-EARED READING LIST (Big Sur)
  if (kind === 'reading-list') {
    const items = (artifact.items || [])
      .map(
        (it) => `
          <li class="reading-item">
            <div class="reading-title">${escapeHtml(it.title)} <span class="reading-author">&mdash; ${escapeHtml(it.author)}</span></div>
            <p class="reading-note">${escapeHtml(it.note)}</p>
          </li>
        `
      )
      .join('')
    return `
      <article class="artifact-card artifact-journal" role="dialog" aria-modal="true" aria-label="${escapeHtml(artifact.title)}">
        ${renderCloseBtn()}
        <div class="journal-meta">
          <span class="stamp-tag">${escapeHtml(artifact.stamp)}</span>
          <span class="mono-meta">${escapeHtml(region.name)}</span>
        </div>
        <h2 class="artifact-heading">${escapeHtml(artifact.heading)}</h2>
        <p class="artifact-subhead">${escapeHtml(artifact.subhead)}</p>
        <ul class="reading-list">${items}</ul>
        ${artifact.footnote ? `<p class="mono-meta text-[11px] opacity-65 mt-4">${escapeHtml(artifact.footnote)}</p>` : ''}
      </article>
    `
  }

  // 12. WAXED SURF TAG (Manhattan Beach)
  if (kind === 'surf-tag') {
    return `
      <article class="artifact-card artifact-surf" role="dialog" aria-modal="true" aria-label="${escapeHtml(artifact.title)}">
        ${renderCloseBtn()}
        <div class="surf-stripe" aria-hidden="true"></div>
        <div class="journal-meta">
          <span class="stamp-tag">${escapeHtml(artifact.stamp)}</span>
          <span class="mono-meta">${escapeHtml(region.elevation)}</span>
        </div>
        <h2 class="artifact-heading">${escapeHtml(artifact.heading)}</h2>
        <p class="artifact-subhead">${escapeHtml(artifact.subhead)}</p>
        <div class="journal-body">${renderParagraphs(artifact.paragraphs)}</div>
      </article>
    `
  }

  // 13. SUNSET / NIGHT HORIZON SECRET (Manhattan Beach Green Flash)
  if (kind === 'secret') {
    const unlocked = Boolean(timeAtmo?.isDuskOrNight)
    return `
      <article class="artifact-card artifact-secret ${unlocked ? 'is-unlocked' : ''}" role="dialog" aria-modal="true" aria-label="${escapeHtml(artifact.title)}">
        ${renderCloseBtn(true)}
        <div class="journal-meta">
          <span class="stamp-tag stamp-tag--amber">${unlocked ? 'GREEN FLASH · CAUGHT' : artifact.stamp}</span>
          <span class="mono-meta text-emerald-200/75">${escapeHtml(timeAtmo?.label || '')}</span>
        </div>
        <h2 class="artifact-heading text-amber-50">${escapeHtml(artifact.heading)}</h2>
        <p class="text-sm text-amber-100/70 mb-4">${escapeHtml(artifact.subhead)}</p>
        <div class="studio-body">
          <p>${escapeHtml(unlocked ? artifact.duskReveal : artifact.dayHint)}</p>
        </div>
        ${
          !unlocked
            ? `<button type="button" class="studio-btn-primary mt-5" data-jump-sunset>Shift sky to Golden Hour &rarr;</button>`
            : `<p class="mono-meta text-emerald-300/80 mt-5">&#10022; Secret discovered on the Manhattan Beach Pier</p>`
        }
      </article>
    `
  }

  return ''
}

/**
 * Bind interactive behaviors inside the currently open artifact modal.
 */
export function wireArtifactInteractions(container, artifact, { sound, onJumpSunset, onSoundStateChange }) {
  // Postcard 3D flip
  container.querySelectorAll('[data-flip-postcard]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = container.querySelector('[data-postcard]')
      if (card) {
        card.classList.toggle('is-flipped')
        sound.playChime(4)
      }
    })
  })

  // Studio Delphi embed portal
  const openDelphi = container.querySelector('[data-open-delphi]')
  const closeDelphi = container.querySelector('[data-close-delphi]')
  const shell = container.querySelector('[data-delphi-shell]')
  const iframe = container.querySelector('[data-delphi-frame]')
  if (openDelphi && shell && iframe) {
    openDelphi.addEventListener('click', () => {
      if (!iframe.src) iframe.src = iframe.dataset.src
      shell.hidden = false
      openDelphi.hidden = true
      sound.playChime(3)
    })
  }
  if (closeDelphi && shell && openDelphi) {
    closeDelphi.addEventListener('click', () => {
      shell.hidden = true
      openDelphi.hidden = false
    })
  }

  // Canyon Radio tuner
  const radioBtns = container.querySelectorAll('[data-radio-freq]')
  const readout = container.querySelector('[data-radio-readout]')
  radioBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      radioBtns.forEach((b) => b.classList.remove('is-active'))
      btn.classList.add('is-active')
      const idx = Number(btn.dataset.radioIdx)
      const freq = Number(btn.dataset.radioFreq)
      if (readout && artifact.channels?.[idx]) {
        readout.textContent = artifact.channels[idx].vibe
      }
      sound.playTone(freq, 2.2)
      onSoundStateChange?.()
    })
  })

  // Sonoma Cassette play/pause
  const tapeBtn = container.querySelector('[data-toggle-tape]')
  const tapeLabel = container.querySelector('[data-tape-label]')
  const tapeShell = container.querySelector('[data-cassette-shell]')
  if (tapeBtn && tapeLabel && tapeShell) {
    const syncTapeUi = (playing) => {
      tapeShell.classList.toggle('is-playing', playing)
      tapeLabel.innerHTML = playing ? '&#9632; Pause Cassette' : '&#9654; Play Golden Hour Chords'
    }
    syncTapeUi(sound.tapePlaying)
    tapeBtn.addEventListener('click', () => {
      const playing = sound.toggleTape()
      syncTapeUi(playing)
      onSoundStateChange?.()
    })
  }

  // Manhattan Beach sunset jump
  const jumpBtn = container.querySelector('[data-jump-sunset]')
  if (jumpBtn && onJumpSunset) {
    jumpBtn.addEventListener('click', () => {
      onJumpSunset()
    })
  }
}
