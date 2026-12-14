import { HREF } from '../../routes.js'
import { useLayoutEffect, useRef, useState } from 'react'
import { useLang } from '../../i18n.jsx'
import { Icon, HeskoMark } from '../../icons.jsx'

const CARD_ICONS = ['machinery', 'automotive', 'goods']
const LEAF_ICONS = [
  ['tools', 'machinery', 'parts', 'goods'],
  ['parts', 'automotive', 'tools', 'road'],
  ['parts', 'construction', 'tools', 'docs'],
]
// The first two groups are the core of the business, the third is supplied on request.
const GROUP_TAGS = ['menu.core', 'menu.core', 'menu.onRequest']

function Arrow() {
  return <svg className="link-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M11.9852 4L12 10.7704H10.9314V6.60741L10.9462 5.80741L4.74211 12L4 11.2444L10.2041 5.03704L9.47681 5.05185L5.21707 5.05185V4L11.9852 4Z" fill="currentColor" /></svg>
}

/* The nodes are plain HTML so text wraps and reflows; the dashed links between them are measured
   and drawn in one SVG laid over the block. Wide screens read left to right (HESKO, group, items);
   narrower ones turn into an indented tree. */
function useLinks(ref, lang) {
  const [links, setLinks] = useState({ w: 0, h: 0, d: [] })
  useLayoutEffect(() => {
    const el = ref.current
    function measure() {
      const box = el.getBoundingClientRect()
      const rect = (n) => {
        const r = n.getBoundingClientRect()
        return { l: r.left - box.left, r: r.right - box.left, b: r.bottom - box.top, m: r.top + r.height / 2 - box.top }
      }
      const wide = matchMedia('(min-width: 1280px)').matches
      const narrow = matchMedia('(max-width: 767px)').matches
      const curve = (x1, y1, x2, y2) => { const mx = (x1 + x2) / 2; return `M${x1} ${y1}C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}` }
      const elbow = (x1, y1, x2, y2) => { const r = Math.max(0, Math.min(12, x2 - x1, y2 - y1)); return `M${x1} ${y1}V${y2 - r}Q${x1} ${y2} ${x1 + r} ${y2}H${x2}` }
      const root = rect(el.querySelector('.hub'))
      const d = []
      el.querySelectorAll('.group').forEach((group) => {
        const node = rect(group.querySelector('.group-node'))
        d.push(wide ? curve(root.r, root.m, node.l, node.m) : elbow(root.l + 28, root.b, node.l, node.m))
        group.querySelectorAll('.item').forEach((item) => {
          const leaf = rect(item)
          d.push(narrow ? elbow(node.l + 28, node.b, leaf.l, leaf.m) : curve(node.r, node.m, leaf.l, leaf.m))
        })
      })
      setLinks({ w: box.width, h: box.height, d })
    }
    measure()
    const sizer = new ResizeObserver(measure)
    sizer.observe(el)
    document.fonts?.ready.then(measure)
    return () => sizer.disconnect()
  }, [ref, lang])
  return links
}

export default function App() {
  const { t, lang } = useLang()
  const groups = t('trade.cards')
  const map = useRef(null)
  const links = useLinks(map, lang)
  return (
    <section className="frameworks-section" aria-labelledby="trade-title">
      <div className="container">
        <header className="section-heading">
          <h2 id="trade-title">{t('trade.title')}</h2>
          <p>{t('trade.text')}</p>
        </header>
        <div className="catalogue">
          <div className="map" ref={map}>
            <svg className="links" width={links.w} height={links.h} aria-hidden="true">
              {links.d.map((d, i) => <path key={i} d={d} />)}
            </svg>
            <div className="hub"><HeskoMark size={26} /><span>HESKO</span></div>
            <ul className="groups">
              {groups.map((g, i) => (
                <li className="group" key={g.name}>
                  <div className="group-node"><Icon name={CARD_ICONS[i]} size={22} /><span>{g.name}</span></div>
                  <ul className="items" aria-label={g.title}>
                    {g.leaves.map((leaf, k) => (
                      <li className="item" key={leaf}><Icon name={LEAF_ICONS[i][k]} size={16} /><span>{leaf}</span></li>
                    ))}
                  </ul>
                  <div className="group-copy">
                    <p className="tag">{t(GROUP_TAGS[i])}</p>
                    <h3>{g.title}</h3>
                    <p>{g.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <a className="quote" href={HREF.quote}><span>{t('trade.explore')}</span><Arrow /></a>
        </div>
      </div>
    </section>
  )
}
