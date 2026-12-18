import { getWeather } from './world/weather.js'
import './style.css'
import { REGIONS, getRegionById } from './world/regions.js'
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
    this.neighborTrails = document.getElementById('neighbor-trails')
    this.btnAtlas = document.getElementById('btn-atlas')
    this.btnJournal = document.getElementById('btn-journal')
    this.btnSound = document.getElementById('btn-sound')
    this.placePlateBtn = document.getElementById('place-plate-btn')
    this.timeSlider = document.getElementById('time-slider')

    this.discoveredIds = this._loadDiscovered()
    this.currentRegion = this._route().region
    this.activeOverlay = null
    this.isTransitioning = false

    // Start in live Pacific time.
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

    this._bindControls()
    this._applyTimeOfDay(this.currentHour, true)
    this._mountRegion(this.currentRegion, { instant: true })
    const { artifact } = this._route()
    if (artifact) this.openArtifact(artifact)
    else history.replaceState(null, '', '#' + this.currentRegion.id)

    window.addEventListener('popstate', () => {
      this.travelToken = null
      this.isTransitioning = false
      this.travelCurtain.classList.remove('is-visible')
      this.closeOverlay(false)
      const { region, artifact } = this._route()
      if (region !== this.currentRegion) this._mountRegion(region, { instant: true })
      if (artifact) this.openArtifact(artifact)
    })
    setInterval(() => this._refreshWeather(), 900000)

    // Keep live Pacific Time ticking every 30s when in Live mode
    setInterval(() => {
      if (this.liveTimeMode) {
        this._applyTimeOfDay(getCaliforniaTime().decimalHour, true)
      }
    }, 30000)

    // Sync arrival whisper to whichever region you landed in, fade in softly,
    // and dissolve naturally like fog on first gesture or after a brief pause.
    if (!artifact) this._runArrivalWhisper()
  }

  _runArrivalWhisper() {
    const el = this.arrivalWhisper
    if (!el) return

    const eyebrow = el.querySelector('.arrival-eyebrow')
    const title = el.querySelector('.arrival-title')
    eyebrow.textContent = this.currentRegion.name + ', California'
    const sub = el.querySelector('.arrival-sub')
    if (this.currentRegion.id === 'mill-valley') {
      sub.innerHTML += '<br><button class="intro-link">Open my notebook ↗</button>'
      sub.querySelector('button').addEventListener('click', () => {
        dismiss()
        this.openArtifact(this.currentRegion.artifacts[0])
      })
    } else {
      title.textContent = this.currentRegion.subtitle
      sub.textContent = 'Drag to explore. Tap a light to read a field note.'
    }

    // Fade in on next animation frame
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!el.classList.contains('is-dismissed')) {
          el.classList.add('is-visible')
        }
      })
    })

    let dismissed = false
    const dismiss = () => {
      if (dismissed) return
      dismissed = true
      clearTimeout(autoTimer)
      window.removeEventListener('pointerdown', onGesture)
      window.removeEventListener('keydown', onGesture)
      el.inert = true
      el.classList.remove('is-visible')
      el.classList.add('is-dismissed')
      setTimeout(() => {
        el.hidden = true
      }, 1250)
    }

    const onGesture = (event) => {
      if (!el.contains(event.target) && event.key !== 'Tab') dismiss()
    }
    window.addEventListener('pointerdown', onGesture, { passive: true })
    window.addEventListener('keydown', onGesture)
    const autoTimer = setTimeout(() => {
      if (!el.matches(':focus-within, :hover')) dismiss()
    }, 6000)
    el.addEventListener('focusout', dismiss)
    el.addEventListener('pointerleave', e => {
      if (e.pointerType === 'mouse' && !el.matches(':focus-within')) dismiss()
    })
  }

  _route() {
    const [id, item] = location.hash.slice(1).split('/')
    const region = getRegionById(id)
    return { region, artifact: region.artifacts.find(a => a.id === item) }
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
      const pin = this.hotspotsLayer.querySelector(`[data-artifact-id="${artifactId}"]`)
      if (pin) pin.classList.add('is-found')
    }
  }

  async _refreshWeather() {
    const region = this.currentRegion
    const link = document.getElementById('weather')
    link.hidden = true
    this.atmosphere.weather = null
    try {
      const weather = await getWeather(region)
      if (region !== this.currentRegion) return
      this.atmosphere.weather = weather.effect
      this.atmosphere.invalidate()
      link.textContent = weather.label + ' · Open-Meteo'
      link.hidden = false
    } catch {
      // The painting and local time still work offline.
      this.atmosphere.invalidate()
    }
  }

  _mountRegion(region, { instant = false } = {}) {
    this.currentRegion = region
    this.painting.src = region.image
    this.stage.dataset.region = region.id
    this.painting.alt = `${region.name} — ${region.subtitle}`
    this.atmosphere.setRegion(region)
    this.sound.setProfile(region.soundProfile)
    this.pan.reset(instant)

    if (region.id === 'mill-valley' && this.pan.vh > this.pan.vw) {
      this.pan.panToPercent(37, 50, true)
    }
    this._refreshWeather()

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
      btn.addEventListener('focus', () => {
        if (!btn.matches(':focus-visible')) return
        const { x, y } = region.artifacts.find(a => a.id === btn.dataset.artifactId)
        this.pan.panToPercent(x, y, true)
      })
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

    this._closeDocks()
    const token = Symbol()
    this.travelToken = token
    this.arrivalWhisper.hidden = true
    this.isTransitioning = true
    this.closeOverlay()
    this.sound.playChime(1)

    this.travelCurtainSub.textContent = target.travelNote
    this.travelCurtainTitle.textContent = target.name
    this.travelCurtain.classList.add('is-visible')

    // Ensure the target painting is decoded before revealing
    const img = new Image()
    img.src = target.image
    const delay = ms => new Promise(resolve => setTimeout(resolve, this.pan.reducedMotion ? 0 : ms))
    try {
      await Promise.all([img.decode(), delay(480)])
    } catch {
      if (token !== this.travelToken) return
      this.travelCurtain.classList.remove('is-visible')
      this.isTransitioning = false
      this.openAtlas()
      this.overlayRoot.querySelector('.atlas-footer .mono-meta').textContent =
        'Couldn’t load ' + target.name + '. Tap a pin to try again.'
      return
    }

    if (token !== this.travelToken) return
    history.pushState(null, '', '#' + target.id)
    this._mountRegion(target, { instant: true })
    await delay(120)
    if (token !== this.travelToken) return
    this.travelCurtain.classList.remove('is-visible')

    await delay(420)
    if (token !== this.travelToken) return
    this.isTransitioning = false
    if (afterTravel) afterTravel()
  }

  openArtifact(artifact) {
    const hash = '#' + this.currentRegion.id + '/' + artifact.id
    if (location.hash !== hash) history.pushState({ item: true }, '', hash)
    this._markDiscovered(artifact.id)
    this.sound.playChime()
    this.pan.panToPercent(artifact.x, artifact.y)
    this.pan.setLocked(true)

    this.activeOverlay = { type: 'artifact', artifact }
    this.overlayRoot.innerHTML = renderArtifactHtml(artifact, this.currentRegion, {
      timeAtmo: this.timeAtmo,
      soundEnabled: this.sound.enabled,
    })
    this._showOverlay()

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
    this._showOverlay()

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
    this._showOverlay()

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

  _closeDocks() {
    document.querySelectorAll('.dock[open]').forEach(dock => dock.open = false)
  }

  _showOverlay() {
    this._closeDocks()
    this.arrivalWhisper.hidden = true
    const root = this.overlayRoot
    const content = root.querySelector('[role="dialog"]')
    root.setAttribute('aria-label', content.getAttribute('aria-label'))
    content.removeAttribute('role')
    content.removeAttribute('aria-modal')
    root.showModal()
    root.scrollTop = 0
    root.classList.add('is-open')
    root.querySelector('button')?.focus({ preventScroll: true })
  }

  closeOverlay(updateUrl = true) {
    if (!this.activeOverlay) return
    if (updateUrl && this.activeOverlay.type === 'artifact') {
      if (history.state?.item) {
        history.back()
        return // popstate closes the dialog after navigation restores focus.
      }
      history.replaceState(null, '', '#' + this.currentRegion.id)
    }
    const artifactId = this.activeOverlay.artifact?.id
    this.activeOverlay = null
    this.pan.setLocked(false)
    this.overlayRoot.close()
    // The intro button disappears and direct links have no focus origin.
    // Wait for native dialog focus restoration before choosing a fallback.
    if (artifactId) {
      requestAnimationFrame(() => {
        if (this.activeOverlay || document.activeElement !== document.body) return
        const pin = this.hotspotsLayer.querySelector(`[data-artifact-id="${artifactId}"]`)
        pin?.focus({ preventScroll: true })
      })
    }
    this.overlayRoot.classList.remove('is-open')
    this.overlayRoot.replaceChildren()
  }

  _applyTimeOfDay(hour, isLive) {
    this.liveTimeMode = isLive
    this.currentHour = ((hour % 24) + 24) % 24
    this.timeAtmo = getTimeAtmosphere(this.currentHour)

    this.stage.style.setProperty('--light', this.timeAtmo.filter + this.atmosphere.seasonFilter)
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

    document.getElementById('clock-label').textContent = this.hudTime.textContent
    this.timeSlider.setAttribute('aria-valuetext', timeStr)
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
    document.addEventListener('pointerdown', e => {
      if (!e.target.closest('.dock')) this._closeDocks()
    })
    this.overlayRoot.addEventListener('cancel', e => {
      e.preventDefault()
      this.closeOverlay()
    })
    this.overlayRoot.addEventListener('click', e => {
      if (e.target.closest('[data-studio]')) {
        this.openArtifact(this.currentRegion.artifacts.find(a => a.kind === 'studio'))
      }
    })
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
      if (e.metaKey || e.ctrlKey || e.altKey || this.isTransitioning) return
      if (e.key === 'Escape') {
        this._closeDocks()
        return // Native dialog cancel handles Escape.
      }
      if (this.activeOverlay?.type === 'artifact' || e.target.closest('input, textarea')) return
      if (e.key.toLowerCase() === 'm') {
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
