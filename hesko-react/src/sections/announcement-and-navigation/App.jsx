import { useEffect, useRef, useState } from 'react'
import ParticleField from './ParticleField.jsx'
import { useLang, LANGS, pageIn } from '../../i18n.jsx'
import { Icon, HeskoLogo } from '../../icons.jsx'
import { HREF, PAGE } from '../../routes.js'

const SERVICE_ICONS = ['import', 'export', 'sourcing', 'logistics', 'docs', 'quality']
const PRODUCT_ICONS = ['machinery', 'automotive', 'parts', 'construction', 'tools', 'goods']
const ROW1_ICONS = PRODUCT_ICONS
const ROW2_ICONS = ['sea', 'road', 'rail', 'air', 'customs', 'quality']

function MenuLink({ item, icon, href, onPick }) {
  return (
    <a className="product-link" href={href} onClick={onPick}>
      <span className="menu-icon"><Icon name={icon} size={22} /></span>
      <span>{item.name}<small>{item.desc}</small></span>
    </a>
  )
}

function ResourceLink({ text, href, event = false, onPick }) {
  const [title, ...desc] = text.split('\n')
  return (
    <a className={'resource-link ' + (event ? 'event-link' : '')} href={href} onClick={onPick}>
      {event && <span className="menu-icon"><Icon name="docs" size={22} /></span>}
      <span>{title}<small>{desc.join(' ')}</small></span>
    </a>
  )
}

function Menu({ type, onPick }) {
  const { t } = useLang()
  const list = t(type)
  const icons = type === 'services' ? SERVICE_ICONS : PRODUCT_ICONS
  const href = type === 'services' ? HREF.services : HREF.products
  const isServices = type === 'services'
  return (
    <div className={'mega-menu ' + type} id={'menu-' + type} role="region" aria-label={isServices ? t('nav.services') : t('nav.products')}>
      <div className="menu-main">
        <a className="menu-title" href={href} onClick={onPick}>{isServices ? t('menu.servicesTitle') : t('menu.productsTitle')} <span>↘</span></a>
        <div className="product-grid">
          <div>
            <p className="group-title">{isServices ? t('menu.trade') : t('menu.core')}</p>
            {list.slice(0, 3).map((item, i) => <MenuLink key={item.name} item={item} icon={icons[i]} href={href} onPick={onPick} />)}
          </div>
          <div>
            <p className="group-title">{isServices ? t('menu.operations') : t('menu.onRequest')}</p>
            {list.slice(3).map((item, i) => <MenuLink key={item.name} item={item} icon={icons[i + 3]} href={href} onPick={onPick} />)}
          </div>
        </div>
      </div>
      <div>
        <div className="menu-title">{t('menu.contactTitle')}</div>
        <ResourceLink text={t('menu.office') + '\n' + t('menu.officeText')} href={HREF.contact} onPick={onPick} />
        <ResourceLink event text={t('menu.quoteText')} href={HREF.quote} onPick={onPick} />
      </div>
    </div>
  )
}

function Button({ children, primary = false, href }) {
  return <a className={'button ' + (primary ? 'primary' : 'secondary')} href={href}>{children}</a>
}

// Each category is a toggle: pressing it makes the hero particles assemble into that item.
function LogoRow({ labels, icons, active, onPick, show, hide }) {
  return (
    <div className="logo-row">
      {labels.map((label, i) => {
        const on = active === icons[i]
        return (
          <div className={'customer linked' + (on ? ' is-active' : '')} key={icons[i]}>
            <button type="button" className="logo-btn" aria-pressed={on} onClick={() => onPick(on ? null : icons[i])}>
              <span className="logo-item"><Icon name={icons[i]} size={26} /><span>{label}</span></span>
              <span className="plus" aria-hidden="true">{on ? '×' : '+'}</span>
              <span className="caption" aria-hidden="true">{on ? hide : show}</span>
            </button>
          </div>
        )
      })}
    </div>
  )
}

