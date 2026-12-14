import { HREF } from '../../routes.js'
import { useEffect, useRef } from 'react'
import { useLang } from '../../i18n.jsx'
import Tree from '../tree/Tree.jsx'
import Showcase from '../tree/Showcase.jsx'

const SERVICE_ICONS = ['import', 'export', 'sourcing', 'logistics', 'docs', 'quality']
// Deal stages that show what the work includes (index in life.stages) and the picture for each.
const INCLUDED = [[1, 'goods'], [6, 'quality'], [8, 'customs'], [9, 'pin']]
// Freight modes: picture and position of the name in life.visual.shipment.
const FREIGHT = [['sea', 1], ['road', 2], ['rail', 3], ['air', 4]]

const two = (i) => String(i + 1).padStart(2, '0')

export default function App() {
  const { t, lang } = useLang()
  const services = t('services')
  const stats = t('svc.stats')
  const stages = t('life.stages')
  const modes = t('life.visual.shipment')
  const rail = useRef(null), dot = useRef(null)

  const service = (s, i) => ({ label: s.name, desc: s.desc, icon: SERVICE_ICONS[i] })
  const groups = [
    { name: t('menu.trade'), icon: 'sea', items: services.slice(0, 3).map((s, i) => service(s, i)) },
    { name: t('menu.operations'), icon: 'customs', items: services.slice(3).map((s, i) => service(s, i + 3)) },
  ]
  const included = INCLUDED.map(([stage, shape], i) => ({ shape, kicker: two(i), title: stages[stage].name, text: stages[stage].lead, list: stages[stage].features }))
  const freight = FREIGHT.map(([shape, k]) => ({ shape, title: modes[k] }))

  useEffect(() => {
    const onScroll = () => {
      const r = rail.current.getBoundingClientRect()
      const p = Math.max(0, Math.min(1, (innerHeight * 0.5 - r.top) / r.height))
      dot.current.style.top = `${p * 100}%`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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
            <Tree groups={groups} label={t('svc.title')} lang={lang} />
            <a className="more-stories mobile-more" href={HREF.quote}>{t('svc.moreMobile')}</a>
            <Showcase id="services-included" title={t('svc.includedTitle')} cards={included} columns={4} />
            <Showcase id="services-freight" title={t('svc.freightTitle')} cards={freight} columns={4} compact />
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
