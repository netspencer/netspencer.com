/**
 * California Field Journal Drawer.
 * Tracks every discovered artifact with vintage passport-style region stamps,
 * and doubles as a quick, calm index for visitors who want direct access to
 * Spencer's bio, work, Delphi, or contact info.
 */

import { REGIONS, getAllArtifacts } from '../world/regions.js'

export function renderJournalHtml({ currentRegionId, discoveredIds }) {
  const all = getAllArtifacts()
  const totalFound = all.filter((a) => discoveredIds.has(a.id)).length

  const regionsHtml = REGIONS.map((region) => {
    const foundHere = region.artifacts.filter((a) => discoveredIds.has(a.id)).length
    const totalHere = region.artifacts.length
    const isCurrent = region.id === currentRegionId

    const itemsHtml = region.artifacts
      .map((artifact) => {
        const found = discoveredIds.has(artifact.id)
        return `
          <li>
            <button
              type="button"
              class="journal-index-item ${found ? 'is-found' : ''}"
              data-jump-artifact="${region.id}::${artifact.id}"
            >
              <span class="journal-check" aria-hidden="true">${found ? '&#10003;' : ''}</span>
              <span class="journal-item-text">
                <span class="journal-item-title">${artifact.title}</span>
                <span class="journal-item-hint">${artifact.hint}</span>
              </span>
              <span class="journal-item-cat">${artifact.category}</span>
            </button>
          </li>
        `
      })
      .join('')

    return `
      <section class="journal-region ${isCurrent ? 'is-current' : ''}">
        <div class="journal-region-head">
          <button type="button" class="journal-region-name" data-travel-to="${region.id}">
            ${region.name}
            ${isCurrent ? '<span class="journal-here">Here</span>' : ''}
          </button>
          <span class="mono-meta">${foundHere}/${totalHere}</span>
        </div>
        <ul class="journal-region-list">${itemsHtml}</ul>
      </section>
    `
  }).join('')

  return `
    <aside class="journal-drawer" role="dialog" aria-modal="true" aria-label="Spencer's California Field Journal">
      <div class="journal-drawer-head">
        <div>
          <p class="mono-meta text-[11px] uppercase tracking-[0.2em] opacity-65">Field Journal</p>
          <h2 class="journal-drawer-title">Spencer Schoeben</h2>
          <p class="journal-drawer-sub">${totalFound} of ${all.length} artifacts discovered</p>
        </div>
        <button type="button" class="artifact-close" data-close-journal aria-label="Close field journal">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
            <path d="M5 5l10 10M15 5L5 15" />
          </svg>
        </button>
      </div>

      <div class="journal-progress-track" aria-hidden="true">
        <div class="journal-progress-fill" style="width: ${Math.round((totalFound / Math.max(1, all.length)) * 100)}%"></div>
      </div>

      <div class="journal-drawer-body">
        ${regionsHtml}
      </div>

      <div class="journal-drawer-foot">
        <a href="/">Home</a>
        <span>&middot;</span>
        <a href="/writing/what-compounded/">What compounded</a>
        <span>&middot;</span>
        <a href="https://x.com/netspencer" target="_blank" rel="noopener noreferrer">X</a>
        <span>&middot;</span>
        <a href="https://github.com/netspencer" target="_blank" rel="noopener noreferrer">GitHub</a>
        <span>&middot;</span>
        <a href="mailto:spencer@netspencer.com">Email</a>
      </div>
    </aside>
  `
}
