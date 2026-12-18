import './style.css'
import { REGIONS, getRegionById, getAllArtifacts } from './world/regions.js'
import { getCaliforniaTime, formatHour, getTimeAtmosphere } from './world/timeOfDay.js'
import { PanEngine } from './world/panEngine.js'
import { AtmosphereEngine } from './world/atmosphere.js'
import { SoundscapeEngine } from './world/soundscape.js'
import { renderArtifactHtml, wireArtifactInteractions } from './ui/artifacts.js'
import { renderAtlasHtml } from './ui/atlas.js'
import { renderJournalHtml } from './ui/journal.js'

const STORAGE_KEY = 'netspencer_ca_discovered_v1'

class CaliforniaWorld {
  constructor() {
    this.viewport = document.getElementById('app')
    this.stage = document.getElementById('world-stage')
    this.painting = document.getElementById('scene-painting')
    this.grade = document.getElementById('scene-grade')
    this.canvas = document.getElementById('atmosphere-canvas')
    this.hotspotsLayer = document.getElementById('hotspots-layer')
    this.overlayRoot = document.getElementById('overlay-root')
    this.travelCurtain = document.getElementById('travel-curtain')
    this.travelCurtainTitle = document.getElementById('travel-curtain-title')
    this.travelCurtainSub = document.getElementById('travel-curtain-sub')
    this.arrivalWhisper = document.getElementById('arrival-whisper')

    this.hudRegionName = document.getElementById('hud-region-name')
    this.hudCoords = document.getElementById('hud-coords')
    this.hudTime = document.getElementById('hud-time')
    this.hudCount = document.getElementById('hud-count')
    this.neighborTrails = document.getElementById('neighbor-trails')
    this.btnAtlas = document.getElementById('btn-atlas')
    this.btnJournal = document.getElementById('btn-journal')
    this.btnSound = document.getElementById('btn-sound')
    this.placePlateBtn = document.getElementById('place-plate-btn')
    this.timeSlider = document.getElementById('time-slider')

    this.discoveredIds = this._loadDiscovered()
    this.totalArtifacts = getAllArtifacts().length
    this.currentRegion = getRegionById(this._initialRegionFromHash())
    this.activeOverlay = null // { type: 'artifact' | 'atlas' | 'journal', artifact?: obj }
    this.isTransitioning = false

    // Start in real Pacific Time, unless it's pitch-black middle of night where
    // we still respect real CA time (and our moonlight + glowing brass lantern looks gorgeous!)
    this.liveTimeMode = true
    const caNow = getCaliforniaTime()
    this.currentHour = caNow.decimalHour
    this.timeAtmo = getTimeAtmosphere(this.currentHour)

    this.sound = new SoundscapeEngine()
    this.atmosphere = new AtmosphereEngine(this.canvas)
    this.pan = new PanEngine(this.viewport, this.stage, ({ stageW, stageH }) => {
      if (this.atmosphere.width !== stageW || this.atmosphere.height !== stageH) {
        this.atmosphere.resize(stageW, stageH)
      }
    })
    this.atmosphere.resize(this.pan.stageW, this.pan.stageH)

    this._bindControls()
    this._applyTimeOfDay(this.currentHour, true)
    this._mountRegion(this.currentRegion, { instant: true })
    this._updateDiscoveryCount()
    this._preloadAllArt()

    // Keep live Pacific Time ticking every 30s when in Live mode
    setInterval(() => {
      if (this.liveTimeMode) {
        this._applyTimeOfDay(getCaliforniaTime().decimalHour, true)
      }
    }, 30000)

    // Sync arrival whisper to whichever region you landed in, fade in softly,
    // and dissolve naturally like fog on first gesture or after a brief pause.
    this._runArrivalWhisper()
  }

