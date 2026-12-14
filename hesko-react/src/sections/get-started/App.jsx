import { HREF } from '../../routes.js'
import { useEffect, useMemo, useRef } from 'react'
import { useLang } from '../../i18n.jsx'
import { LINKS } from '../../company.js'

/* Scroll-driven letter reveal (from the original): a staggered highlight that settles back to blue. */
function AnimatedHeading({ text }) {
  const ref = useRef(null)
  useEffect(() => {
    const heading = ref.current
    const letters = [...heading.querySelectorAll('.letter')]
    let frame, progress = 0, last = performance.now()
    const duration = (letters.length - 1) * 0.15 + 1.6
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    function animate(now) {
      const bounds = heading.getBoundingClientRect()
      const start = innerHeight * 0.95
      const end = innerHeight * 0.45 - bounds.height / 2
      const target = Math.max(0, Math.min(1, (start - bounds.top) / (start - end)))
      const delta = Math.min((now - last) / 1000, 0.1)
      last = now
      progress = reduced ? target : progress + (target - progress) * Math.min(1, delta * 6)
      if (Math.abs(target - progress) < 0.0001) progress = target
      letters.forEach((letter, i) => {
        const time = progress * duration - i * 0.15
        const ease = (x) => 1 - (1 - x) ** 2
        const rise = ease(Math.max(0, Math.min(1, time / 0.8)))
        const fall = ease(Math.max(0, Math.min(1, (time - 0.8) / 0.8)))
        const shine = reduced ? 0 : rise * (1 - fall)
        letter.style.opacity = 0.3 + 0.7 * rise
        letter.style.color = `rgb(${127 + 128 * shine},${200 + 55 * shine},255)`
        letter.style.textShadow = shine > 0.001 ? `0 0 12px rgba(127,200,255,${0.6 * shine})` : 'none'
      })
      frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [text])
  const words = text.split(' ')
  let index = 0
  return (
    <h2 ref={ref} aria-label={text}>
      {words.map((word, w) => (
        <span key={w}>
          <span className="word" aria-hidden="true">{[...word].map((ch) => <span className="letter" key={index++}>{ch}</span>)}</span>
          {w < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </h2>
  )
}

/* Dotted globe: points on a tilted sphere, orthographic projection, front hemisphere only. */
function DotGlobe() {
  const dots = useMemo(() => {
    const out = [], R = 210, cx = 240, cy = 240, tilt = 0.38, spin = -0.8
    for (let lat = -84; lat <= 84; lat += 6) {
      const phi = (lat * Math.PI) / 180
      const ring = Math.max(1, Math.round(60 * Math.cos(phi)))
      for (let k = 0; k < ring; k++) {
        const lam = (k / ring) * Math.PI * 2 + spin
        let x = Math.cos(phi) * Math.sin(lam), y = Math.sin(phi), z = Math.cos(phi) * Math.cos(lam)
        const y2 = y * Math.cos(tilt) - z * Math.sin(tilt), z2 = y * Math.sin(tilt) + z * Math.cos(tilt)
        if (z2 < -0.05) continue
        out.push({ x: cx + R * x, y: cy - R * y2, o: 0.15 + 0.85 * Math.max(0, z2), r: 1 + 1.1 * Math.max(0, z2) })
      }
    }
    return out
  }, [])
  return (
    <svg className="globe" viewBox="0 0 480 480" aria-hidden="true">
      <defs>
        <radialGradient id="globe-glow"><stop offset="0" stopColor="#7fc8ff" stopOpacity=".16" /><stop offset="1" stopColor="#7fc8ff" stopOpacity="0" /></radialGradient>
      </defs>
      <circle cx="240" cy="240" r="236" fill="url(#globe-glow)" />
      {dots.map((d, i) => <circle key={i} cx={d.x.toFixed(1)} cy={d.y.toFixed(1)} r={d.r.toFixed(2)} fill="#66a6d4" opacity={d.o.toFixed(2)} />)}
      <circle className="ist" cx="195" cy="168" r="5" />
      <circle className="ist-ring" cx="195" cy="168" r="5" />
    </svg>
  )
}

export default function App() {
  const { t } = useLang()
  return (
    <section className="home_cta-section" aria-label={t('cta.title')}>
      <div className="section-container">
        <div className="home-cta-wrapper">
          <div className="artwork">
            <div className="artwork-image">
              <DotGlobe />
              <div className="fade left" /><div className="fade right" />
            </div>
          </div>
          <div className="content">
            <AnimatedHeading text={t('cta.title')} />
            <div className="details">
              <div className="buttons">
                <a className="button primary" href={HREF.quote}>{t('cta.primary')}</a>
                {LINKS.wa
                  ? <a className="button secondary" href={LINKS.wa} target="_blank" rel="noreferrer">{t('cta.whatsapp')}</a>
                  : <a className="button secondary" href={HREF.services}>{t('cta.secondary')}</a>}
              </div>
              <p>{t('cta.text')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
