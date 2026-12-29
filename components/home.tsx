'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import {
  AVATAR,
  EMAIL,
  GITHUB,
  typeName,
  weatherName,
  type Content,
  type Lang
} from '@/lib/content'
import type { Live } from '@/lib/live'
import { FlagEn, FlagFr, Stack } from './icons'
import Resume from './resume'
import { approxSun, clock, parisNow, phaseOf } from '@/lib/time'
import type { createIsland, Spot } from '@/scenes/island'
import type { createRoom } from '@/scenes/room'

type Text = { t: Content; lang: Lang }
type WithLive = Text & { live: Live }

const reducedMotion = () =>
  matchMedia('(prefers-reduced-motion: reduce)').matches

/** Données serveur au premier affichage, puis rafraîchies tant que l'onglet est visible. */
function useLive(initial: Live) {
  const [live, setLive] = useState(initial)
  useEffect(() => {
    let last = 0
    const load = async () => {
      if (document.hidden || Date.now() - last < 60_000) return
      last = Date.now()
      try {
        const res = await fetch('/api/live')
        if (res.ok) setLive(await res.json())
      } catch {
        // Hors ligne : on garde les dernières données connues.
      }
    }
    load()
    const id = setInterval(load, 300_000)
    document.addEventListener('visibilitychange', load)
    return () => {
      clearInterval(id)
      document.removeEventListener('visibilitychange', load)
    }
  }, [])
  return live
}

/** Heure de Paris, ou `null` avant l'hydratation. */
function useParis() {
  const [now, setNow] = useState<ReturnType<typeof parisNow> | null>(null)
  useEffect(() => {
    const tick = () => setNow(parisNow())
    tick()
    const id = setInterval(tick, 10_000)
    return () => clearInterval(id)
  }, [])
  return now
}

export default function Home({ lang, t, initial }: Text & { initial: Live }) {
  const live = useLive(initial)
  const paris = useParis()
  const [preview, setPreview] = useState<number | null>(null)

  const hour = preview ?? paris?.hour ?? null
  const { sunrise, sunset } =
    live.weather ?? approxSun(paris?.day ?? live.generatedAt.slice(0, 10))
  const phase = hour === null ? null : phaseOf(hour, sunrise, sunset)

  useEffect(() => {
    if (phase) document.documentElement.dataset.phase = phase
  }, [phase])

  return (
    <>
      <a className="skip" href="#projets">
        {t.skip}
      </a>
      <header className="top">
        <a className="name" href="#haut">
          <span className="logo" aria-hidden="true" />
          Yoann Pariset
        </a>
        <nav>
          <a href="#projets">{t.nav.projects}</a>
          <a href="#activite">{t.nav.activity}</a>
          <a href="#parcours">{t.nav.path}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>
        <a className="github" href={GITHUB} aria-label="GitHub" title="GitHub">
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
            />
          </svg>
        </a>
        <div className="lang" role="group" aria-label={t.language}>
          <a
            href="/fr"
            hrefLang="fr"
            lang="fr"
            aria-label="Français"
            title="Français"
            aria-current={lang === 'fr' ? 'page' : undefined}
          >
            <FlagFr />
          </a>
          <a
            href="/en"
            hrefLang="en"
            lang="en"
            aria-label="English"
            title="English"
            aria-current={lang === 'en' ? 'page' : undefined}
          >
            <FlagEn />
          </a>
        </div>
      </header>

      <main id="haut">
        <section className="hero">
          <div className="stars" aria-hidden="true" />
          <div className="intro">
            <h1>
              Yoann <br />
              Pariset
            </h1>
            <p className="lead">{t.hero.lead}</p>
            <p className="hint">{t.hero.hint}</p>
          </div>
          <Island
            t={t}
            hour={hour}
            sunrise={sunrise}
            sunset={sunset}
            code={live.weather?.code ?? 1}
          />
          <div className="dial">
            <p>
              {preview === null ? t.time.live : t.time.preview}{' '}
              <strong>{hour === null ? '--:--' : clock(hour)}</strong>
              <span className="weather">
                {live.weather ? (
                  <a href="https://open-meteo.com/" title="Open-Meteo">
                    {`${Math.round(live.weather.temp)} °C, ${weatherName(live.weather.code, lang)}`}
                  </a>
                ) : (
                  t.time.noWeather
                )}
              </span>
            </p>
            <input
              type="range"
              min={0}
              max={1435}
              step={5}
              value={Math.round((hour ?? 12) * 60)}
              onChange={e => setPreview(Number(e.target.value) / 60)}
              aria-label={t.time.slider}
              aria-valuetext={clock(hour ?? 12)}
            />
            <button
              type="button"
              disabled={preview === null}
              onClick={() => setPreview(null)}
            >
              {t.time.back}
            </button>
          </div>
        </section>

        <div id="projets">
          <Pokezoo t={t} lang={lang} live={live} />
          <Watch t={t} lang={lang} live={live} />
          <Villa t={t} night={phase === 'night' || phase === 'dusk'} />
        </div>
        <Activity t={t} lang={lang} live={live} />
        <Path t={t} />
        <Resume t={t} />

        <section className="contact" id="contact">
          <h2>{t.contact.title}</h2>
          <p>{t.contact.text}</p>
          <a className="mail" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </section>
      </main>

      <footer>
        <p>
          {t.footer.updated} <Refreshed at={live.generatedAt} />
        </p>
      </footer>
    </>
  )
}