  _runArrivalWhisper() {
    const el = this.arrivalWhisper
    if (!el) return

    const eyebrow = el.querySelector('.arrival-eyebrow')
    const title = el.querySelector('.arrival-title')
    if (eyebrow) eyebrow.textContent = `${this.currentRegion.name}, California`
    if (title) title.textContent = this.currentRegion.subtitle

    // Fade in on next animation frame
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!el.classList.contains('is-dismissed')) {
          el.classList.add('is-visible')
        }
      })
    })

    let dismissed = false
    let startPt = null
    const mountedAt = performance.now()

    const dismiss = () => {
      if (dismissed) return
      dismissed = true
      clearTimeout(autoTimer)
      window.removeEventListener('pointerdown', dismiss)
      window.removeEventListener('keydown', dismiss)
      window.removeEventListener('pointermove', onMove)
      el.classList.remove('is-visible')
      el.classList.add('is-dismissed')
      setTimeout(() => {
        el.hidden = true
      }, 1250)
    }

    const onMove = (e) => {
      if (performance.now() - mountedAt < 700) return
      if (!startPt) {
        startPt = { x: e.clientX, y: e.clientY }
        return
      }
      if (Math.hypot(e.clientX - startPt.x, e.clientY - startPt.y) > 55) {
        dismiss()
      }
    }

    window.addEventListener('pointerdown', dismiss, { passive: true })
    window.addEventListener('keydown', dismiss)
    window.addEventListener('pointermove', onMove, { passive: true })
    const autoTimer = setTimeout(dismiss, 3600)
  }

  _initialRegionFromHash() {
    const hash = window.location.hash.replace(/^#/, '').trim()
    if (REGIONS.some((r) => r.id === hash)) return hash
    return 'mill-valley'
  }

  _loadDiscovered() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return new Set()
      return new Set(JSON.parse(raw))
    } catch {
      return new Set()
    }
  }

  _saveDiscovered() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...this.discoveredIds]))
    } catch {
      // ignore storage errors in private browsing
    }
  }

  _markDiscovered(artifactId) {
    if (!this.discoveredIds.has(artifactId)) {
      this.discoveredIds.add(artifactId)
      this._saveDiscovered()
      this._updateDiscoveryCount()
      const pin = this.hotspotsLayer.querySelector(`[data-artifact-id="${artifactId}"]`)
      if (pin) pin.classList.add('is-found')
    }
  }

  _updateDiscoveryCount() {
    this.hudCount.textContent = `${this.discoveredIds.size}/${this.totalArtifacts}`
  }

  _preloadAllArt() {
    // Gently preload neighboring scenes & atlas after initial paint
    setTimeout(() => {
      const urls = ['/art/california-map.jpg', ...REGIONS.map((r) => r.image)]
      urls.forEach((src) => {
        const img = new Image()
        img.src = src
      })
    }, 800)
  }

  _mountRegion(region, { instant = false } = {}) {
    this.currentRegion = region
    this.painting.src = region.image
    this.painting.alt = `${region.name} — ${region.subtitle}`
    this.atmosphere.setRegion(region)
    this.sound.setProfile(region.soundProfile)
    this.pan.reset(instant)

    // Update URL hash cleanly without scrolling
    if (window.location.hash !== `#${region.id}`) {
      history.replaceState(null, '', `#${region.id}`)
    }

    // Update HUD text
    this.hudRegionName.textContent = region.name
    this.hudCoords.textContent = region.coords

    // Render organic hotspots directly on painted landmarks
    this._renderHotspots(region)
    this._renderNeighborTrails(region)
  }

  _renderHotspots(region) {
    this.hotspotsLayer.innerHTML = region.artifacts
      .map((artifact, idx) => {
        const found = this.discoveredIds.has(artifact.id)
        // Flip label to left if hotspot is near right edge
        const labelPos = artifact.x > 74 ? 'hotspot-tag--left' : artifact.x < 20 ? 'hotspot-tag--right' : ''
        const verticalPos = artifact.y < 24 ? 'hotspot-tag--below' : ''
        return `
          <button
            type="button"
            class="hotspot ${found ? 'is-found' : ''}"
            style="left: ${artifact.x}%; top: ${artifact.y}%; --delay: ${(idx * 180) % 900}ms;"
            data-artifact-id="${artifact.id}"
            aria-label="${artifact.title}: ${artifact.hint}"
          >
            <span class="hotspot-halo" aria-hidden="true"></span>
            <span class="hotspot-core" aria-hidden="true"></span>
            <span class="hotspot-tag ${labelPos} ${verticalPos}">
              <span class="hotspot-title">${artifact.title}</span>
              <span class="hotspot-hint">${artifact.hint}</span>
            </span>
          </button>
        `
      })
      .join('')

    this.hotspotsLayer.querySelectorAll('[data-artifact-id]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation()
        if (this.pan.hasDragged) return
        const id = btn.dataset.artifactId
        const artifact = region.artifacts.find((a) => a.id === id)
        if (artifact) this.openArtifact(artifact)
      })
    })
  }

  _renderNeighborTrails(region) {
    const dirArrow = {
      north: '&uarr;',
      south: '&darr;',
      east: '&rarr;',
      west: '&larr;',
    }
    this.neighborTrails.innerHTML = region.neighbors
      .map(
        (n) => `
          <button type="button" class="trail-pill" data-travel-to="${n.id}" title="${n.route}">
            <span class="trail-dir" aria-hidden="true">${dirArrow[n.direction] || '&rarr;'}</span>
            <span class="trail-label">${n.label}</span>
          </button>
        `
      )
      .join('')

    this.neighborTrails.querySelectorAll('[data-travel-to]').forEach((btn) => {
      btn.addEventListener('click', () => this.travelTo(btn.dataset.travelTo))
    })
  }

  async travelTo(regionId, afterTravel = null) {
    const target = getRegionById(regionId)
    if (!target || this.isTransitioning) return
    if (target.id === this.currentRegion.id) {
      this.closeOverlay()
      if (afterTravel) afterTravel()
      return
    }

    this.isTransitioning = true
    this.closeOverlay()
    this.sound.playChime(1)

    this.travelCurtainSub.textContent = target.travelNote
    this.travelCurtainTitle.textContent = target.name
    this.travelCurtain.classList.add('is-visible')

    // Ensure the target painting is decoded before revealing
    const preload = new Promise((resolve) => {
      const img = new Image()
      img.onload = () => resolve()
      img.onerror = () => resolve()
      img.src = target.image
    })

    await Promise.all([preload, new Promise((r) => setTimeout(r, 480))])

    this._mountRegion(target, { instant: true })
    await new Promise((r) => setTimeout(r, 120))
    this.travelCurtain.classList.remove('is-visible')

    await new Promise((r) => setTimeout(r, 420))
    this.isTransitioning = false
    if (afterTravel) afterTravel()
  }

  openArtifact(artifact) {
    this._markDiscovered(artifact.id)
    this.sound.playChime()
    this.pan.panToPercent(artifact.x, artifact.y)
    this.pan.setLocked(true)

    this.activeOverlay = { type: 'artifact', artifact }
    this.overlayRoot.innerHTML = renderArtifactHtml(artifact, this.currentRegion, {
      timeAtmo: this.timeAtmo,
      soundEnabled: this.sound.enabled,
    })
    this.overlayRoot.hidden = false
    requestAnimationFrame(() => this.overlayRoot.classList.add('is-open'))

    this.overlayRoot.querySelectorAll('[data-close-artifact]').forEach((btn) => {
      btn.addEventListener('click', () => this.closeOverlay())
    })

    wireArtifactInteractions(this.overlayRoot, artifact, {
      sound: this.sound,
      onSoundStateChange: () => this._syncSoundButton(),
      onJumpSunset: () => {
        this._applyTimeOfDay(18.1, false)
        // Re-render the secret artifact in its unlocked dusk state!
        this.openArtifact(artifact)
      },
    })
  }

  openAtlas() {
    this.pan.setLocked(true)
    this.activeOverlay = { type: 'atlas' }
    this.overlayRoot.innerHTML = renderAtlasHtml({
      currentRegionId: this.currentRegion.id,
      discoveredIds: this.discoveredIds,
    })
    this.overlayRoot.hidden = false
    requestAnimationFrame(() => this.overlayRoot.classList.add('is-open'))

    this.overlayRoot.querySelector('[data-close-atlas]')?.addEventListener('click', () => this.closeOverlay())
    this.overlayRoot.querySelectorAll('[data-travel-to]').forEach((btn) => {
      btn.addEventListener('click', () => this.travelTo(btn.dataset.travelTo))
    })
  }

  openJournal() {
    this.pan.setLocked(true)
    this.activeOverlay = { type: 'journal' }
    this.overlayRoot.innerHTML = renderJournalHtml({
      currentRegionId: this.currentRegion.id,
      discoveredIds: this.discoveredIds,
    })
    this.overlayRoot.hidden = false
    requestAnimationFrame(() => this.overlayRoot.classList.add('is-open'))

    this.overlayRoot.querySelector('[data-close-journal]')?.addEventListener('click', () => this.closeOverlay())
    this.overlayRoot.querySelectorAll('[data-travel-to]').forEach((btn) => {
      btn.addEventListener('click', () => this.travelTo(btn.dataset.travelTo))
    })
    this.overlayRoot.querySelectorAll('[data-jump-artifact]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [regionId, artifactId] = btn.dataset.jumpArtifact.split('::')
        const targetRegion = getRegionById(regionId)
        const artifact = targetRegion.artifacts.find((a) => a.id === artifactId)
        if (!artifact) return
        if (regionId === this.currentRegion.id) {
          this.openArtifact(artifact)
        } else {
          this.travelTo(regionId, () => this.openArtifact(artifact))
        }
      })
    })
  }

  closeOverlay() {
    if (!this.activeOverlay) return
    this.activeOverlay = null
    this.pan.setLocked(false)
    this.overlayRoot.classList.remove('is-open')
    setTimeout(() => {
      if (!this.activeOverlay) {
        this.overlayRoot.hidden = true
        this.overlayRoot.innerHTML = ''
      }
    }, 220)
  }

  _applyTimeOfDay(hour, isLive) {
    this.liveTimeMode = isLive
    this.currentHour = ((hour % 24) + 24) % 24
    this.timeAtmo = getTimeAtmosphere(this.currentHour)

    this.painting.style.filter = this.timeAtmo.filter
    this.atmosphere.setTimeAtmosphere(this.timeAtmo)
    this.timeSlider.value = String(this.currentHour.toFixed(1))

    // Atmospheric tint wash over painting
    const { nightWeight, dawnWeight, goldenWeight } = this.timeAtmo
    if (nightWeight > 0.1) {
      this.grade.style.background = `linear-gradient(180deg, rgba(14, 24, 48, ${(nightWeight * 0.42).toFixed(3)}) 0%, rgba(22, 30, 46, ${(nightWeight * 0.28).toFixed(3)}) 100%)`
    } else if (dawnWeight > 0.1) {
      this.grade.style.background = `linear-gradient(180deg, rgba(176, 198, 224, ${(dawnWeight * 0.2).toFixed(3)}) 0%, rgba(238, 196, 178, ${(dawnWeight * 0.14).toFixed(3)}) 100%)`
    } else if (goldenWeight > 0.1) {
      this.grade.style.background = `linear-gradient(180deg, rgba(255, 192, 112, ${(goldenWeight * 0.1).toFixed(3)}) 0%, rgba(242, 162, 88, ${(goldenWeight * 0.08).toFixed(3)}) 100%)`
    } else {
      this.grade.style.background = 'transparent'
    }

    // Update live HUD time badge
    const timeStr = isLive ? getCaliforniaTime().formatted : formatHour(this.currentHour)
    this.hudTime.textContent = `${timeStr} · ${this.timeAtmo.label}`

    // Sync active preset chip
    document.querySelectorAll('[data-time-live], [data-time-hour]').forEach((el) => {
      el.classList.remove('is-active')
    })
    if (isLive) {
      document.querySelector('[data-time-live]')?.classList.add('is-active')
    } else {
      document.querySelectorAll('[data-time-hour]').forEach((el) => {
        const presetH = Number(el.dataset.timeHour)
        if (Math.abs(presetH - this.currentHour) < 0.8) el.classList.add('is-active')
      })
    }
  }

  _syncSoundButton() {
    this.btnSound.setAttribute('aria-pressed', String(this.sound.enabled))
    this.btnSound.classList.toggle('is-active', this.sound.enabled)
  }

  _bindControls() {
    this.btnAtlas.addEventListener('click', () => {
      if (this.activeOverlay?.type === 'atlas') this.closeOverlay()
      else this.openAtlas()
    })
    this.placePlateBtn.addEventListener('click', () => this.openAtlas())

    this.btnJournal.addEventListener('click', () => {
      if (this.activeOverlay?.type === 'journal') this.closeOverlay()
      else this.openJournal()
    })

    this.btnSound.addEventListener('click', () => {
      this.sound.toggle()
      this._syncSoundButton()
    })

    // Click backdrop to close open overlays
    this.overlayRoot.addEventListener('click', (e) => {
      if (e.target === this.overlayRoot) this.closeOverlay()
    })

    // Click open landscape to startle nearby gliding birds
    this.stage.addEventListener('click', (e) => {
      if (this.pan.hasDragged || e.target.closest('button, a')) return
      const rect = this.stage.getBoundingClientRect()
      const xPct = ((e.clientX - rect.left) / rect.width) * 100
      const yPct = ((e.clientY - rect.top) / rect.height) * 100
      this.atmosphere.poke(xPct, yPct)
    })

    // Time-of-day presets & scrubber
    document.querySelector('[data-time-live]')?.addEventListener('click', () => {
      this._applyTimeOfDay(getCaliforniaTime().decimalHour, true)
    })
    document.querySelectorAll('[data-time-hour]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this._applyTimeOfDay(Number(btn.dataset.timeHour), false)
      })
    })
    this.timeSlider.addEventListener('input', (e) => {
      this._applyTimeOfDay(Number(e.target.value), false)
    })

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.target.closest('input, textarea')) return
      if (e.key === 'Escape') {
        this.closeOverlay()
      } else if (e.key.toLowerCase() === 'm') {
        if (this.activeOverlay?.type === 'atlas') this.closeOverlay()
        else this.openAtlas()
      } else if (e.key.toLowerCase() === 'j') {
        if (this.activeOverlay?.type === 'journal') this.closeOverlay()
        else this.openJournal()
      } else if (e.key.toLowerCase() === 's') {
        this.sound.toggle()
        this._syncSoundButton()
      } else if (!this.activeOverlay) {
        if (e.key === 'ArrowLeft') this.pan.nudge(0.28, 0)
        if (e.key === 'ArrowRight') this.pan.nudge(-0.28, 0)
        if (e.key === 'ArrowUp') this.pan.nudge(0, 0.24)
        if (e.key === 'ArrowDown') this.pan.nudge(0, -0.24)
      }
    })
  }
}

new CaliforniaWorld()
