import { HREF } from '../../routes.js'
import { useEffect, useRef } from 'react'
import Swiper from 'swiper'
import { Navigation, Pagination, A11y } from 'swiper/modules'
import 'swiper/css'
import { useLang } from '../../i18n.jsx'
import { Icon, DiagonalArrow } from '../../icons.jsx'

const SERVICE_ICONS = ['import', 'export', 'sourcing', 'logistics', 'docs', 'quality']

function Arrow({ prev }) {
  return <svg width="14" height="12" viewBox="0 0 14 12" fill="none" aria-hidden="true" style={{ transform: prev ? 'rotate(180deg)' : undefined }}><path d="M13.4967 5.98687L7.50985 12L6.56455 11.0547L10.2538 7.36543L10.9759 6.66958H0L0.0131292 5.34355L11.0022 5.33041L10.3457 4.70022L6.57768 0.932166L7.50985 0L13.4967 5.98687Z" fill="currentColor" /></svg>
}

export default function App() {
  const { t, lang } = useLang()
  const services = t('services')
  const stats = t('svc.stats')
  const carousel = useRef(null), rail = useRef(null), dot = useRef(null), prev = useRef(null), next = useRef(null), dots = useRef(null)

  useEffect(() => {
    const swiper = new Swiper(carousel.current, {
      modules: [Navigation, Pagination, A11y],
      slidesPerView: 1, spaceBetween: 16, grabCursor: true, loop: true, speed: 300,
      breakpoints: { 768: { slidesPerView: 2 }, 992: { slidesPerView: 3 } },
      navigation: { prevEl: prev.current, nextEl: next.current },
      pagination: { el: dots.current, bulletClass: 'dot', bulletActiveClass: 'active', clickable: true },
    })
    const onScroll = () => {
      const r = rail.current.getBoundingClientRect()
      const p = Math.max(0, Math.min(1, (innerHeight * 0.5 - r.top) / r.height))
      dot.current.style.top = `${16 + p * ((r.height - 10) / r.height * 100 - 16)}%`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { swiper.destroy(true, true); window.removeEventListener('scroll', onScroll) }
  }, [lang])

  return (
    <section className="production-section" aria-labelledby="services-title">
      <div className="section-container">
        <div className="production-content">
          <div ref={rail} className="scroll-rail"><span ref={dot} /></div>
          <div className="case-area">
            <div className="heading-row">
              <h2 id="services-title" className="title">{t('svc.title')}</h2>
              <a className="more-stories" href={HREF.quote}>{t('svc.more')}</a>
            </div>
            <div ref={carousel} className="case-carousel swiper" key={lang}>
              <div className="swiper-wrapper">
                {services.map((s, i) => (
                  <a className="swiper-slide story" key={s.name} href={HREF.quote}>
                    <div className="story-inner">
                      <span className="story-icon"><Icon name={SERVICE_ICONS[i]} size={34} /></span>
                      <div className="story-copy">
                        <div>
                          <h3>{s.name}</h3>
                          <p>{s.desc}</p>
                        </div>
                        <div className="read-link">{t('svc.read')}<DiagonalArrow /></div>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
            <div className="carousel-controls">
              <div className="dots" ref={dots} />
              <div className="arrows">
                <button ref={prev} className="previous" aria-label={t('svc.prev')}><Arrow prev /></button>
                <button ref={next} className="next" aria-label={t('svc.next')}><Arrow /></button>
              </div>
            </div>
            <a className="more-stories mobile-more" href={HREF.quote}>{t('svc.moreMobile')}</a>
          </div>
          <div className="community">
            <h2>{t('svc.partner')}</h2>
            <div className="statistics">
              {stats.map((s) => (
                <div className="stat" key={s.n + s.label}>
                  <div className="number">{s.n}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
