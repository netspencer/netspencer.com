/**
 * Damped panoramic camera engine for 16:9 full-bleed illustrated scenes.
 * Supports smooth click/touch drag panning + subtle pointer parallax drift,
 * while guaranteeing full viewport coverage on desktop, ultrawide, and mobile.
 */

const ASPECT = 16 / 9

export class PanEngine {
  constructor(viewportEl, stageEl, onUpdate) {
    this.viewport = viewportEl
    this.stage = stageEl
    this.onUpdate = onUpdate

    this.vw = window.innerWidth
    this.vh = window.innerHeight
    this.stageW = this.vw
    this.stageH = this.vh
    this.maxX = 0
    this.maxY = 0

    // Normalized offset (-1..1), where 0 is centered
    this.targetX = 0
    this.targetY = 0
    this.currentX = 0
    this.currentY = 0

    // Subtle mouse parallax (-1..1)
    this.pointerX = 0
    this.pointerY = 0

    this.isDragging = false
    this.hasDragged = false
    this.dragStartX = 0
    this.dragStartY = 0
    this.dragOriginTargetX = 0
    this.dragOriginTargetY = 0
    this.locked = false

    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    this.rafId = null

    this._bindEvents()
    this.resize()
    this._wake()
  }

  setLocked(locked) {
    this.locked = locked
    if (locked) this.isDragging = false
  }

  resize() {
    this.vw = this.viewport.clientWidth || window.innerWidth
    this.vh = this.viewport.clientHeight || window.innerHeight

    // Compute 16:9 dimensions that comfortably cover viewport + give panoramic pan travel
    const minCoverW = Math.max(this.vw, this.vh * ASPECT)
    const minCoverH = minCoverW / ASPECT

    // On desktop give ~14% extra zoom for lush horizontal & slight vertical drift;
    // on portrait mobile minCoverW is already ~3x viewport width so keep zoom tight at 1.03x.
    const isPortrait = this.vh > this.vw
    const zoom = isPortrait ? 1.03 : 1.14

    this.stageW = Math.round(minCoverW * zoom)
    this.stageH = Math.round(minCoverH * zoom)

    this.stage.style.width = `${this.stageW}px`
    this.stage.style.height = `${this.stageH}px`

    this.maxX = Math.max(0, (this.stageW - this.vw) / 2)
    this.maxY = Math.max(0, (this.stageH - this.vh) / 2)

    this._applyTransform(true)
  }

  /**
   * Smoothly pan the camera toward a percentage point (0..100) on the artwork.
   */
  panToPercent(xPct, yPct, instant = false) {
    // Convert 0..100 to -1..1 target offset (inverted because moving stage left reveals right)
    const nx = (0.5 - xPct / 100) * this.stageW / (this.maxX || 1)
    const ny = ((yPct - 50) / 50) * -0.85
    this.targetX = Math.max(-1, Math.min(1, nx))
    this.targetY = Math.max(-1, Math.min(1, ny))
    this._wake()
    if (instant) {
      this.currentX = this.targetX
      this.currentY = this.targetY
      this._applyTransform(true)
    }
  }

  reset(instant = false) {
    this.targetX = 0
    this.targetY = 0
    this._wake()
    if (instant) {
      this.currentX = 0
      this.currentY = 0
      this._applyTransform(true)
    }
  }

  nudge(dxNorm, dyNorm) {
    this._wake()
    this.targetX = Math.max(-1, Math.min(1, this.targetX + dxNorm))
    this.targetY = Math.max(-1, Math.min(1, this.targetY + dyNorm))
  }

  _bindEvents() {
    window.addEventListener('resize', () => this.resize())

    this.viewport.addEventListener('pointerdown', (e) => {
      if (this.locked) return
      // Don't hijack clicks on buttons, links, or interactive controls
      if (e.target.closest('button, a, input, [data-no-pan]')) return
      this.isDragging = true
      this.hasDragged = false
      this.dragStartX = e.clientX
      this.dragStartY = e.clientY
      this.dragOriginTargetX = this.targetX
      this.dragOriginTargetY = this.targetY
      this.viewport.classList.add('is-dragging')
    })

    window.addEventListener('pointermove', (e) => {
      if (!this.locked) {
        this._wake()
      }
      if (!this.locked && e.pointerType === "mouse") {
        const nx = (e.clientX / Math.max(1, this.vw)) * 2 - 1
        const ny = (e.clientY / Math.max(1, this.vh)) * 2 - 1
        this.pointerX = nx
        this.pointerY = ny
      }

      if (!this.isDragging || this.locked) return
      const dx = e.clientX - this.dragStartX
      const dy = e.clientY - this.dragStartY
      if (Math.hypot(dx, dy) > 5) this.hasDragged = true

      if (this.maxX > 0) {
        this.targetX = Math.max(-1, Math.min(1, this.dragOriginTargetX + (dx / this.maxX) * 1.15))
      }
      if (this.maxY > 0) {
        this.targetY = Math.max(-1, Math.min(1, this.dragOriginTargetY + (dy / this.maxY) * 1.15))
      }
    })

    const stopDrag = () => {
      if (!this.isDragging) return
      this.isDragging = false
      this.viewport.classList.remove('is-dragging')
      // Small delay before clearing hasDragged so click handlers can check it
      setTimeout(() => {
        this.hasDragged = false
      }, 40)
    }

    window.addEventListener('pointerup', stopDrag)
    window.addEventListener('pointercancel', stopDrag)
  }

  _applyTransform(force = false) {
    const parallaxScale = this.reducedMotion ? 0 : 0.16
    const combinedX = Math.max(-1, Math.min(1, this.currentX - this.pointerX * parallaxScale))
    const combinedY = Math.max(-1, Math.min(1, this.currentY - this.pointerY * parallaxScale))

    const tx = combinedX * this.maxX
    const ty = combinedY * this.maxY

    this.stage.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`

    if (this.onUpdate && (force || Math.abs(this.targetX - this.currentX) > 0.0005)) {
      this.onUpdate({
        tx,
        ty,
        normX: combinedX,
        normY: combinedY,
        stageW: this.stageW,
        stageH: this.stageH,
      })
    }
  }

  _wake() {
    if (!this.rafId) this.rafId = requestAnimationFrame(() => this._tick())
  }

  _tick() {
    this.rafId = null
    const ease = this.reducedMotion ? 1 : 0.085
    this.currentX += (this.targetX - this.currentX) * ease
    this.currentY += (this.targetY - this.currentY) * ease
    this._applyTransform(false)
    if (Math.hypot(this.targetX - this.currentX, this.targetY - this.currentY) > 0.0001) this._wake()
  }
}