function Refreshed({ at }: { at: string }) {
  return <time dateTime={at}>{clock(parisNow(new Date(at)).hour)}</time>
}

function Island({
  t,
  hour,
  sunrise,
  sunset,
  code
}: {
  t: Content
  hour: number | null
  sunrise: number
  sunset: number
  code: number
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const labels = useRef<Partial<Record<Spot, HTMLAnchorElement | null>>>({})
  const [scene, setScene] = useState<ReturnType<typeof createIsland> | null>(
    null
  )

  useEffect(() => {
    let gone = false
    let made: ReturnType<typeof createIsland> | undefined
    import('@/scenes/island')
      .then(({ createIsland }) => {
        if (gone || !canvas.current) return
        made = createIsland(canvas.current, reducedMotion(), positions => {
          for (const [key, p] of Object.entries(positions)) {
            const el = labels.current[key as Spot]
            if (!el) continue
            el.style.transform = `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) translate(-50%, -100%)`
            el.dataset.behind = String(p.behind)
          }
        })
        setScene(made)
      })
      // Sans WebGL, la page reste complète : seuls l'île et ses étiquettes manquent.
      .catch(error => console.warn('island', error))
    return () => {
      gone = true
      made?.dispose()
    }
  }, [])

  useEffect(() => {
    if (scene && hour !== null) scene.setTime(hour, sunrise, sunset)
  }, [scene, hour, sunrise, sunset])
  useEffect(() => scene?.setWeather(code), [scene, code])

  const spots: [Spot, string][] = [
    ['watchanything', t.watch.title],
    ['pokezoo', t.pokezoo.title],
    ['villa', t.villa.title]
  ]
  return (
    <div className="island" data-ready={scene !== null}>
      <canvas ref={canvas} role="img" aria-label={t.hero.island} />
      {spots.map(([id, name]) => (
        <a
          key={id}
          href={`#${id}`}
          ref={el => {
            labels.current[id] = el
          }}
        >
          {name}
        </a>
      ))}
    </div>
  )
}

function Status({ t, online }: { t: Content; online: boolean }) {
  return (
    <span className="status" data-online={online}>
      {online ? t.online : t.offline}
    </span>
  )
}

function Pokezoo({ t, lang, live }: WithLive) {
  const p = live.pokemon
  const name = p?.[lang]
  return (
    <section className="project zoo" id="pokezoo">
      <div className="about">
        <h2>{t.pokezoo.title}</h2>
        <p>{t.pokezoo.text}</p>
        <Stack of={['Next.js', 'React', 'Chakra UI', 'TCGdex']} />
        <p className="actions">
          <a className="button" href="https://pokezoo.fr">
            {t.pokezoo.open}
          </a>
          <Status t={t} online={live.online.pokezoo} />
        </p>
      </div>
      <div className="demo today">
        {p && name ? (
          <>
            <span className="number" aria-hidden="true">
              {String(p.id).padStart(4, '0')}
            </span>
            <Image
              src={p.sprite}
              alt={name}
              width={475}
              height={475}
              sizes="(max-width: 800px) 70vw, 380px"
            />
            <div className="plate">
              <p>{t.pokezoo.today}</p>
              <h3>{name}</h3>
              <ul className="types">
                {p.types.map(type => (
                  <li key={type} data-type={type}>
                    {typeName(type, lang)}
                  </li>
                ))}
              </ul>
              <a href={`https://pokezoo.fr/dex/${p.id}`}>
                {t.pokezoo.see} {name}
              </a>
            </div>
          </>
        ) : (
          <p className="missing">{t.pokezoo.missing}</p>
        )}
        <dl>
          {p && (
            <div>
              <dt>{t.pokezoo.species}</dt>
              <dd>{p.species.toLocaleString(lang)}</dd>
            </div>
          )}
          {live.tcgSets && (
            <div>
              <dt>{t.pokezoo.sets}</dt>
              <dd>{live.tcgSets}</dd>
            </div>
          )}
        </dl>
      </div>
    </section>
  )
}

function Watch({ t, lang, live }: WithLive) {
  const temp = live.weather?.temp
  const [limit, setLimit] = useState<number | null>(null)
  const value = limit ?? Math.floor(temp ?? 0) - 3
  const met = temp !== undefined && temp < value
  return (
    <section className="project watch" id="watchanything">
      <div className="demo engine" data-met={met}>
        {temp === undefined ? (
          <p className="missing">{t.watch.missing}</p>
        ) : (
          <>
            <h3>{t.watch.demo}</h3>
            <label>
              <span>
                {t.watch.when} <output>{value} °C</output>
              </span>
              <input
                type="range"
                min={Math.floor(temp) - 10}
                max={Math.ceil(temp) + 10}
                value={value}
                onChange={e => setLimit(Number(e.target.value))}
              />
            </label>
            <p className="reading">
              {t.watch.now} <strong>{temp.toLocaleString(lang)} °C</strong>
            </p>
            <p className="verdict" role="status">
              <strong>{met ? t.watch.yes : t.watch.no}</strong>
              {met ? t.watch.fired : t.watch.waiting}
            </p>
            <p className="note">{t.watch.note}</p>
          </>
        )}
      </div>
      <div className="about">
        <h2>{t.watch.title}</h2>
        <p>{t.watch.text}</p>
        <Stack of={['Java', 'Spring Boot', 'React', 'PostgreSQL']} />
        <p className="actions">
          <a className="button" href="https://go.watchanything.app">
            {t.watch.open}
          </a>
          <Status t={t} online={live.online.watchanything} />
          <span className="tag">{t.watch.alpha}</span>
        </p>
      </div>
    </section>
  )
}

const WALLS = ['#2f6f6a', '#c4694a', '#2c3e6b', '#d9a13b']

function Villa({ t, night }: { t: Content; night: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [room, setRoom] = useState<ReturnType<typeof createRoom> | null>(null)
  const [wall, setWall] = useState(0)
  const [layout, setLayout] = useState(0)

  useEffect(() => {
    let gone = false
    let made: ReturnType<typeof createRoom> | undefined
    // La pièce ne se charge qu'à l'approche de la section.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        near.disconnect()
        import('@/scenes/room')
          .then(({ createRoom }) => {
            if (gone || !canvas.current) return
            made = createRoom(canvas.current, reducedMotion())
            setRoom(made)
          })
          .catch(error => console.warn('room', error))
      },
      { rootMargin: '600px' }
    )
    if (canvas.current) near.observe(canvas.current)
    return () => {
      gone = true
      near.disconnect()
      made?.dispose()
    }
  }, [])
  useEffect(() => room?.setNight(night), [room, night])
  useEffect(() => room?.setWall(WALLS[wall]), [room, wall])
  useEffect(() => room?.setLayout(layout), [room, layout])

  return (
    <section className="project villa" id="villa">
      <div className="about">
        <h2>{t.villa.title}</h2>
        <p>{t.villa.text}</p>
        <Stack of={['WebGL', 'Blender', 'JavaScript']} />
        <p className="actions">
          <span className="tag">{t.villa.access}</span>
        </p>
      </div>
      <div className="room">
        <canvas ref={canvas} role="img" aria-label={t.villa.canvas} />
        <div className="tools">
          <fieldset className="swatches">
            <legend>{t.villa.wall}</legend>
            {WALLS.map((color, i) => (
              <label key={color} title={t.villa.colors[i]}>
                <input
                  type="radio"
                  name="wall"
                  checked={wall === i}
                  onChange={() => setWall(i)}
                  aria-label={t.villa.colors[i]}
                />
                <span style={{ background: color }} />
              </label>
            ))}
          </fieldset>
          <fieldset className="choices">
            <legend>{t.villa.layout}</legend>
            {t.villa.layouts.map((name, i) => (
              <label key={name}>
                <input
                  type="radio"
                  name="layout"
                  checked={layout === i}
                  onChange={() => setLayout(i)}
                />
                <span>{name}</span>
              </label>
            ))}
          </fieldset>
        </div>
        <p className="note">{t.villa.privacy}</p>
      </div>
    </section>
  )
}

