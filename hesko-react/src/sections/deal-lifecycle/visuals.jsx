import { createContext, useContext, useId } from 'react'

const IdCtx = createContext('dg')

/* Diagram illustrations for each deal stage, drawn as SVG in the panel style of the original
   (dark navy card, mono labels, light-blue nodes). Labels come from i18n, so widths are measured. */

const CH = 7.3 // approx. width of one 12px mono glyph
const wOf = (label, min = 70) => Math.max(min, Math.round(label.length * CH + 26))

function Node({ x, y, label, w, h = 28, kind = 'outline', anchor = 'start' }) {
  const width = w || wOf(label)
  const left = anchor === 'middle' ? x - width / 2 : anchor === 'end' ? x - width : x
  return (
    <g className={'dg-node dg-' + kind}>
      <rect x={left} y={y - h / 2} width={width} height={h} rx={kind === 'pill' ? h / 2 : 4} />
      <text x={left + width / 2} y={y + 4} textAnchor="middle">{label}</text>
    </g>
  )
}

function Group({ x, y, w, h, label }) {
  return (
    <g className="dg-group">
      <rect x={x} y={y} width={w} height={h} rx="6" />
      {label && <><rect className="dg-tag" x={x + 12} y={y - 11} width={wOf(label, 40) - 6} height="22" rx="11" /><text className="dg-tag-text" x={x + 12 + (wOf(label, 40) - 6) / 2} y={y + 4} textAnchor="middle">{label}</text></>}
    </g>
  )
}

function Line({ d, dotted = false, arrow = true }) {
  const id = useContext(IdCtx)
  return <path className={'dg-line' + (dotted ? ' dotted' : '')} d={d} markerEnd={arrow ? `url(#${id}-arrow)` : undefined} />
}

