import 'server-only'
import {
  dailyId,
  isoHour,
  parseContributions,
  type Contributions
} from './parse.ts'
import { parisNow } from './time.ts'

export type Repo = {
  name: string
  url: string
  description: string | null
  language: string | null
  pushedAt: string
}

export type Live = {
  generatedAt: string
  weather: {
    temp: number
    code: number
    sunrise: number
    sunset: number
  } | null
  pokemon: {
    id: number
    fr: string
    en: string
    types: string[]
    sprite: string
    species: number
  } | null
  tcgSets: number | null
  online: { pokezoo: boolean; watchanything: boolean }
  repos: Repo[] | null
  contributions: Contributions | null
}

const MINUTE = 60
const HOUR = 60 * MINUTE

function get(url: string, revalidate: number, init: RequestInit = {}) {
  return fetch(url, {
    ...init,
    headers: { 'User-Agent': 'homepage', ...init.headers },
    signal: AbortSignal.timeout(7000),
    next: { revalidate }
  })
}

async function json(url: string, revalidate: number) {
  const res = await get(url, revalidate)
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  return res.json()
}

/** Une source en panne donne `null` : la page masque ce bloc, elle n'invente rien. */
async function safe<T>(name: string, run: () => Promise<T>): Promise<T | null> {
  try {
    return await run()
  } catch (error) {
    console.warn(
      `[live] ${name}:`,
      error instanceof Error ? error.message : error
    )
    return null
  }
}

async function weather() {
  const d = await json(
    'https://api.open-meteo.com/v1/forecast?latitude=48.8566&longitude=2.3522&current=temperature_2m,weather_code&daily=sunrise,sunset&timezone=Europe%2FParis&forecast_days=1',
    10 * MINUTE
  )
  const sunrise = isoHour(d.daily.sunrise[0])
  const sunset = isoHour(d.daily.sunset[0])
  const temp = d.current.temperature_2m
  if (sunrise === null || sunset === null || typeof temp !== 'number')
    throw new Error('unexpected answer')
  return { temp, code: Number(d.current.weather_code), sunrise, sunset }
}

async function pokemon() {
  const api = 'https://pokeapi.co/api/v2'
  const { count } = await json(`${api}/pokemon-species?limit=1`, 24 * HOUR)
  const id = dailyId(parisNow().day, count)
  const [species, details] = await Promise.all([
    json(`${api}/pokemon-species/${id}`, 24 * HOUR),
    json(`${api}/pokemon/${id}`, 24 * HOUR)
  ])
  const name = (lang: string): string =>
    species.names.find(
      (n: { language: { name: string } }) => n.language.name === lang
    )?.name ?? species.name
  return {
    id,
    fr: name('fr'),
    en: name('en'),
    types: details.types.map(
      (t: { type: { name: string } }) => t.type.name
    ) as string[],
    sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
    species: count as number
  }
}

async function tcgSets() {
  const sets = await json('https://api.tcgdex.net/v2/fr/sets', 24 * HOUR)
  if (!Array.isArray(sets) || !sets.length) throw new Error('unexpected answer')
  return sets.length
}

async function isOnline(url: string, method: 'GET' | 'HEAD') {
  const res = await safe(url, () => get(url, 5 * MINUTE, { method }))
  return res !== null && res.status < 500
}

// Dépôts publics à ne pas mettre en avant : ce site et la page de profil.
const HIDDEN = new Set(['ypariset-homepage', 'ypariset', 'sms-bomber'])

async function repos(): Promise<Repo[]> {
  const list = await json(
    'https://api.github.com/users/ypariset/repos?per_page=100&sort=pushed',
    HOUR
  )
  const yearAgo = Date.now() - 365 * 864e5
  return list
    .filter(
      (r: {
        fork: boolean
        archived: boolean
        disabled: boolean
        name: string
        pushed_at: string
      }) =>
        !r.fork &&
        !r.archived &&
        !r.disabled &&
        !HIDDEN.has(r.name.toLowerCase()) &&
        Date.parse(r.pushed_at) > yearAgo
    )
    .slice(0, 6)
    .map((r: Record<string, string | null>) => ({
      name: r.name,
      url: r.html_url,
      description: r.description,
      language: r.language,
      pushedAt: r.pushed_at
    }))
}

async function contributions() {
  const res = await get('https://github.com/users/ypariset/contributions', HOUR)
  const data = res.ok ? parseContributions(await res.text()) : null
  if (!data) throw new Error(`calendar unreadable (${res.status})`)
  return data
}

export async function getLive(): Promise<Live> {
  const [w, p, t, pokezoo, watchanything, r, c] = await Promise.all([
    safe('weather', weather),
    safe('pokemon', pokemon),
    safe('tcg', tcgSets),
    isOnline('https://pokezoo.fr/dex', 'HEAD'),
    isOnline('https://go.watchanything.app/health', 'GET'),
    safe('repos', repos),
    safe('contributions', contributions)
  ])
  return {
    generatedAt: new Date().toISOString(),
    weather: w,
    pokemon: p,
    tcgSets: t,
    online: { pokezoo, watchanything },
    repos: r,
    contributions: c
  }
}
