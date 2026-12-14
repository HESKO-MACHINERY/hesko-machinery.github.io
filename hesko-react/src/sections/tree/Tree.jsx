import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Icon, HeskoMark } from '../../icons.jsx'

/* One block that shows a whole offer at once: HESKO in the middle, its groups, and what each group
   holds. The nodes are plain HTML, so text wraps and reflows; the links between them are measured
   and drawn in one SVG over the block. Wide screens read left to right; narrower ones become an
   indented tree. Used by the Products and Services pages.

   groups: [{ name, icon, items: [{ label, icon, desc?, href? }], kicker?, title?, text? }]
   A group with a title gets a text column; items with a desc are shown as wider rows. */

function useLinks(ref, deps) {
  const [links, setLinks] = useState({ w: 0, h: 0, paths: [], ends: [] })
  useLayoutEffect(() => {
    const el = ref.current
    function measure() {
      const box = el.getBoundingClientRect()
      const rect = (n) => {
        const r = n.getBoundingClientRect()
        return { l: r.left - box.left, r: r.right - box.left, t: r.top - box.top, b: r.bottom - box.top, m: r.top + r.height / 2 - box.top }
      }
      const curve = (x1, y1, x2, y2) => `M${x1} ${y1}C${x1 + (x2 - x1) * 0.55} ${y1} ${x1 + (x2 - x1) * 0.45} ${y2} ${x2} ${y2}`
      const elbow = (x1, y1, x2, y2) => { const r = Math.max(0, Math.min(14, x2 - x1, y2 - y1)); return `M${x1} ${y1}V${y2 - r}Q${x1} ${y2} ${x1 + r} ${y2}H${x2}` }
      // A child to the right of its parent gets a soft curve; a child below it gets an elbow that
      // drops from the parent's icon. Which one applies follows from the layout, not the viewport.
      const link = (from, fromIcon, to) => to.l >= from.r + 16
        ? curve(from.r, from.m, to.l, to.m)
        : elbow((fromIcon.l + fromIcon.r) / 2, from.b, to.l, to.m)
      const hub = rect(el.querySelector('.hub-mark'))
      const paths = [], ends = []
      el.querySelectorAll('.group').forEach((group, g) => {
        const node = rect(group.querySelector('.node')), icon = rect(group.querySelector('.node-icon'))
        paths.push({ g, d: link(hub, hub, node) })
        ends.push({ g, x: node.l, y: node.m })
        group.querySelectorAll('.item').forEach((item) => {
          const leaf = rect(item)
          paths.push({ g, d: link(node, icon, leaf) })
          ends.push({ g, x: leaf.l, y: leaf.m })
        })
      })
      setLinks({ w: box.width, h: box.height, paths, ends })
    }
    measure()
    const sizer = new ResizeObserver(measure)
    sizer.observe(el)
    document.fonts?.ready.then(measure)
    return () => sizer.disconnect()
  }, deps)
  return links
}

// An item with an href gets its label as a link that covers the whole row.
const external = (href) => /^https?:/.test(href)
const linked = (item) => item.href
  ? <a className="item-link" href={item.href} {...(external(item.href) ? { target: '_blank', rel: 'noreferrer' } : {})}>{item.label}</a>
  : item.label

export default function Tree({ groups, label, lang }) {
  const map = useRef(null)
  const [active, setActive] = useState(null)
  const [shown, setShown] = useState(false)
  const links = useLinks(map, [lang])
  const withCopy = groups.some((g) => g.title)
  const detailed = groups.some((g) => g.items.some((i) => i.desc))

  // The links draw themselves in the first time the block comes into view.
  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setShown(true); watcher.disconnect() } }, { threshold: 0.2 })
    watcher.observe(map.current)
    return () => watcher.disconnect()
  }, [])

  const className = ['tree', withCopy && 'with-copy', detailed && 'detailed', shown && 'is-shown', active !== null && 'has-active'].filter(Boolean).join(' ')
  return (
    <div className={className} ref={map} aria-label={label} role="group">
      <svg className="links" width={links.w} height={links.h} aria-hidden="true">
        {links.paths.map((p, i) => <path key={i} d={p.d} pathLength="1" className={p.g === active ? 'on' : undefined} style={{ '--delay': `${i * 45}ms` }} />)}
        {links.ends.map((e, i) => <circle key={i} cx={e.x} cy={e.y} r="3" className={e.g === active ? 'on' : undefined} />)}
      </svg>
      <div className="hub"><span className="hub-mark"><HeskoMark size={30} /></span><span className="hub-name">HESKO</span></div>
      <ol className="groups">
        {groups.map((g, i) => (
          <li className={'group' + (i === active ? ' on' : '')} key={g.name}
            onPointerEnter={() => setActive(i)} onPointerLeave={() => setActive(null)}>
            <div className="node"><span className="node-icon"><Icon name={g.icon} size={18} /></span><span>{g.name}</span></div>
            <ul className="items" aria-label={g.title || g.name}>
              {g.items.map((item) => (
                <li className={'item' + (item.href ? ' is-link' : '')} key={item.label}>
                  <span className="item-icon"><Icon name={item.icon} size={item.desc ? 18 : 15} /></span>
                  {item.desc
                    ? <span className="item-copy"><b>{linked(item)}</b><span>{item.desc}</span></span>
                    : <span>{linked(item)}</span>}
                </li>
              ))}
            </ul>
            {g.title && (
              <div className="copy">
                <p className="kicker"><span>{String(i + 1).padStart(2, '0')}</span><i />{g.kicker}</p>
                <h3>{g.title}</h3>
                <p className="text">{g.text}</p>
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}
