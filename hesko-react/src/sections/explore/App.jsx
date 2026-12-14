import { useLang } from '../../i18n.jsx'
import { Icon, DiagonalArrow } from '../../icons.jsx'
import { HREF } from '../../routes.js'

const CARDS = [
  { page: 'services', icon: 'logistics' },
  { page: 'products', icon: 'machinery' },
  { page: 'process', icon: 'docs' },
  { page: 'contact', icon: 'pin' },
]
const SHOWN = 4

/* Home page: one card per inner page, each listing what is on it. */
export default function Explore() {
  const { t } = useLang()
  const cards = t('explore.cards')
  const lists = {
    services: t('services').map((s) => s.name),
    products: t('products').map((p) => p.name),
    process: t('life.stages').map((s) => s.name),
    contact: t('explore.contactChips'),
  }
  return (
    <section className="explore" aria-labelledby="explore-title">
      <div className="container">
        <h2 id="explore-title">{t('explore.title')}</h2>
        <div className="grid">
          {CARDS.map(({ page, icon }, i) => {
            const items = lists[page]
            return (
              <a className="card" href={HREF[page]} key={page}>
                <span className="card-head">
                  <span className="card-icon"><Icon name={icon} size={24} /></span>
                  <span className="card-title">{cards[i].title}</span>
                </span>
                <span className="card-desc">{cards[i].desc}</span>
                <span className="chips">
                  {items.slice(0, SHOWN).map((item) => <span className="chip" key={item}>{item}</span>)}
                  {items.length > SHOWN && <span className="chip more">+{items.length - SHOWN}</span>}
                </span>
                <span className="card-cta">{t('explore.open')} <DiagonalArrow /></span>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
