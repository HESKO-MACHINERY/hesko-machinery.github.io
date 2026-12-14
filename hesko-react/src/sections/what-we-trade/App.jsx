import { HREF } from '../../routes.js'
import { useLang } from '../../i18n.jsx'
import { Icon } from '../../icons.jsx'

const CARD_ICONS = ['machinery', 'automotive', 'goods']
const LEAF_ICONS = [
  ['tools', 'machinery', 'parts', 'goods'],
  ['parts', 'automotive', 'tools', 'road'],
  ['parts', 'construction', 'tools', 'docs'],
]

function Arrow() {
  return <svg className="link-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M11.9852 4L12 10.7704H10.9314V6.60741L10.9462 5.80741L4.74211 12L4 11.2444L10.2041 5.03704L9.47681 5.05185L5.21707 5.05185V4L11.9852 4Z" fill="currentColor" /></svg>
}

/* Light diagram in the style of the original framework cards: one root node feeding four leaves. */
function TradeDiagram({ root, leaves, icon, leafIcons }) {
  const ys = [52, 112, 172, 232]
  return (
    <svg className="diagram" viewBox="0 0 456 285" role="img" aria-label={`${root}: ${leaves.join(', ')}`}>
      <defs>
        <pattern id={'grid-' + icon} width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".9" fill="#0069dc22" /></pattern>
      </defs>
      <rect width="456" height="285" rx="10" fill="#e3f2ff" />
      <rect width="456" height="285" rx="10" fill={`url(#grid-${icon})`} />
      <g className="root">
        <rect x="22" y="110" width="172" height="64" rx="8" />
        <g transform="translate(36 130)" className="root-icon"><Icon name={icon} size={24} /></g>
        <text x="70" y="147">{root}</text>
      </g>
      {ys.map((y, i) => <path key={y} className="link" d={`M194 142 C 226 142, 226 ${y}, 252 ${y}`} />)}
      {leaves.map((l, i) => (
        <g className="leaf" key={l}>
          <rect x="252" y={ys[i] - 19} width="184" height="38" rx="6" />
          <g transform={`translate(264 ${ys[i] - 9})`} className="leaf-icon"><Icon name={leafIcons[i]} size={18} /></g>
          <text x="290" y={ys[i] + 4}>{l}</text>
        </g>
      ))}
    </svg>
  )
}

export default function App() {
  const { t } = useLang()
  const cards = t('trade.cards')
  return (
    <section className="frameworks-section" aria-labelledby="trade-title">
      <div className="container">
        <header className="section-heading">
          <h2 id="trade-title">{t('trade.title')}</h2>
          <p>{t('trade.text')}</p>
        </header>
        <div className="frameworks-grid">
          {cards.map((c, i) => (
            <a className="framework-card" href={HREF.quote} key={c.name}>
              <TradeDiagram root={c.name} leaves={c.leaves} icon={CARD_ICONS[i]} leafIcons={LEAF_ICONS[i]} />
              <div className="card-content">
                <div>
                  <div className="brand"><span className="brand-icon"><Icon name={CARD_ICONS[i]} size={22} /></span><span>{c.name}</span></div>
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                </div>
                <div className="explore"><span>{t('trade.explore')}</span><Arrow /></div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