/* Site header: navigation with mega menus and the language switch. Shared by every page. */
export default function Header() {
  const { t, lang, setLang } = useLang()
  const header = useRef(null), timer = useRef(null)
  const [menu, setMenu] = useState(null), [mobile, setMobile] = useState(false)

  useEffect(() => {
    const key = (e) => { if (e.key === 'Escape') { setMenu(null); setMobile(false) } }
    const click = (e) => { if (!header.current?.contains(e.target)) setMenu(null) }
    document.addEventListener('keydown', key)
    document.addEventListener('pointerdown', click)
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('pointerdown', click); clearTimeout(timer.current) }
  }, [])

  const open = (type) => { clearTimeout(timer.current); setMenu(type) }
  const close = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setMenu(null), 180) }
  const pick = () => { setMenu(null); setMobile(false) }
  const here = (page) => (PAGE === page ? 'page' : undefined)

  return (
    <header ref={header} onMouseLeave={close}>
      <div className="navbar">
        <a className="brand" href={HREF.home} aria-current={here('home')} onMouseEnter={() => setMenu(null)}>
          <HeskoLogo className="brand-logo" />
        </a>
        <button className="mobile-toggle" aria-expanded={mobile} aria-label={t('nav.menu')} onClick={() => setMobile(!mobile)}>{mobile ? '×' : '☰'}</button>
        <nav onMouseLeave={close} aria-label="Main navigation" className={mobile ? 'mobile-open' : ''}>
          {['services', 'products'].map((type) => (
            <button key={type} className={(menu === type ? 'selected' : '') + (PAGE === type ? ' is-current' : '')} aria-expanded={menu === type} aria-controls={'menu-' + type}
              onMouseEnter={() => open(type)} onFocus={() => open(type)} onClick={() => setMenu(menu === type ? null : type)}>
              {t('nav.' + type)} <span className="chevron">{menu === type ? '⌃' : '⌄'}</span>
            </button>
          ))}
          <a href={HREF.process} aria-current={here('process')} onMouseEnter={() => setMenu(null)} onClick={pick}>{t('nav.process')}</a>
          <a href={HREF.contact} aria-current={here('contact')} onMouseEnter={() => setMenu(null)} onClick={pick}>{t('nav.contact')}</a>
        </nav>
        <div className="lang" role="group" aria-label="Language">
          {LANGS.map((l) => (
            // Links, so search engines find both languages; the click itself goes through setLang.
            <a key={l} href={l === lang ? undefined : pageIn(l)} hrefLang={l} lang={l} aria-current={l === lang ? 'true' : undefined}
              onClick={(e) => { e.preventDefault(); if (l !== lang) setLang(l) }}>{l.toUpperCase()}</a>
          ))}
        </div>
        <div className="nav-actions" onMouseEnter={() => setMenu(null)}>
          <Button primary href={HREF.quote}>{t('nav.quote')}</Button>
          <Button href={HREF.contact}>{t('nav.contactUs')}</Button>
        </div>
      </div>
      {menu && <div onMouseEnter={() => open(menu)} onMouseLeave={close}><Menu type={menu} onPick={pick} /></div>}
    </header>
  )
}

/* Home page hero: pressing a category makes the particles assemble into it. */
export function Hero() {
  const { t } = useLang()
  const hero = useRef(null)
  const [shape, setShape] = useState(null)
  const row1 = t('hero.row1'), row2 = t('hero.row2')
  const shapeLabel = shape ? (row1[ROW1_ICONS.indexOf(shape)] ?? row2[ROW2_ICONS.indexOf(shape)]) : ''

  useEffect(() => {
    const key = (e) => { if (e.key === 'Escape') setShape(null) }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [])

  return (
    <section className="hero" ref={hero} aria-label={t('hero.title')}>
      <ParticleField host={hero} shape={shape} label={shapeLabel} />
      <div className="section-inner">
        <div className="hero-copy">
          <div className="hero-text">
            <h1>{t('hero.title')}</h1>
            <p>{t('hero.sub')}</p>
            <div className="text-spacer" />
          </div>
          <div className="hero-buttons">
            <Button primary href={HREF.quote}>{t('hero.cta1')}</Button>
            <Button href={HREF.services}>{t('hero.cta2')}</Button>
          </div>
        </div>
        <div className="customer-logos">
          <LogoRow labels={row1} icons={ROW1_ICONS} active={shape} onPick={setShape} show={t('hero.show')} hide={t('hero.hide')} />
          <LogoRow labels={row2} icons={ROW2_ICONS} active={shape} onPick={setShape} show={t('hero.show')} hide={t('hero.hide')} />
        </div>
      </div>
    </section>
  )
}

/* Inner pages: a shorter hero whose particles settle into the page's own silhouette. */
const PAGE_SHAPES = { services: 'sea', products: 'machinery', process: 'parts', contact: 'pin' }

export function PageHero() {
  const { t } = useLang()
  const hero = useRef(null)
  return (
    <section className="hero page-hero" ref={hero} aria-labelledby="page-title">
      <ParticleField host={hero} shape={PAGE_SHAPES[PAGE] || null} label={PAGE === 'contact' ? 'Bakırköy · İstanbul' : ''} compact />
      <div className="section-inner">
        <div className="page-copy">
          <div className="hero-text">
            {/* a div, not <nav>: this section's CSS styles every nav as the main menu */}
            <div className="crumbs" role="navigation" aria-label={t('pages.crumbs')}>
              <a href={HREF.home}>HESKO</a><span aria-hidden="true">/</span><span aria-current="page">{t(`pages.${PAGE}.name`)}</span>
            </div>
            <h1 id="page-title">{t(`pages.${PAGE}.name`)}</h1>
            <p>{t(`pages.${PAGE}.sub`)}</p>
          </div>
          <div className="page-buttons">
            <Button primary href={HREF.quote}>{t('hero.cta1')}</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
