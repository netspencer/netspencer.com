// Only the painted locations are queried. No visitor geolocation.
export async function getWeather(region) {
  const params = new URLSearchParams({
    latitude: region.latitude,
    longitude: region.longitude,
    current: 'weather_code,temperature_2m',
    temperature_unit: 'fahrenheit',
  })
  const response = await fetch('https://api.open-meteo.com/v1/forecast?' + params, {
    signal: AbortSignal.timeout(6000),
    referrerPolicy: 'no-referrer',
  })
  if (!response.ok) throw new Error('Weather unavailable')
  const { current } = await response.json()
  const code = current.weather_code
  if (!Number.isFinite(code) || !Number.isFinite(current.temperature_2m)) throw new Error('Incomplete weather')
  let effect = 'Clear'
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) effect = 'Snow'
  else if (code >= 51) effect = 'Rain'
  else if (code >= 45) effect = 'Fog'
  else if (code >= 2) effect = 'Clouds'
  return { effect, label: Math.round(current.temperature_2m) + '°F · ' + effect }
}
