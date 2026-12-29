export type Contributions = {
  total: number
  days: { date: string; level: number }[]
}

/** Lit le calendrier public de GitHub (fragment HTML servi sans jeton). */
export function parseContributions(html: string): Contributions | null {
  const days: Contributions['days'] = []
  for (const [tag] of html.matchAll(/<td\b[^>]*\bdata-date="[^>]*>/g)) {
    const date = /data-date="(\d{4}-\d{2}-\d{2})"/.exec(tag)?.[1]
    const level = /data-level="([0-4])"/.exec(tag)?.[1]
    if (date && level) days.push({ date, level: Number(level) })
  }
  const total = /([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/.exec(
    html
  )?.[1]
  if (!days.length || !total) return null
  days.sort((a, b) => a.date.localeCompare(b.date))
  return { total: Number(total.replaceAll(',', '')), days }
}

/** Un numéro de Pokédex par jour ; 137 est premier avec la taille du Pokédex. */
export function dailyId(day: string, count: number) {
  return ((Math.floor(Date.parse(day) / 864e5) * 137) % count) + 1
}

/** « 2026-12-29T08:43 » → 8,72 */
export function isoHour(iso: string) {
  const m = /T(\d{2}):(\d{2})/.exec(iso)
  return m ? Number(m[1]) + Number(m[2]) / 60 : null
}
