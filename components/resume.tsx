'use client'

import { QRCodeSVG } from 'qrcode.react'
import { useEffect, useRef } from 'react'
import { SITE, type Content } from '@/lib/content'

const RADIUS = 152

export default function Resume({ t }: { t: Content }) {
  const section = useRef<HTMLElement>(null)
  const lens = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const root = section.current!
    const link = frame.current!
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const at = { x: 0, y: 0, vx: 0, vy: 0 }
    const goal = { x: 0, y: 0 }
    let raf = 0
    let last = 0

    const paint = () => {
      lens.current!.style.transform = `translate(${at.x}px, ${at.y}px)`
      const code = link.querySelector('svg')!.getBoundingClientRect()
      const box = root.getBoundingClientRect()
      link.style.setProperty('--x', `${at.x + box.left - code.left}px`)
      link.style.setProperty('--y', `${at.y + box.top - code.top}px`)
    }
    // Ressort, comme sur la première version du site.
    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.032)
      last = now
      for (let i = 0; i < 4; i++) {
        at.vx += ((goal.x - at.x) * 420 - at.vx * 28) * (dt / 4)
        at.vy += ((goal.y - at.y) * 420 - at.vy * 28) * (dt / 4)
        at.x += at.vx * (dt / 4)
        at.y += at.vy * (dt / 4)
      }
      const moving =
        Math.abs(goal.x - at.x) + Math.abs(goal.y - at.y) > 0.3 ||
        Math.abs(at.vx) + Math.abs(at.vy) > 2
      if (!moving) Object.assign(at, goal)
      paint()
      raf = moving ? requestAnimationFrame(step) : 0
    }
    const show = (on: boolean) => {
      root.dataset.on = String(on)
      link.style.setProperty('--r', on ? `${RADIUS}px` : '0px')
    }
    const aim = (x: number, y: number) => {
      Object.assign(goal, { x, y })
      if (root.dataset.on !== 'true' || still) {
        Object.assign(at, goal, { vx: 0, vy: 0 })
        paint()
      }
      show(true)
      if (!raf && !still) {
        last = performance.now()
        raf = requestAnimationFrame(step)
      }
    }
    // Sur le cadre, le disque se centre pour que le code soit lisible en entier.
    const follow = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      const box = root.getBoundingClientRect()
      const f = link.getBoundingClientRect()
      const inside = link.contains(e.target as Node)
      aim(
        (inside ? f.left + f.width / 2 : e.clientX) - box.left,
        (inside ? f.top + f.height / 2 : e.clientY) - box.top
      )
    }
    const leave = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') show(false)
    }
    // Au doigt : la première touche révèle le code, la suivante ouvre le CV.
    const tap = (e: MouseEvent) => {
      if (root.dataset.on === 'true' || !matchMedia('(hover: none)').matches)
        return
      e.preventDefault()
      const box = root.getBoundingClientRect()
      const f = link.getBoundingClientRect()
      aim(f.left + f.width / 2 - box.left, f.top + f.height / 2 - box.top)
    }
    root.addEventListener('pointermove', follow)
    root.addEventListener('pointerleave', leave)
    link.addEventListener('click', tap)
    return () => {
      cancelAnimationFrame(raf)
      root.removeEventListener('pointermove', follow)
      root.removeEventListener('pointerleave', leave)
      link.removeEventListener('click', tap)
    }
  }, [])

  return (
    <section className="resume" id="cv" ref={section}>
      <h2>{t.cv.title}</h2>
      <p className="mouse">{t.cv.text}</p>
      <p className="touch">{t.cv.touch}</p>
      <a className="scan" href="/cv" ref={frame} aria-label={t.cv.qr}>
        <QRCodeSVG
          value={`${SITE}/cv`}
          level="M"
          marginSize={2}
          fgColor="#0e1a33"
          aria-hidden="true"
        />
      </a>
      <a className="button" href="/cv" download="CV-Yoann-Pariset.pdf">
        {t.cv.button}
      </a>
      <div className="lens" ref={lens} aria-hidden="true" />
    </section>
  )
}
