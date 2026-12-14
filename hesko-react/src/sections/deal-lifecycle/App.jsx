import React, { useEffect, useRef, useState } from 'react'
import { useLang } from '../../i18n.jsx'
import { HeskoMark, DiagonalArrow } from '../../icons.jsx'
import { HREF } from '../../routes.js'
import StageVisual from './visuals.jsx'
import { phaseOf } from './phases.js'

/* Chips per stage: [i18n key, anchor] */
const STAGE_LINKS = [
  [['quote', HREF.quote]],                          // Inquiry
  [['products', HREF.products], ['quote', HREF.quote]], // Sourcing
  [['products', HREF.products]],                      // Samples
  [['quote', HREF.quote]],                          // Contract
  [['quote', HREF.quote]],                          // Payment
  [['products', HREF.products]],                      // Production
  [['services', HREF.services]],                      // Quality
  [['services', HREF.services], ['quote', HREF.quote]], // Shipment
  [['services', HREF.services]],                      // Customs
  [['quote', HREF.quote]],                          // Delivery
]

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))
const TICKS = 4 // scale divisions between two stages on the dial
const Chevron = ({ up }) => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" style={{ transform: up ? 'rotate(180deg)' : undefined }}>
    <path d="M3 5.25 7 9.25l4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export default function App() {
  const { t } = useLang()
  const stages = t('life.stages')
  const phases = t('life.phases')
  const visualLabels = t('life.visual')
  const count = stages.length
  // Angle between stages: 44° like the original for few stages, tighter when there are more, so more pills fit on the
  // visible arc. The whole set spans at most 250°, so the last stage never wraps round next to the first.
  const step = Math.min(44, 250 / (count - 1))

  const section = useRef(null), panels = useRef([]), lock = useRef(0)
  const wheel = useRef(null), dragInfo = useRef(null), dragPos = useRef(0), justDragged = useRef(false)
  const [active, setActive] = useState(0)
  const [drag, setDrag] = useState(null)       // fractional stage position while the wheel is being dragged
  const [touched, setTouched] = useState(false) // hide the hint after the first manual rotation

  useEffect(() => {
    const update = () => {
      if (dragInfo.current?.moved) return
      if (innerWidth > 991) {
        const r = section.current.getBoundingClientRect()
        const p = clamp(-r.top / (section.current.offsetHeight - innerHeight), 0, 1)
        setActive(Math.min(count - 1, Math.floor(p * count)))
      } else if (Date.now() > lock.current) {
        let best = 0, ratio = -1
        panels.current.forEach((p, i) => {
          if (!p) return
          const r = p.getBoundingClientRect()
          const v = Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)) / r.height
          if (v > ratio) { best = i; ratio = v }
        })
        setActive(best)
      }
    }
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    update()
    return () => { removeEventListener('scroll', update); removeEventListener('resize', update) }
  }, [count])

  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

  /* Scroll the page so its position matches stage i (the section is scroll-driven). */
  function syncScroll(i, smooth) {
    const el = section.current
    const r = el.getBoundingClientRect()
    const pinned = r.top <= 1 && r.bottom >= innerHeight - 1
    const top = r.top + scrollY + (el.offsetHeight - innerHeight) * (i + 0.5) / count
    scrollTo({ top, behavior: (smooth || !pinned) && !reduced() ? 'smooth' : 'instant' })
  }

  /* Click on a pill or mobile tab (as in the original): smooth scroll through the stages. */
  function jump(i) {
    if (innerWidth > 991) {
      syncScroll(i, true)
    } else {
      lock.current = Date.now() + 1500
      setActive(i)
      scrollTo({ top: panels.current[i].getBoundingClientRect().top + scrollY - 104, behavior: reduced() ? 'instant' : 'smooth' })
    }
  }

  /* Manual rotation (drag, arrows, keys): set the stage at once and keep the page scroll in step. */
  function go(i) {
    const next = clamp(i, 0, count - 1)
    setTouched(true)
    setActive(next)
    syncScroll(next, false)
  }

  /* ── Drag to rotate ── */
  const angleAt = (e) => {
    const r = wheel.current.getBoundingClientRect()
    return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI
  }
  function onPointerDown(e) {
    if (e.button !== 0 || innerWidth <= 991) return
    dragInfo.current = { id: e.pointerId, x: e.clientX, y: e.clientY, last: angleAt(e), acc: 0, from: active, moved: false }
  }
  function onPointerMove(e) {
    const d = dragInfo.current
    if (!d) return
    if (!d.moved) {
      if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < 5) return
      d.moved = true
      e.currentTarget.setPointerCapture(d.id)
      setTouched(true)
    }
    const a = angleAt(e)
    d.acc += ((a - d.last + 540) % 360) - 180
    d.last = a
    // Turning the wheel clockwise brings earlier stages to the front.
    const pos = clamp(d.from - d.acc / step, -0.35, count - 1 + 0.35)
    dragPos.current = pos
    setDrag(pos)
    setActive(clamp(Math.round(pos), 0, count - 1))
  }
  function onPointerUp() {
    const d = dragInfo.current
    dragInfo.current = null
    if (!d || !d.moved) return
    justDragged.current = true
    setTimeout(() => { justDragged.current = false }, 0)
    setDrag(null)
    go(Math.round(dragPos.current))
  }
  function onKeyDown(e) {
    const map = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }
    if (e.key in map) { e.preventDefault(); go(active + map[e.key]) }
    else if (e.key === 'Home') { e.preventDefault(); go(0) }
    else if (e.key === 'End') { e.preventDefault(); go(count - 1) }
  }

  const pos = drag ?? active
  const state = (i) => (i === active ? 'is-active' : i < active ? 'is-above' : 'is-below')
  const [first, second] = t('life.title').split('<br/>')
  const num = (n) => String(n).padStart(2, '0')
  // Dial scale, drawn in the wheel's own frame (stage i sits at i * step degrees, clockwise from the right).
  const ticks = Array.from({ length: (count - 1) * TICKS + 1 }, (_, k) => {
    const a = (k * step) / TICKS * Math.PI / 180, major = k % TICKS === 0, r1 = major ? 44.6 : 46.4
    return { k, major, x1: r1 * Math.cos(a), y1: r1 * Math.sin(a), x2: 48 * Math.cos(a), y2: 48 * Math.sin(a) }
  })

  return (
    <section ref={section} className="lifecycle" style={{ '--count': count }} aria-label={first + second}>
      <div className="pin">
        <header className="section-header"><h2 className="title">{first}<br />{second}</h2></header>
        <div className="body">
          <nav className="mobile-nav" aria-label={t('life.wheel')}>
            {stages.map((s, i) => <button key={i} className={state(i)} onClick={() => jump(i)}>{s.name}</button>)}
          </nav>
          <div className={'wheel-wrap' + (drag !== null ? ' is-dragging' : '')}
            tabIndex={0} role="slider" aria-label={t('life.wheel')} aria-orientation="vertical"
            aria-valuemin={1} aria-valuemax={count} aria-valuenow={active + 1} aria-valuetext={stages[active].name}
            onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}
            onKeyDown={onKeyDown} onDragStart={(e) => e.preventDefault()}>
            <div ref={wheel} className="wheel" style={{ '--rot': `${-pos * step}deg` }}>
              <svg className="dial" viewBox="-50 -50 100 100" aria-hidden="true">
                <circle className="dial-inner" r="40" />
                {ticks.map(({ k, major, x1, y1, x2, y2 }) => <line key={k} className={major ? 'major' : undefined} x1={x1} y1={y1} x2={x2} y2={y2} />)}
                {/* Travelled part of the track: from the first stage to the marker. It turns with the wheel and
                    grows by the same angle, so its end stays under the marker. */}
                <circle className="dial-progress" r="50" pathLength="360" style={{ strokeDasharray: `${pos * step} 360` }} />
              </svg>
              {stages.map((s, i) => (
                <a href="#process" key={i} tabIndex={-1} draggable={false} aria-label={s.name} aria-current={i === active ? 'step' : undefined}
                  onClick={(e) => { e.preventDefault(); if (!justDragged.current) jump(i) }}
                  className={'node ' + state(i)} style={{ '--a': `${i * step}deg`, '--far': Math.min(4, Math.abs(i - pos)) }}>
                  <span className="dot" />
                  <span className="label"><span className="label-no">{num(i + 1)}</span>{s.name}</span>
                </a>
              ))}
            </div>
            <span className="marker" aria-hidden="true"><span key={active} className="marker-pulse" /><HeskoMark size={22} /></span>
            <div key={active} className="connector" />
            <div className="wheel-controls" onPointerDown={(e) => e.stopPropagation()}>
              <button type="button" aria-label={t('life.prev')} disabled={active === 0} onClick={() => go(active - 1)}><Chevron up /></button>
              <span className="wheel-count"><b>{num(active + 1)}</b><i />{num(count)}</span>
              <button type="button" aria-label={t('life.next')} disabled={active === count - 1} onClick={() => go(active + 1)}><Chevron /></button>
            </div>
            <p className={'wheel-hint' + (touched ? ' is-hidden' : '')} aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M11.6 5.2A5 5 0 1 0 12 8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /><path d="M12.2 2.4v3h-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              {t('life.hint')}
            </p>
          </div>
          <div className="copy">
            {stages.map((s, i) => (
              <React.Fragment key={i}>
                <article ref={(e) => (panels.current[i] = e)} className={'panel ' + state(i)}
                  onClick={(e) => { if (innerWidth < 992 && !e.target.closest('a')) jump(i) }}>
                  <span className="step-no"><span><b>{num(i + 1)}</b> / {num(count)}</span><i />{phases[phaseOf(i)]}</span>
                  <h3>{s.name}</h3>
                  <p className="lead">{s.lead}</p>
                  <ul className="features">
                    {s.features.map((f) => {
                      const [w, ...rest] = f.split(' ')
                      return <li key={f}><strong>{w}</strong>{' ' + rest.join(' ')}</li>
                    })}
                  </ul>
                  <div className="chips">
                    {(STAGE_LINKS[i] || STAGE_LINKS[0]).map(([key, href]) => <a key={key} href={href}>{t('life.chips.' + key)}<DiagonalArrow /></a>)}
                  </div>
                </article>
                <figure className={'inline-shot shot ' + state(i)} onClick={() => jump(i)}><StageVisual index={i} labels={visualLabels} /></figure>
              </React.Fragment>
            ))}
          </div>
          <div className="visual">
            {stages.map((s, i) => <figure className={'shot ' + state(i)} key={i}><StageVisual index={i} labels={visualLabels} /></figure>)}
          </div>
        </div>
      </div>
    </section>
  )
}