function Activity({ t, lang, live }: WithLive) {
  const c = live.contributions
  const date = new Intl.DateTimeFormat(lang, {
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Paris'
  })
  const weekday = (day: string) => new Date(day).getUTCDay()
  return (
    <section className="activity" id="activite">
      <h2>{t.activity.title}</h2>
      {!c && !live.repos && <p className="missing">{t.activity.missing}</p>}
      {c && (
        <div className="year">
          <p>
            <strong>{c.total.toLocaleString(lang)}</strong> {t.activity.total}
          </p>
          <div className="calendar" role="img" aria-label={t.activity.calendar}>
            {c.days.slice(-140).map((d, i) => (
              <i
                key={d.date}
                data-level={d.level}
                title={d.date}
                style={i ? undefined : { gridRowStart: weekday(d.date) + 1 }}
              />
            ))}
          </div>
        </div>
      )}
      {live.repos && live.repos.length > 0 && (
        <div className="repos">
          <h3>{t.activity.repos}</h3>
          <ul>
            {live.repos.map(r => (
              <li key={r.name}>
                <a href={r.url}>{r.name}</a>
                <span>{r.language}</span>
                <time dateTime={r.pushedAt}>
                  {date.format(new Date(r.pushedAt))}
                </time>
              </li>
            ))}
          </ul>
        </div>
      )}
      <p>
        <a href={GITHUB}>{t.activity.profile}</a>
      </p>
    </section>
  )
}

function Path({ t }: { t: Content }) {
  return (
    <section className="path" id="parcours">
      <div className="me">
        <h2>{t.path.title}</h2>
        <Image
          src={AVATAR}
          alt={t.path.photo}
          width={420}
          height={420}
          sizes="240px"
        />
        <p>{t.path.intro}</p>
      </div>
      <div className="groups">
        {t.path.groups.map(group => (
          <div key={group.name}>
            <h3>{group.name}</h3>
            <ol>
              {group.steps.map(([dates, title, place, text]) => (
                <li key={title}>
                  <span>{dates}</span>
                  <div>
                    <h4>{title}</h4>
                    <p className="place">{place}</p>
                    {text && <p>{text}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  )
}
