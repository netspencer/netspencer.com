/**
 * Procedural Web Audio California Soundscape Engine.
 * Synthesizes gentle, organic biome ambience with zero audio file weight:
 * - Mill Valley Canyon: soft redwood wind gusts + sparse distant wind chimes
 * - Big Sur: rhythmic rolling Pacific surf swells + cliff breeze
 * - Lake Tahoe: crisp high-altitude pine air
 * - Sonoma & Napa: warm valley breeze + subtle gentle harmonics
 * - Manhattan Beach: gentle coastal shorebreak + sea air
 * Plus tactile discovery chimes, postcard flip foley, and playable ambient tape chords!
 */

const PROFILES = {
  canyon: { filterType: 'bandpass', baseFreq: 260, q: 0.9, lfoRate: 0.11, lfoDepth: 110, gain: 0.065, subGain: 0.03 },
  surf: { filterType: 'lowpass', baseFreq: 340, q: 0.7, lfoRate: 0.14, lfoDepth: 220, gain: 0.085, subGain: 0.045 },
  alpine: { filterType: 'bandpass', baseFreq: 420, q: 1.2, lfoRate: 0.09, lfoDepth: 140, gain: 0.05, subGain: 0.02 },
  valley: { filterType: 'lowpass', baseFreq: 300, q: 0.6, lfoRate: 0.08, lfoDepth: 90, gain: 0.045, subGain: 0.025 },
  beach: { filterType: 'lowpass', baseFreq: 410, q: 0.65, lfoRate: 0.17, lfoDepth: 230, gain: 0.075, subGain: 0.04 },
}

// Warm California major-9th pentatonic notes (Hz)
const CHIME_SCALE = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33]

export class SoundscapeEngine {
  constructor() {
    this.ctx = null
    this.enabled = false
    this.currentProfile = 'canyon'
    this.masterGain = null
    this.ambientGain = null
    this.filter = null
    this.lfo = null
    this.lfoGain = null
    this.tapeInterval = null
    this.tapePlaying = false
  }