function Frame({ children, title }) {
  const id = 'dg' + useId().replace(/[^a-zA-Z0-9]/g, '')
  return (
    <IdCtx.Provider value={id}>
    <svg className="diagram" viewBox="0 0 640 440" role="img" aria-label={title}>
      <defs>
        <marker id={`${id}-arrow`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 8 4 0 8z" fill="#7fc8ff" />
        </marker>
        <pattern id={`${id}-grid`} width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#7fc8ff22" /></pattern>
      </defs>
      <rect width="640" height="440" fill={`url(#${id}-grid)`} />
      {/* content kept inside the part of the card that stays on screen (the card bleeds off the right edge) */}
      <g transform="translate(10 26) scale(.86)">{children}</g>
    </svg>
    </IdCtx.Provider>
  )
}

function Inquiry({ v }) {
  const ys = [120, 180, 240, 300]
  return (
    <Frame title={v[4]}>
      {v.slice(0, 4).map((l, i) => <Node key={l} x={40} y={ys[i]} label={l} w={150} />)}
      {ys.map((y) => <Line key={y} d={`M190 ${y} C 240 ${y}, 240 210, 268 210`} arrow={false} />)}
      <Group x={268} y={170} w={170} h={80} label={v[4]} />
      <Node x={353} y={214} label="✓ ✓ ✓ ✓" w={110} kind="pill" anchor="middle" />
      <Line d="M438 210 H 486" />
      <Node x={490} y={210} label={v[5]} w={110} kind="solid" />
    </Frame>
  )
}

function Sourcing({ v }) {
  const ys = [120, 210, 300]
  return (
    <Frame title={v[5]}>
      <Node x={30} y={210} label={v[0]} w={110} kind="solid" />
      {ys.map((y) => <Line key={y} d={`M140 210 C 175 210, 175 ${y}, 204 ${y}`} />)}
      {[1, 2, 3].map((k, i) => <Node key={k} x={208} y={ys[i]} label={v[k]} w={136} />)}
      {ys.map((y) => <Line key={'b' + y} d={`M344 ${y} C 380 ${y}, 380 210, 404 210`} arrow={false} />)}
      <Group x={404} y={150} w={206} h={120} label={v[4]} />
      <Node x={507} y={210} label={v[5]} w={170} kind="solid" anchor="middle" />
    </Frame>
  )
}

function Contract({ v }) {
  return (
    <Frame title={v[0]}>
      <Group x={60} y={70} w={300} h={300} label={v[0]} />
      {v.slice(1, 5).map((l, i) => <Node key={l} x={210} y={130 + i * 62} label={l} w={240} kind={i === 0 ? 'solid' : 'outline'} anchor="middle" />)}
      <Line d="M360 220 H 418" />
      <Node x={422} y={220} label={v[5]} w={180} kind="pill" />
    </Frame>
  )
}

function Quality({ v }) {
  return (
    <Frame title={v[0]}>
      <Group x={50} y={80} w={330} h={280} label={v[0]} />
      {v.slice(1, 5).map((l, i) => (
        <g key={l}>
          <Node x={80} y={140 + i * 56} label={l} w={210} />
          <g className="dg-check"><circle cx={330} cy={140 + i * 56} r="13" /><path d={`M${324} ${140 + i * 56} l4 4 l8 -8`} /></g>
        </g>
      ))}
      <Line d="M380 220 H 420" />
      <Node x={424} y={220} label={v[5]} w={186} kind="solid" />
    </Frame>
  )
}

function Shipment({ v }) {
  const modes = v.slice(1, 5), docs = v.slice(5, 8)
  return (
    <Frame title={v[0]}>
      {modes.map((l, i) => <Node key={l} x={95 + i * 150} y={80} label={l} w={110} kind="pill" anchor="middle" />)}
      {modes.map((l, i) => <Line key={'m' + l} d={`M${95 + i * 150} 94 C ${95 + i * 150} 150, 320 140, 320 186`} dotted arrow={false} />)}
      <Node x={320} y={210} label={v[0]} w={160} kind="solid" anchor="middle" />
      {docs.map((l, i) => <Line key={'d' + l} d={`M320 224 C 320 270, ${110 + i * 210} 270, ${110 + i * 210} 314`} />)}
      {docs.map((l, i) => <Node key={l} x={110 + i * 210} y={330} label={l} w={196} anchor="middle" />)}
      <Node x={320} y={400} label={v[8]} w={130} kind="pill" anchor="middle" />
      <Line d="M110 344 C 110 400, 200 400, 254 400" dotted />
      <Line d="M530 344 C 530 400, 440 400, 386 400" dotted />
    </Frame>
  )
}

function Delivery({ v }) {
  const pts = [[60, 300], [170, 230], [290, 260], [400, 170], [500, 200], [585, 120]]
  const d = 'M' + pts.map((p) => p.join(' ')).join(' L ')
  return (
    <Frame title={v[5]}>
      <path className="dg-route" d={d} />
      <path className="dg-route-progress" d={d} pathLength="1" />
      {pts.map(([x, y], i) => (
        <g key={i} className={'dg-stop' + (i === 0 || i === pts.length - 1 ? ' end' : '')}>
          <circle cx={x} cy={y} r={i === 0 || i === pts.length - 1 ? 9 : 6} />
          <text x={x} y={y + (i % 2 ? -22 : 30)} textAnchor="middle">{v[i]}</text>
        </g>
      ))}
    </Frame>
  )
}

function Samples({ v }) {
  return (
    <Frame title={v[3]}>
      <Node x={40} y={140} label={v[0]} w={150} />
      <Node x={40} y={210} label={v[2]} w={150} kind="pill" />
      <Node x={40} y={280} label={v[1]} w={150} />
      {[140, 210, 280].map((y) => <Line key={y} d={`M190 ${y} C 230 ${y}, 230 210, 262 210`} arrow={false} dotted={y === 210} />)}
      <Group x={262} y={140} w={176} h={140} label={v[3]} />
      <Node x={350} y={192} label="A  ✓" w={110} kind="solid" anchor="middle" />
      <Node x={350} y={238} label="B  ✕" w={110} anchor="middle" />
      <Line d="M438 210 H 470" />
      <Node x={474} y={210} label={v[4]} w={wOf(v[4], 110)} kind="solid" />
    </Frame>
  )
}

function Payment({ v }) {
  return (
    <Frame title={v[0]}>
      <Group x={40} y={90} w={240} h={250} label={v[0]} />
      {v.slice(1, 4).map((l, i) => <Node key={l} x={160} y={160 + i * 62} label={l} w={196} kind={i === 0 ? 'solid' : 'pill'} anchor="middle" />)}
      <Line d="M280 215 H 318" />
      <Node x={322} y={215} label={v[4]} w={110} />
      <Line d="M432 215 H 450" />
      <Node x={454} y={215} label={v[5]} w={wOf(v[5], 120)} kind="solid" />
    </Frame>
  )
}

function Production({ v }) {
  const rows = [[v[1], 1], [v[2], 0.72], [v[3], 0.38]]
  return (
    <Frame title={v[0]}>
      <Group x={40} y={70} w={560} h={240} label={v[0]} />
      {rows.map(([l, p], i) => {
        const y = 130 + i * 62
        return (
          <g key={l}>
            <Node x={64} y={y} label={l} w={170} />
            <rect className="dg-bar" x={256} y={y - 5} width={270} height={10} rx={5} />
            <rect className="dg-bar-fill" x={256} y={y - 5} width={270 * p} height={10} rx={5} style={{ transitionDelay: `${0.35 + i * 0.15}s` }} />
            <text className="dg-pct" x={540} y={y + 4}>{Math.round(p * 100)}%</text>
          </g>
        )
      })}
      <Line d="M320 310 V 352" dotted />
      <Node x={320} y={372} label={v[4]} w={wOf(v[4], 140)} kind="pill" anchor="middle" />
    </Frame>
  )
}

function Customs({ v }) {
  return (
    <Frame title={v[0] + ' · ' + v[1]}>
      <Group x={30} y={110} w={240} h={200} />
      {v.slice(2, 5).map((l, i) => <Node key={l} x={150} y={150 + i * 60} label={l} w={216} anchor="middle" />)}
      <Line d="M270 210 C 290 210, 290 150, 306 150" />
      <Line d="M270 210 C 290 210, 290 270, 306 270" />
      <Node x={310} y={150} label={v[0]} w={168} />
      <Node x={310} y={270} label={v[1]} w={168} />
      <Line d="M478 150 C 500 150, 505 210, 520 210" arrow={false} />
      <Line d="M478 270 C 500 270, 505 210, 520 210" />
      <Node x={572} y={210} label={v[5]} w={Math.max(96, wOf(v[5], 96))} kind="solid" anchor="middle" />
    </Frame>
  )
}

const VISUALS = [Inquiry, Sourcing, Samples, Contract, Payment, Production, Quality, Shipment, Customs, Delivery]
const KEYS = ['inquiry', 'sourcing', 'samples', 'contract', 'payment', 'production', 'quality', 'shipment', 'customs', 'delivery']

export default function StageVisual({ index, labels }) {
  const V = VISUALS[index]
  return <V v={labels[KEYS[index]]} />
}
