import { useEffect, useRef, useState } from 'react'
import { MARK_D, MARK_BOX, WORD_D, WORD_BOX } from '../../brand.js'
import { HREF } from '../../routes.js'
import { useLang } from '../../i18n.jsx'
import { COMPANY, LINKS, INQUIRY_CHANNEL, sendInquiry } from '../../company.js'

/* The H mark draws its outline when the footer scrolls into view, then fills; it undraws when it leaves. */
function BrandMark() {
  const host = useRef(null), [shown, setShown] = useState(false)
  useEffect(() => {
    let timer
    const observer = new IntersectionObserver(([entry]) => {
      clearTimeout(timer)
      if (entry.isIntersecting) timer = setTimeout(() => setShown(true), 300)
      else setShown(false)
    })
    observer.observe(host.current)
    return () => { clearTimeout(timer); observer.disconnect() }
  }, [])
  const [x, y, w, h] = MARK_BOX, pad = 6
  return (
    <svg className={'brand-mark' + (shown ? ' is-shown' : '')} ref={host} viewBox={`${x - pad} ${y - pad} ${w + pad * 2} ${h + pad * 2}`} aria-hidden="true">
      <path className="mark-fill" fillRule="evenodd" d={MARK_D} />
      <path className="mark-line" d={MARK_D} pathLength="1" />
    </svg>
  )
}

/* Wordmark with a light that travels across the letter outlines as the page scrolls (as in the original). */
function Wordmark() {
  const wrap = useRef(null), strokes = useRef(null)
  useEffect(() => {
    let current = null, raf
    function update() {
      const r = wrap.current.getBoundingClientRect(), footer = wrap.current.closest('footer').getBoundingClientRect()
      const radius = r.width * 0.18, offset = r.height * 0.1
      const progress = Math.max(0, Math.min(1, (innerHeight - r.top - offset) / (footer.bottom - r.top - offset)))
      const target = -radius + progress * r.width
      current = current === null ? target : current + (target - current) * 0.12
      if (Math.abs(current - target) < 0.3) current = target
      const mask = `radial-gradient(${radius}px at ${current}px ${r.height / 2}px, black 0%, rgba(0,0,0,.3) 100%)`
      strokes.current.style.maskImage = mask
      strokes.current.style.webkitMaskImage = mask
      raf = Math.abs(target - current) > 0.3 ? requestAnimationFrame(update) : null
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [])
  const [x, y, w, h] = WORD_BOX, box = `${x - 4} ${y - 4} ${w + 8} ${h + 8}`
  const word = (cls) => <path className={cls} fillRule="evenodd" d={WORD_D} />
  return (
    <div className="wordmark" ref={wrap} aria-label="HESKO">
      <svg viewBox={box} aria-hidden="true">{word('base')}</svg>
      <svg ref={strokes} className="strokes" viewBox={box} aria-hidden="true">{word('outline')}</svg>
    </div>
  )
}

const Social = {
  wa: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.3z"/></svg>,
  tg: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.9 4.3 18.7 19.5c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2l-11 6.9-4.7-1.5c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3z"/></svg>,
  tel: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>,
  mail: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3 6 9 7 9-7"/></svg>,
}

function QuoteForm() {
  const { t } = useLang()
  const [status, setStatus] = useState(null)
  function submit(e) {
    e.preventDefault()
    const f = e.currentTarget.elements
    const email = f.email.value.trim(), need = f.need.value.trim()
    if (!f.email.checkValidity() || !email || !need) { setStatus({ error: true, text: t('foot.invalid') }); return }
    const ok = sendInquiry(t('foot.subject'), [`${t('foot.mail')}: ${email}`, '', need])
    if (!ok) { setStatus({ error: true, text: t('foot.noChannel') }); return }
    setStatus({ error: false, text: INQUIRY_CHANNEL === 'email' ? t('foot.sentEmail') : t('foot.sentWa') })
  }
  return (
    <form onSubmit={submit} noValidate>
      <input name="email" type="email" required placeholder={t('foot.email')} aria-label={t('foot.email')} maxLength={256} onChange={() => setStatus(null)} />
      <textarea name="need" required rows={3} placeholder={t('foot.need')} aria-label={t('foot.need')} maxLength={2000} onChange={() => setStatus(null)} />
      <button type="submit">{t('foot.send')}</button>
      {status && <div className={'form-message' + (status.error ? ' is-error' : '')} role="status">{status.text}</div>}
    </form>
  )
}

export default function App() {
  const { t } = useLang()
  const taxLine = COMPANY.taxNo ? (COMPANY.taxOffice ? `${COMPANY.taxOffice} / ${COMPANY.taxNo}` : COMPANY.taxNo) : ''
  const details = [
    [t('foot.reg'), COMPANY.registryNo],
    [t('foot.mersis'), COMPANY.mersisNo],
    [t('foot.tax'), taxLine],
  ].filter(([, v]) => v)
  const socials = [
    LINKS.wa && ['wa', LINKS.wa, 'WhatsApp'],
    LINKS.tg && ['tg', LINKS.tg, 'Telegram'],
    LINKS.tel && ['tel', LINKS.tel, COMPANY.phone],
    LINKS.mailto && ['mail', LINKS.mailto, COMPANY.email],
  ].filter(Boolean)

  return (
    <footer className="footer">
      <div className="container">
        <div className="columns">
          <section className="column">
            <div className="divider" /><h2>{t('foot.services')}</h2>
            <nav className="links" aria-label={t('foot.services')}>{t('services').map((s) => <a key={s.name} href={HREF.services}>{s.name}</a>)}</nav>
          </section>
          <section className="column">
            <div className="divider" /><h2>{t('foot.products')}</h2>
            <nav className="links" aria-label={t('foot.products')}>{t('products').map((s) => <a key={s.name} href={HREF.products}>{s.name}</a>)}</nav>
          </section>
          <section className="column">
            <div className="divider" /><h2>{t('foot.company')}</h2>
            <div className="company">
              <p className="legal">{COMPANY.legalName}</p>
              <address>{COMPANY.address[0]}<br />{COMPANY.address[1]}</address>
              <a className="map-link" href={LINKS.map} target="_blank" rel="noreferrer">{t('foot.map')} ↗</a>
              {details.length > 0 && (
                <dl>{details.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              )}
              {COMPANY.phone && <a className="contact-line" href={LINKS.tel}>{COMPANY.phone}</a>}
              {COMPANY.email && <a className="contact-line" href={LINKS.mailto}>{COMPANY.email}</a>}
            </div>
          </section>
          <section className="column">
            <div className="divider" /><h2>{t('foot.formTitle')}</h2>
            <QuoteForm />
            {socials.length > 0 && (
              <div className="socials">
                {socials.map(([k, href, label]) => <a key={k} href={href} target={k === 'wa' || k === 'tg' ? '_blank' : undefined} rel="noreferrer" aria-label={label}>{Social[k]}</a>)}
              </div>
            )}
          </section>
        </div>
        <div className="brand"><BrandMark /><Wordmark /></div>
        <div className="bottom">
          <a className="system" href={LINKS.map} target="_blank" rel="noreferrer"><span className="status-dot" />{t('foot.location')}</a>
          <div className="policies">
            <span>© {new Date().getFullYear()} HESKO MACHİNERY A.Ş. {t('foot.rights')}</span>
            <a href="#top">{t('foot.top')} ↑</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
