export type Phase = 'dawn' | 'day' | 'dusk' | 'night'

const parisFormat = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Paris',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23'
})

/** Date (AAAA-MM-JJ) et heure décimale à Paris. */
export function parisNow(date = new Date()) {
  const p = Object.fromEntries(
    parisFormat.formatToParts(date).map(x => [x.type, x.value])
  )
  return {
    day: `${p.year}-${p.month}-${p.day}`,
    hour: Number(p.hour) + Number(p.minute) / 60
  }
}

/** Lever et coucher approximatifs à Paris, si la météo est indisponible. */
export function approxSun(day: string) {
  const start = Date.UTC(Number(day.slice(0, 4)), 0, 0)
  const n = (Date.parse(day) - start) / 864e5
  const swing = Math.cos(((n + 10) / 365) * 2 * Math.PI) // 1 en hiver, -1 en été
  const summer = swing < 0.25 ? 1 : 0
  return {
    sunrise: 6.35 + 2.0 * swing + summer * 0.9,
    sunset: 18.9 - 2.0 * swing + summer * 0.9
  }
}

export function phaseOf(hour: number, sunrise: number, sunset: number): Phase {
  if (hour < sunrise - 0.8 || hour > sunset + 0.9) return 'night'
  if (hour < sunrise + 1) return 'dawn'
  if (hour > sunset - 1.2) return 'dusk'
  return 'day'
}

export function clock(hour: number) {
  const m = Math.round(hour * 60) % 1440
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
}
