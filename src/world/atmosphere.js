/**
 * Real-time painterly HTML5 Canvas atmospheric layer.
 * Renders biome-specific living California weather & wildlife directly over
 * the stage without obscuring the gouache brushwork:
 * - Multi-layer drifting marine fog / coastal mist
 * - Diagonal golden-hour volumetric sunbeams
 * - Gliding birds (hawks, pelicans, swallows, gulls) — interactive on click!
 * - Water shimmer sparkles (Tahoe cove, Big Sur swells, Manhattan Beach surf)
 * - Floating golden dust motes by day, fireflies & twinkling stars at night
 * - Warm glowing amber haloes on cabin windows, brass lanterns, and pier lamps at dusk
 */

export class AtmosphereEngine {
  constructor(canvas) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')
    this.region = null
    this.timeAtmo = null
    this.width = 1344
    this.height = 756
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const month = Number(new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Los_Angeles', month: 'numeric',
    }).format(new Date()))
    const seasons = [' saturate(.88)', ' saturate(1.1)', '', ' sepia(.15)']
    this.seasonFilter = seasons[Math.floor((month % 12) / 3)]
    this.constellation = []
    this.motes = []
    this.birds = []
    this.stars = []
    this.shimmers = []
    this.fogBands = []
    this.t = 0
    this.lastTs = performance.now()
    this.rafId = null

    this._seedStars()
    this._tick = this._tick.bind(this)
    this.invalidate()
  }

  invalidate() {
    if (!this.rafId) this.rafId = requestAnimationFrame(this._tick)
  }

  resize(w, h) {
    this.width = Math.max(1, Math.round(w))
    this.height = Math.max(1, Math.round(h))
    this.canvas.width = Math.round(this.width * this.dpr)
    this.canvas.height = Math.round(this.height * this.dpr)
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0)
    this.invalidate()
  }

  setRegion(region) {
    this.constellation = []
    this.region = region
    this._seedBiome(region.atmosphere)
    this.invalidate()
  }

  setTimeAtmosphere(atmo) {
    this.timeAtmo = atmo
    this.invalidate()
  }

  /**
   * Subtle delight: clicking open sky gently startles nearby birds into a wider glide.
   */
  poke(xPct, yPct) {
    if (this.timeAtmo.nightWeight > 0.5 && yPct < 45) {
      this.constellation.push({ x: xPct / 100, y: yPct / 100 })
      if (this.constellation.length > 9) this.constellation.shift()
      this.invalidate()
    }
    const px = (xPct / 100) * this.width
    const py = (yPct / 100) * this.height
    for (const b of this.birds) {
      const bx = b.x * this.width
      const by = b.y * this.height
      if (Math.hypot(bx - px, by - py) < this.width * 0.16) {
        b.vx *= 1.6
        b.vy -= 0.008
        b.flapBoost = 1.8
      }
    }
  }

  _seedStars() {
    this.stars = Array.from({ length: 68 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.42,
      r: 0.6 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
      speed: 0.8 + Math.random() * 2.2,
    }))
  }

  _seedBiome(type) {
    // Organic floating motes / fireflies
    const moteCount = type === 'redwoods' || type === 'valley' ? 38 : 24
    this.motes = Array.from({ length: moteCount }, () => ({
      x: Math.random(),
      y: 0.18 + Math.random() * 0.78,
      r: 1.0 + Math.random() * 2.3,
      vx: (Math.random() - 0.35) * 0.006,
      vy: (Math.random() - 0.5) * 0.003,
      phase: Math.random() * Math.PI * 2,
      firefly: Math.random() > 0.38,
    }))

    // Birds tailored to each California biome
    const birdConfigs = {
      redwoods: { count: 3, yMin: 0.12, yMax: 0.36, span: 13, speed: 0.011 },
      coast: { count: 4, yMin: 0.14, yMax: 0.38, span: 15, speed: 0.015 },
      alpine: { count: 2, yMin: 0.12, yMax: 0.30, span: 11, speed: 0.012 },
      valley: { count: 5, yMin: 0.14, yMax: 0.40, span: 9, speed: 0.017 },
      beach: { count: 4, yMin: 0.14, yMax: 0.38, span: 12, speed: 0.014 },
    }
    const bc = birdConfigs[type] || birdConfigs.redwoods
    this.birds = Array.from({ length: bc.count }, (_, i) => ({
      x: (i / bc.count) * 0.9 + Math.random() * 0.15,
      y: bc.yMin + Math.random() * (bc.yMax - bc.yMin),
      vx: bc.speed * (0.75 + Math.random() * 0.5) * (Math.random() > 0.2 ? 1 : -1),
      vy: 0,
      span: bc.span * (0.75 + Math.random() * 0.45),
      phase: Math.random() * Math.PI * 2,
      flapBoost: 0,
    }))

    // Marine fog / mountain mist bands
    if (type === 'redwoods') {
      this.fogBands = [
        { x: 0.35, y: 0.46, rx: 0.38, ry: 0.085, vx: 0.0045, alpha: 0.24 },
        { x: 0.62, y: 0.54, rx: 0.34, ry: 0.075, vx: 0.0032, alpha: 0.20 },
        { x: 0.22, y: 0.37, rx: 0.30, ry: 0.06, vx: 0.0025, alpha: 0.16 },
        { x: 0.52, y: 0.62, rx: 0.32, ry: 0.07, vx: 0.0038, alpha: 0.16 },
      ]
    } else if (type === 'coast') {
      this.fogBands = [
        { x: 0.72, y: 0.52, rx: 0.32, ry: 0.07, vx: -0.0055, alpha: 0.22 },
        { x: 0.48, y: 0.34, rx: 0.28, ry: 0.06, vx: -0.0035, alpha: 0.15 },
        { x: 0.85, y: 0.68, rx: 0.28, ry: 0.07, vx: -0.006, alpha: 0.18 },
      ]
    } else if (type === 'alpine') {
      this.fogBands = [
        { x: 0.5, y: 0.18, rx: 0.32, ry: 0.055, vx: 0.002, alpha: 0.11 },
      ]
    } else if (type === 'valley') {
      this.fogBands = [
        { x: 0.65, y: 0.39, rx: 0.36, ry: 0.07, vx: 0.0018, alpha: 0.13 },
      ]
    } else {
      this.fogBands = [
        { x: 0.65, y: 0.38, rx: 0.36, ry: 0.055, vx: 0.0025, alpha: 0.10 },
      ]
    }

    // Water shimmer sparkles
    const hasWater = type === 'alpine' || type === 'coast' || type === 'beach'
    this.shimmers = hasWater
      ? Array.from({ length: 42 }, () => {
          if (type === 'alpine') {
            return {
              x: 0.32 + Math.random() * 0.66,
              y: 0.52 + Math.random() * 0.42,
              w: 8 + Math.random() * 24,
              phase: Math.random() * Math.PI * 2,
              speed: 1.2 + Math.random() * 2.0,
            }
          }
          if (type === 'coast') {
            return {
              x: 0.56 + Math.random() * 0.42,
              y: 0.46 + Math.random() * 0.50,
              w: 10 + Math.random() * 26,
              phase: Math.random() * Math.PI * 2,
              speed: 1.5 + Math.random() * 2.2,
            }
          }
          // beach
          return {
            x: 0.42 + Math.random() * 0.56,
            y: 0.48 + Math.random() * 0.48,
            w: 12 + Math.random() * 28,
            phase: Math.random() * Math.PI * 2,
            speed: 1.3 + Math.random() * 2.0,
          }
        })
      : []
  }

  _tick(now) {
    this.rafId = null
    if (!this.reducedMotion) {
      this.invalidate()
      if (now - this.lastTs < 32) return
    }
    const dt = this.reducedMotion ? 0 : Math.min(0.05, (now - this.lastTs) / 1000)
    this.lastTs = now
    this.t += dt
    this._render(dt)
  }

  _weatherLayer(ctx, w, h) {
    if (!this.weather || this.weather === 'Clear') return
    ctx.save()
    ctx.fillStyle = this.weather === 'Fog' ? 'rgba(190,202,212,.21)' : 'rgba(40,54,74,.14)'
    ctx.fillRect(0, 0, w, h)
    if (this.weather === 'Rain' || this.weather === 'Snow') {
      const snow = this.weather === 'Snow'
      ctx.strokeStyle = snow ? '#fff9' : '#daeaff66'
      ctx.lineCap = 'round'
      ctx.lineWidth = snow ? 3 : 1
      ctx.beginPath()
      for (let i = 0; i < 175; i++) {
        const x = (i * 791.3 + this.t * 23) % w
        const y = (i * 233.7 + this.t * (snow ? 44 : 380) * (1 + i % 5 / 10)) % h
        ctx.moveTo(x, y)
        ctx.lineTo(x + (snow ? 0 : 2), y + (snow ? 1 : 12))
      }
      ctx.stroke()
    }
    ctx.restore()
  }

  _render(dt) {
    const ctx = this.ctx
    const w = this.width
    const h = this.height
    ctx.clearRect(0, 0, w, h)

    if (!this.region || !this.timeAtmo) return
    const atmo = this.timeAtmo
    const type = this.region.atmosphere

    // 1. Subtle night sky wash & twinkling stars
    if (atmo.starOpacity > 0.01) {
      const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.55)
      skyGrad.addColorStop(0, `rgba(11, 18, 36, ${(atmo.starOpacity * 0.56).toFixed(3)})`)
      skyGrad.addColorStop(0.65, `rgba(17, 26, 46, ${(atmo.starOpacity * 0.24).toFixed(3)})`)
      skyGrad.addColorStop(1, 'rgba(17, 26, 46, 0)')
      ctx.fillStyle = skyGrad
      ctx.fillRect(0, 0, w, h * 0.55)

      for (const s of this.stars) {
        const twinkle = 0.45 + 0.55 * Math.sin(this.t * s.speed + s.phase)
        const alpha = atmo.starOpacity * twinkle * 0.85
        if (alpha < 0.02) continue
        ctx.fillStyle = `rgba(255, 248, 232, ${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    if (atmo.nightWeight > 0.5) {
      ctx.save()
      ctx.strokeStyle = '#fff3be80'
      ctx.fillStyle = '#fff7dc'
      ctx.beginPath()
      for (const point of this.constellation) ctx.lineTo(point.x * w, point.y * h)
      ctx.stroke()
      for (const point of this.constellation) {
        ctx.beginPath()
        ctx.arc(point.x * w, point.y * h, 2.5, 0, 2 * Math.PI)
        ctx.fill()
      }
      // A brief meteor once every minute or so.
      const phase = (this.t + 51) % 67
      if (phase < 1.4) {
        ctx.globalAlpha = Math.sin(phase * Math.PI / 1.4)
        const x = w * (.31 + phase * .16)
        const y = h * (.05 + phase * .1)
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(x - w * .04, y - h * .025)
        ctx.stroke()
      }
      ctx.restore()
    }

    // 2. Dawn cool rose-blue mist veil OR golden sunset glow
    if (atmo.dawnWeight > 0.02) {
      const dawnGrad = ctx.createLinearGradient(0, 0, 0, h)
      dawnGrad.addColorStop(0, `rgba(232, 184, 178, ${(atmo.dawnWeight * 0.16).toFixed(3)})`)
      dawnGrad.addColorStop(0.5, `rgba(182, 204, 218, ${(atmo.dawnWeight * 0.14).toFixed(3)})`)
      dawnGrad.addColorStop(1, 'rgba(182, 204, 218, 0)')
      ctx.fillStyle = dawnGrad
      ctx.fillRect(0, 0, w, h)
    }

    // 3. Soft diagonal volumetric sunbeams (Mill Valley, Big Sur, Sonoma)
    if (atmo.sunbeamOpacity > 0.04 && (type === 'redwoods' || type === 'coast' || type === 'valley')) {
      ctx.save()
      ctx.globalCompositeOperation = 'screen'
      const beamColor = atmo.goldenWeight > 0.3 ? '255, 214, 146' : '255, 242, 210'
      const beams = [
        { x: 0.72, w: 0.14, angle: 0.48, phase: 0 },
        { x: 0.56, w: 0.11, angle: 0.44, phase: 1.8 },
        { x: 0.84, w: 0.12, angle: 0.52, phase: 3.4 },
      ]
      for (const b of beams) {
        const pulse = 0.72 + 0.28 * Math.sin(this.t * 0.35 + b.phase)
        const a = atmo.sunbeamOpacity * 0.16 * pulse
        ctx.save()
        ctx.translate(b.x * w, -h * 0.08)
        ctx.rotate(b.angle)
        const g = ctx.createLinearGradient(0, 0, 0, h * 0.95)
        g.addColorStop(0, `rgba(${beamColor}, ${a.toFixed(3)})`)
        g.addColorStop(0.65, `rgba(${beamColor}, ${(a * 0.45).toFixed(3)})`)
        g.addColorStop(1, `rgba(${beamColor}, 0)`)
        ctx.fillStyle = g
        ctx.fillRect((-b.w * w) / 2, 0, b.w * w, h * 0.95)
        ctx.restore()
      }
      ctx.restore()
    }

    // 4. Manhattan Beach Sunset "Green Flash" horizon magic during golden/dusk hour!
    if (type === 'beach' && atmo.hour >= 17.0 && atmo.hour <= 20.2) {
      const intensity = Math.sin(((atmo.hour - 17.0) / 3.2) * Math.PI)
      const pulse = 0.65 + 0.35 * Math.sin(this.t * 0.9)
      ctx.save()
      ctx.globalCompositeOperation = 'screen'
      const g = ctx.createRadialGradient(w * 0.86, h * 0.42, 8, w * 0.86, h * 0.42, w * 0.22)
      g.addColorStop(0, `rgba(128, 244, 198, ${(intensity * pulse * 0.26).toFixed(3)})`)
      g.addColorStop(0.45, `rgba(255, 196, 128, ${(intensity * 0.18).toFixed(3)})`)
      g.addColorStop(1, 'rgba(128, 244, 198, 0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)
      ctx.restore()
    }

    // 5. Drifting Marine Fog / Mist ribbons
    const fogTint = atmo.nightWeight > 0.5 ? '176, 196, 222' : '252, 245, 232'
    for (const f of this.fogBands) {
      if (!this.reducedMotion) {
        f.x += f.vx * dt
        if (f.x > 1.35) f.x = -0.35
        if (f.x < -0.35) f.x = 1.35
      }
      const cx = f.x * w
      const cy = (f.y + Math.sin(this.t * 0.25 + f.rx * 10) * 0.008) * h
      const rx = f.rx * w
      const ry = f.ry * h
      const a = f.alpha * atmo.fogOpacity

      ctx.save()
      ctx.translate(cx, cy)
      ctx.scale(1, ry / rx)
      const grad = ctx.createRadialGradient(0, 0, rx * 0.08, 0, 0, rx)
      grad.addColorStop(0, `rgba(${fogTint}, ${a.toFixed(3)})`)
      grad.addColorStop(0.55, `rgba(${fogTint}, ${(a * 0.48).toFixed(3)})`)
      grad.addColorStop(1, `rgba(${fogTint}, 0)`)
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.arc(0, 0, rx, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }

    // 6. Water sunlight / moonlight shimmer facets
    if (this.shimmers.length) {
      ctx.save()
      ctx.globalCompositeOperation = 'screen'
      const shimmerColor = atmo.nightWeight > 0.55 ? '196, 222, 255' : '255, 244, 214'
      for (const s of this.shimmers) {
        const wave = Math.max(0, Math.sin(this.t * s.speed + s.phase))
        const a = Math.pow(wave, 3) * (atmo.nightWeight > 0.55 ? 0.34 : 0.48)
        if (a < 0.03) continue
        const x = s.x * w + Math.sin(this.t * 0.6 + s.phase) * 4
        const y = s.y * h
        ctx.fillStyle = `rgba(${shimmerColor}, ${a.toFixed(3)})`
        ctx.beginPath()
        ctx.ellipse(x, y, s.w * 0.5, 1.4, 0, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.restore()
    }

    this._weatherLayer(ctx, w, h)

    // 7. Gliding California birds (hawks, pelicans, gulls, swallows)
    if (atmo.nightWeight < 0.72) {
      const birdAlpha = (1 - atmo.nightWeight) * 0.62
      ctx.save()
      ctx.strokeStyle = `rgba(38, 34, 30, ${birdAlpha.toFixed(3)})`
      ctx.lineWidth = 1.6
      ctx.lineCap = 'round'
      for (const b of this.birds) {
        if (!this.reducedMotion) {
          b.x += b.vx * dt
          b.y += b.vy * dt
          b.vy *= 0.96
          b.flapBoost *= 0.94
          // Slowly damp startled speed back toward cruising speed
          if (Math.abs(b.vx) > 0.025) b.vx *= 0.985
          if (b.x > 1.08) b.x = -0.08
          if (b.x < -0.08) b.x = 1.08
          if (b.y < 0.08) b.y = 0.14
        }
        const bx = b.x * w
        const by = (b.y + Math.sin(this.t * 0.8 + b.phase) * 0.008) * h
        const flap = Math.sin(this.t * (3.1 + b.flapBoost * 4) + b.phase) * (b.span * 0.24)
        const s = b.span
        ctx.beginPath()
        ctx.moveTo(bx - s, by - flap)
        ctx.quadraticCurveTo(bx - s * 0.45, by - s * 0.28 - flap * 0.4, bx, by)
        ctx.quadraticCurveTo(bx + s * 0.45, by - s * 0.28 - flap * 0.4, bx + s, by - flap)
        ctx.stroke()
      }
      ctx.restore()
    }

    // 8. Floating golden pollen motes (day) & glowing canyon fireflies (dusk/night)
    ctx.save()
    ctx.globalCompositeOperation = 'screen'
    for (const m of this.motes) {
      if (!this.reducedMotion) {
        m.x += (m.vx + Math.sin(this.t * 0.5 + m.phase) * 0.0018) * dt
        m.y += (m.vy + Math.cos(this.t * 0.45 + m.phase) * 0.0015) * dt
        if (m.x > 1.02) m.x = -0.02
        if (m.x < -0.02) m.x = 1.02
        if (m.y > 0.98) m.y = 0.2
        if (m.y < 0.15) m.y = 0.92
      }

      const x = m.x * w
      const y = m.y * h
      const flicker = 0.45 + 0.55 * Math.sin(this.t * 2.1 + m.phase)

      if (atmo.fireflyOpacity > 0.1 && m.firefly) {
        const a = atmo.fireflyOpacity * flicker * 0.85
        const r = m.r * 3.8
        const g = ctx.createRadialGradient(x, y, 0.5, x, y, r)
        g.addColorStop(0, `rgba(255, 232, 148, ${a.toFixed(3)})`)
        g.addColorStop(0.5, `rgba(255, 198, 92, ${(a * 0.35).toFixed(3)})`)
        g.addColorStop(1, 'rgba(255, 198, 92, 0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(x, y, r, 0, Math.PI * 2)
        ctx.fill()
      } else if (atmo.nightWeight < 0.65) {
        const a = (1 - atmo.nightWeight) * flicker * 0.32
        ctx.fillStyle = `rgba(255, 240, 204, ${a.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(x, y, m.r * 0.85, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    ctx.restore()

    // 9. Warm glowing lantern / cabin window / pier lamp haloes at dusk & night!
    if (atmo.lampGlow > 0.03 && this.region.nightLights?.length) {
      ctx.save()
      ctx.globalCompositeOperation = 'screen'
      for (const light of this.region.nightLights) {
        const flicker = 0.92 + 0.08 * Math.sin(this.t * 3.4 + light.x)
        const lx = (light.x / 100) * w
        const ly = (light.y / 100) * h
        const radius = (light.r / 1344) * w * (0.85 + atmo.lampGlow * 0.45) * flicker
        const g = ctx.createRadialGradient(lx, ly, radius * 0.06, lx, ly, radius)
        g.addColorStop(0, light.color)
        g.addColorStop(0.45, light.color.replace(/[\d.]+\)$/, '0.24)'))
        g.addColorStop(1, 'rgba(255, 196, 110, 0)')
        ctx.globalAlpha = atmo.lampGlow * flicker
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(lx, ly, radius, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.restore()
    }
  }
}