  _init() {
    if (this.ctx) return
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return

    this.ctx = new AudioCtx()
    this.masterGain = this.ctx.createGain()
    this.masterGain.gain.value = 0.0001
    this.masterGain.connect(this.ctx.destination)

    // Generate 4 seconds of warm pink-brown noise buffer
    const sr = this.ctx.sampleRate
    const len = sr * 4
    const buffer = this.ctx.createBuffer(2, len, sr)
    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch)
      let last = 0
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1
        last = (last + 0.035 * white) / 1.035
        data[i] = last * 2.8
      }
    }

    const noise = this.ctx.createBufferSource()
    noise.buffer = buffer
    noise.loop = true

    this.filter = this.ctx.createBiquadFilter()
    this.filter.type = 'bandpass'
    this.filter.frequency.value = 260
    this.filter.Q.value = 0.9

    this.lfo = this.ctx.createOscillator()
    this.lfo.type = 'sine'
    this.lfo.frequency.value = 0.11

    this.lfoGain = this.ctx.createGain()
    this.lfoGain.gain.value = 110

    this.lfo.connect(this.lfoGain)
    this.lfoGain.connect(this.filter.frequency)

    this.ambientGain = this.ctx.createGain()
    this.ambientGain.gain.value = 0.065

    noise.connect(this.filter)
    this.filter.connect(this.ambientGain)
    this.ambientGain.connect(this.masterGain)

    noise.start()
    this.lfo.start()
  }

  toggle() {
    this._init()
    if (!this.ctx) return false
    if (this.ctx.state === 'suspended') this.ctx.resume()

    this.enabled = !this.enabled
    const now = this.ctx.currentTime
    this.masterGain.gain.cancelScheduledValues(now)
    this.masterGain.gain.setTargetAtTime(this.enabled ? 0.9 : 0.0001, now, 0.35)

    if (this.enabled) {
      this.setProfile(this.currentProfile)
      this.playChime(2)
    } else {
      this.stopTape()
    }
    return this.enabled
  }

  ensureActiveForToy() {
    this._init()
    if (!this.ctx) return
    if (this.ctx.state === 'suspended') this.ctx.resume()
    if (!this.enabled) {
      this.enabled = true
      const now = this.ctx.currentTime
      this.masterGain.gain.setTargetAtTime(0.9, now, 0.25)
      this.setProfile(this.currentProfile)
    }
  }

  setProfile(profileName) {
    this.currentProfile = profileName
    if (!this.ctx || !this.filter) return
    const p = PROFILES[profileName] || PROFILES.canyon
    const now = this.ctx.currentTime
    this.filter.type = p.filterType
    this.filter.frequency.setTargetAtTime(p.baseFreq, now, 0.6)
    this.filter.Q.setTargetAtTime(p.q, now, 0.6)
    this.lfo.frequency.setTargetAtTime(p.lfoRate, now, 0.6)
    this.lfoGain.gain.setTargetAtTime(p.lfoDepth, now, 0.6)
    this.ambientGain.gain.setTargetAtTime(p.gain, now, 0.6)
  }

  playChime(index = null) {
    if (!this.enabled || !this.ctx) return
    const now = this.ctx.currentTime
    const freq =
      index !== null
        ? CHIME_SCALE[index % CHIME_SCALE.length]
        : CHIME_SCALE[Math.floor(Math.random() * CHIME_SCALE.length)]

    const osc = this.ctx.createOscillator()
    const overtone = this.ctx.createOscillator()
    const gain = this.ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, now)
    overtone.type = 'triangle'
    overtone.frequency.setValueAtTime(freq * 2, now)

    const overGain = this.ctx.createGain()
    overGain.gain.value = 0.14

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(0.065, now + 0.03)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.6)

    osc.connect(gain)
    overtone.connect(overGain)
    overGain.connect(gain)
    gain.connect(this.masterGain)

    osc.start(now)
    overtone.start(now)
    osc.stop(now + 1.7)
    overtone.stop(now + 1.7)
  }

  playTone(freq, duration = 1.9) {
    this.ensureActiveForToy()
    if (!this.ctx) return
    const now = this.ctx.currentTime
    const osc = this.ctx.createOscillator()
    const osc2 = this.ctx.createOscillator()
    const gain = this.ctx.createGain()
    const lp = this.ctx.createBiquadFilter()

    osc.type = 'triangle'
    osc.frequency.setValueAtTime(freq, now)
    osc2.type = 'sine'
    osc2.frequency.setValueAtTime(freq * 1.498, now) // warm fifth

    lp.type = 'lowpass'
    lp.frequency.setValueAtTime(920, now)

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.18)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

    osc.connect(lp)
    osc2.connect(lp)
    lp.connect(gain)
    gain.connect(this.masterGain)

    osc.start(now)
    osc2.start(now)
    osc.stop(now + duration + 0.1)
    osc2.stop(now + duration + 0.1)
  }

  toggleTape() {
    if (this.tapePlaying) {
      this.stopTape()
      return false
    }
    this.ensureActiveForToy()
    this.tapePlaying = true
    const chords = [
      [220.0, 277.18, 329.63, 415.3], // Amaj7
      [196.0, 246.94, 293.66, 369.99], // Gmaj7
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [146.83, 220.0, 261.63, 329.63], // Dm9
    ]
    let step = 0
    const playChord = () => {
      if (!this.tapePlaying || !this.ctx) return
      const chord = chords[step % chords.length]
      chord.forEach((f, idx) => {
        setTimeout(() => {
          if (this.tapePlaying) this.playTone(f, 3.2)
        }, idx * 140)
      })
      step++
    }
    playChord()
    this.tapeInterval = setInterval(playChord, 3400)
    return true
  }

  stopTape() {
    this.tapePlaying = false
    if (this.tapeInterval) {
      clearInterval(this.tapeInterval)
      this.tapeInterval = null
    }
  }
}
