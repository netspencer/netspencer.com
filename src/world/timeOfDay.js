/**
 * Live California Pacific Time & continuous lighting engine.
 * Computes smooth visual grades, fog warmth, sunbeam strength, starlight,
 * and cabin/pier lamp glow for any hour (0..24).
 */

export function getCaliforniaTime() {
  const now = new Date()
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZoneName: 'short',
  }).formatToParts(now)

  const hour24 = Number(
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Los_Angeles',
      hour: 'numeric',
      hour12: false,
    }).format(now)
  ) % 24

  const minute = Number(
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Los_Angeles',
      minute: 'numeric',
    }).format(now)
  )

  const h = parts.find((p) => p.type === 'hour')?.value || '12'
  const m = parts.find((p) => p.type === 'minute')?.value || '00'
  const dp = parts.find((p) => p.type === 'dayPeriod')?.value || 'PM'
  const tz = parts.find((p) => p.type === 'timeZoneName')?.value || 'PT'

  return {
    decimalHour: hour24 + minute / 60,
    formatted: `${h}:${m} ${dp} ${tz}`,
  }
}

export function formatHour(decimalHour) {
  const normalized = ((decimalHour % 24) + 24) % 24
  const h24 = Math.floor(normalized)
  const mins = Math.floor((normalized - h24) * 60)
  const period = h24 >= 12 ? 'PM' : 'AM'
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12
  return `${h12}:${String(mins).padStart(2, '0')} ${period} PT`
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v))
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

/**
 * Given a decimal hour (0..24), returns atmospheric visual parameters
 * so our golden-hour gouache paintings gracefully transform across the entire
 * California day without ever becoming muddy or illegible.
 */
export function getTimeAtmosphere(hour) {
  const h = ((hour % 24) + 24) % 24

  // Phase weights
  const nightWeight =
    h < 5.5
      ? 1
      : h < 7.5
        ? 1 - smoothstep(5.5, 7.5, h)
        : h > 20.5
          ? 1
          : h > 18.5
            ? smoothstep(18.5, 20.5, h)
            : 0

  const dawnWeight =
    h >= 5.2 && h <= 9.2
      ? Math.sin(((h - 5.2) / 4.0) * Math.PI)
      : 0

  const goldenWeight =
    h >= 15.8 && h <= 19.6
      ? Math.sin(((h - 15.8) / 3.8) * Math.PI)
      : 0

  const dayWeight =
    h >= 8.5 && h <= 16.5
      ? Math.min(smoothstep(8.5, 10.5, h), 1 - smoothstep(15.0, 16.8, h))
      : 0

  let label = 'Golden Hour'
  let phase = 'golden'
  if (h >= 5.5 && h < 8.5) {
    label = 'Morning Marine Layer'
    phase = 'dawn'
  } else if (h >= 8.5 && h < 15.8) {
    label = 'California Sun'
    phase = 'day'
  } else if (h >= 15.8 && h < 19.4) {
    label = 'Golden Hour'
    phase = 'golden'
  } else if (h >= 19.4 && h < 21.0) {
    label = 'Pacific Dusk'
    phase = 'dusk'
  } else {
    label = 'Starlight'
    phase = 'night'
  }

  // Filter tuning tailored specifically for warm golden-hour paintings:
  // - Golden hour (~17:30): natural painting (brightness 1.0, sat 1.04)
  // - Midday: crisper, slightly cooler highlights, higher clarity
  // - Dawn: misty rose-blue cool morning veil
  // - Night: deep moonlit redwood blue-indigo, keeping brushwork legible + lantern glow!
  const brightness =
    1.0 -
    nightWeight * 0.44 -
    dawnWeight * 0.08 +
    dayWeight * 0.05

  const contrast =
    1.0 +
    nightWeight * 0.14 +
    dayWeight * 0.04 -
    dawnWeight * 0.05

  const saturate =
    1.03 -
    nightWeight * 0.24 -
    dawnWeight * 0.1 +
    goldenWeight * 0.08

  const hueRotate =
    -nightWeight * 16 -
    dawnWeight * 7 +
    dayWeight * 4

  return {
    hour: h,
    label,
    phase,
    isDuskOrNight: h >= 17.0 || h < 6.0,
    nightWeight,
    dawnWeight,
    goldenWeight,
    dayWeight,
    filter: `brightness(${brightness.toFixed(3)}) contrast(${contrast.toFixed(3)}) saturate(${saturate.toFixed(3)}) hue-rotate(${hueRotate.toFixed(1)}deg)`,
    fogOpacity: 0.25 + dawnWeight * 0.45 + nightWeight * 0.15,
    sunbeamOpacity: 0.12 + goldenWeight * 0.52 + dayWeight * 0.22 - nightWeight * 0.12,
    starOpacity: smoothstep(0.28, 0.85, nightWeight),
    lampGlow: smoothstep(0.12, 0.78, nightWeight + goldenWeight * 0.25),
    fireflyOpacity: smoothstep(0.35, 0.9, nightWeight + goldenWeight * 0.15),
  }
}

export const TIME_PRESETS = [
  { id: 'dawn', label: 'Dawn', hour: 6.75 },
  { id: 'day', label: 'Midday', hour: 12.5 },
  { id: 'golden', label: 'Golden', hour: 17.5 },
  { id: 'night', label: 'Night', hour: 21.75 },
]
