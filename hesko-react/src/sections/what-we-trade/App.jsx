import { HREF } from '../../routes.js'
import { useLang } from '../../i18n.jsx'
import Tree from '../tree/Tree.jsx'
import Showcase from '../tree/Showcase.jsx'

const CARD_ICONS = ['machinery', 'automotive', 'goods']
const LEAF_ICONS = [
  ['tools', 'machinery', 'parts', 'goods'],
  ['parts', 'automotive', 'tools', 'road'],
  ['parts', 'construction', 'tools', 'docs'],
]
// The first two groups are the core of the business, the third is supplied on request.
const GROUP_TAGS = ['menu.core', 'menu.core', 'menu.onRequest']
// One picture per product group, in the order of the `products` list.
const PRODUCT_SHAPES = ['machinery', 'automotive', 'parts', 'construction', 'tools', 'goods']
// What a quote needs: the request form's own fields and examples.
const QUOTE_FIELDS = ['product', 'quantity', 'destination', 'message']

function Arrow() {
  return <svg className="link-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M11.9852 4L12 10.7704H10.9314V6.60741L10.9462 5.80741L4.74211 12L4 11.2444L10.2041 5.03704L9.47681 5.05185L5.21707 5.05185V4L11.9852 4Z" fill="currentColor" /></svg>
}

const two = (i) => String(i + 1).padStart(2, '0')

export default function App() {
  const { t, lang } = useLang()
  const groups = t('trade.cards').map((card, i) => ({
    name: card.name, icon: CARD_ICONS[i], kicker: t(GROUP_TAGS[i]), title: card.title, text: card.desc,
    items: card.leaves.map((label, k) => ({ label, icon: LEAF_ICONS[i][k] })),
  }))
  const products = t('products').map((p, i) => ({ shape: PRODUCT_SHAPES[i], kicker: two(i), title: p.name, text: p.desc }))

  return (
    <section className="frameworks-section" aria-labelledby="trade-title">
      <div className="container">
        <header className="section-heading">
          <h2 id="trade-title">{t('trade.title')}</h2>
          <p>{t('trade.text')}</p>
        </header>
        <div className="tree-wrap"><Tree groups={groups} label={t('trade.title')} lang={lang} /></div>

        <Showcase id="product-groups" title={t('trade.groupsTitle')} cards={products} />

        <div className="send" aria-labelledby="send-title">
          <div className="send-intro">
            <h2 id="send-title">{t('trade.sendTitle')}</h2>
            <p>{t('cta.text')}</p>
            <a className="quote" href={HREF.quote}><span>{t('trade.explore')}</span><Arrow /></a>
          </div>
          <ol className="send-list">
            {QUOTE_FIELDS.map((field, i) => (
              <li key={field}>
                <span className="send-num">{two(i)}</span>
                <b>{t('contact.f.' + field)}</b>
                <span className="send-example">{t('contact.ph.' + field)}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
