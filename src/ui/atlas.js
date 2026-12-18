/**
 * Fold-Out California Illustrated Atlas.
 * Overlays curved hand-drawn travel routes and interactive region pins
 * directly onto `/art/california-map.webp`.
 */

import { REGIONS, MAP_ROUTES, getRegionById } from '../world/regions.js'

export function renderAtlasHtml({ currentRegionId, discoveredIds }) {
  // Build SVG curved dotted routes between connected California regions
  const pathsSvg = MAP_ROUTES.map(([fromId, toId]) => {
    const a = getRegionById(fromId)
    const b = getRegionById(toId)
    const mx = (a.mapPos.x + b.mapPos.x) / 2
    const my = (a.mapPos.y + b.mapPos.y) / 2
    // Gentle organic cartographic curve
    const dx = b.mapPos.x - a.mapPos.x
    const dy = b.mapPos.y - a.mapPos.y
    const cx = mx - dy * 0.12
    const cy = my + dx * 0.12
    return `<path d="M ${a.mapPos.x} ${a.mapPos.y} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${b.mapPos.x} ${b.mapPos.y}" />`
  }).join('')

  const pinsHtml = REGIONS.map((region) => {
    const isCurrent = region.id === currentRegionId
    const foundCount = region.artifacts.filter((a) => discoveredIds.has(a.id)).length
    const totalCount = region.artifacts.length
    const allFound = foundCount === totalCount

    // Place label nicely so Marin & Sonoma don't overlap
    const labelSide =
      region.id === 'mill-valley'
        ? 'pin-label--left'
        : region.id === 'sonoma'
          ? 'pin-label--top'
          : region.id === 'big-sur'
            ? 'pin-label--left'
            : 'pin-label--right'

    return `
      <button
        type="button"
        class="atlas-pin ${isCurrent ? 'is-current' : ''} ${allFound ? 'is-complete' : ''}"
        style="left: ${region.mapPos.x}%; top: ${region.mapPos.y}%;"
        data-travel-to="${region.id}"
      >
        <span class="atlas-pin-ring" aria-hidden="true"></span>
        <span class="atlas-pin-dot" aria-hidden="true"></span>
        <span class="atlas-pin-label ${labelSide}">
          <span class="atlas-pin-name">${region.name}${region.id === 'mill-valley' ? ' ★' : ''}</span>
          <span class="atlas-pin-meta">${foundCount}/${totalCount} found</span>
        </span>
      </button>
    `
  }).join('')

  return `
    <div class="atlas-sheet" role="dialog" aria-modal="true" aria-label="California Field Atlas">
      <div class="atlas-header">
        <div>
          <p class="mono-meta text-[11px] uppercase tracking-[0.2em] opacity-70">California Field Atlas</p>
          <h2 class="atlas-title">Choose a corner of California</h2>
        </div>
        <button type="button" class="artifact-close" data-close-atlas aria-label="Close California map">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
            <path d="M5 5l10 10M15 5L5 15" />
          </svg>
        </button>
      </div>

      <div class="atlas-map-frame">
        <img src="/art/california-map.webp" alt="Illustrated topographic relief map of California" class="atlas-map-img" />
        <svg class="atlas-routes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          ${pathsSvg}
        </svg>
        <div class="atlas-pins">
          ${pinsHtml}
        </div>
        <div class="atlas-compass" aria-hidden="true">
          <span>N</span>
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.2">
            <circle cx="16" cy="16" r="13" opacity="0.45" />
            <path d="M16 4l3 12-3 12-3-12 3-12Z" fill="currentColor" opacity="0.25" />
            <path d="M16 4l3 12-3-3-3 3 3-12Z" fill="currentColor" />
          </svg>
        </div>
      </div>

      <div class="atlas-footer">
        <span class="mono-meta">Click any pin to travel there</span>
        <div class="atlas-quick-list">
          ${REGIONS.map(
            (r) => `
              <button type="button" class="atlas-chip ${r.id === currentRegionId ? 'is-current' : ''}" data-travel-to="${r.id}">
                ${r.name}
              </button>
            `
          ).join('')}
        </div>
      </div>
    </div>
  `
}
