import { useEffect } from 'react'
import { LangProvider, useLang } from './i18n.jsx'
import { PAGE } from './routes.js'
import Header, { Hero, PageHero } from './sections/announcement-and-navigation/App.jsx'
import './sections/announcement-and-navigation/style.css'
import Explore from './sections/explore/App.jsx'
import './sections/explore/style.css'
import DealLifecycle from './sections/deal-lifecycle/App.jsx'
import './sections/deal-lifecycle/style.css'
import WhatWeTrade from './sections/what-we-trade/App.jsx'
import './sections/what-we-trade/style.css'
import './sections/tree/style.css'
import DealOverview from './sections/deal-overview/App.jsx'
import './sections/deal-overview/style.css'
import Services from './sections/services/App.jsx'
import './sections/services/style.css'
import Contact from './sections/contact/App.jsx'
import './sections/contact/style.css'
import GetStarted from './sections/get-started/App.jsx'
import './sections/get-started/style.css'
import Footer from './sections/footer/App.jsx'
import './sections/footer/style.css'

const HERO = 'announcement-and-navigation-root'
const cta = <div className="get-started-root" key="cta"><GetStarted /></div>

/* What each page shows between the header and the footer. Every section keeps its own scoped wrapper. */
const CONTENT = {
  home: [
    <div className={HERO} key="hero"><Hero /></div>,
    <div className="explore-root" key="explore"><Explore /></div>,
    cta,
  ],
  services: [<div className={HERO} key="hero"><PageHero /></div>, <div className="services-root" id="services" key="s"><Services /></div>, cta],
  products: [<div className={HERO} key="hero"><PageHero /></div>, <div className="what-we-trade-root" id="products" key="p"><WhatWeTrade /></div>, cta],
  process: [<div className={HERO} key="hero"><PageHero /></div>, <div className="deal-lifecycle-root" id="process" key="l"><DealLifecycle /></div>,
    <div className="deal-overview-root" key="o"><DealOverview /></div>, cta],
  contact: [<div className={HERO} key="hero"><PageHero /></div>, <div className="contact-root" key="c"><Contact /></div>],
}

function DocumentTitle() {
  const { t } = useLang()
  useEffect(() => { document.title = t(`pages.${PAGE}.title`) }, [t])
  return null
}

export default function App() {
  return (
    <LangProvider>
      <DocumentTitle />
      <div className={HERO + ' site-header'} id="top"><Header /></div>
      <main>{CONTENT[PAGE]}</main>
      <div className="footer-root"><Footer /></div>
    </LangProvider>
  )
}
