import { LOGO_W, LOGO_H, MARK_D, WORD_D, SUB_D, MARK_BOX } from './brand.js'

/* Line icons shared by the sections (24×24, stroke = currentColor). */
const P = {
  machinery: <><path d="M3 20V11l5 3v-3l5 3v-3l5 3V4h3v16z"/><path d="M3 20h18"/></>,
  automotive: <><path d="M3 15v-3l2.5-5h11l4 5H21v3z"/><circle cx="7.5" cy="16" r="2"/><circle cx="17" cy="16" r="2"/><path d="M6 12h13"/></>,
  parts: <><circle cx="12" cy="12" r="3.5"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/></>,
  construction: <><path d="M3 21h18M5 21V10h14v11M5 10l7-6 7 6M9.5 21v-6h5v6"/></>,
  tools: <><path d="M14.5 3.5a4 4 0 0 0-3.6 5.5L3.5 16.4l4.1 4.1 7.4-7.4a4 4 0 0 0 5.5-3.6l-2.6 1-2.6-2.6z"/></>,
  goods: <><path d="M3 7.5 12 3.5l9 4v9l-9 4-9-4z"/><path d="M3 7.5l9 4 9-4M12 11.5v9"/></>,
  sea: <><path d="M3 17.5c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 4.5 0 3-1 4.5 0"/><path d="M5 14.5 4 10h16l-1.5 4.5M7 10V6h6v4M15 10V7.5h3V10"/></>,
  road: <><path d="M2.5 16.5V7h11v9.5M13.5 10H18l3.5 3.5v3h-8"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></>,
  rail: <><rect x="6" y="3" width="12" height="13" rx="2.5"/><path d="M6 10h12M9.5 13.2h.01M14.5 13.2h.01M8 21l2-3.5M16 21l-2-3.5"/></>,
  air: <><path d="M2.5 13.5 21 7.5c.9-.3 1.4.7.7 1.3l-6.2 4.7-2.5 7-2-1 .3-5.2-5.3 1.3-1.6 2.3-1.4-.6.9-3.5z"/></>,
  customs: <><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M9.5 12h6M9.5 15.5h6M9.5 8.5H12"/></>,
  quality: <><path d="M12 3 4.5 6v5.5c0 4.5 3.2 8.2 7.5 9.5 4.3-1.3 7.5-5 7.5-9.5V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></>,
  import: <><path d="M4 13v7h16v-7"/><path d="M12 3v11M7.5 9.5 12 14l4.5-4.5"/></>,
  export: <><path d="M4 13v7h16v-7"/><path d="M12 14V3M7.5 7.5 12 3l4.5 4.5"/></>,
  sourcing: <><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5.5 5.5"/></>,
  logistics: <><circle cx="5.5" cy="18" r="2"/><circle cx="18.5" cy="6" r="2"/><path d="M7.5 18h7a3.5 3.5 0 0 0 0-7h-5a3.5 3.5 0 0 1 0-7h7"/></>,
  docs: <><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M9.5 12h6M9.5 15.5h6"/></>,
  pin: <><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></>,
  inquiry: <><path d="M4 5.5h16v10.5h-9l-4.5 3.5V16H4z"/><path d="M8 9.5h8M8 12.5h5"/></>,
  payment: <><rect x="3" y="6" width="18" height="12.5" rx="2"/><path d="M3 10h18M6.5 14.5h4"/></>,
  map: <><path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z"/><path d="M9 4v13.5M15 6.5V20"/></>,
  phone: <><path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/></>,
  mail: <><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m3.5 7 8.5 6.5L20.5 7"/></>,
}

export function Icon({ name, size = 24, className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {P[name]}
    </svg>
  )
}


/* The company's H mark (from the logo), centred in a square box. */
const [mx, my, mw, mh] = MARK_BOX, mside = Math.max(mw, mh)
export function HeskoMark({ size = 24, color = '#7fc8ff' }) {
  return (
    <svg width={size} height={size} viewBox={`${mx - (mside - mw) / 2} ${my - (mside - mh) / 2} ${mside} ${mside}`} aria-hidden="true">
      <path fill={color} fillRule="evenodd" d={MARK_D} />
    </svg>
  )
}

/* Full lockup: H mark + HESKO + MACHINERY. Colour follows `color` in CSS. */
export function HeskoLogo({ className, title = 'HESKO Machinery' }) {
  return (
    <svg className={className} viewBox={`0 0 ${LOGO_W} ${LOGO_H}`} role="img" aria-label={title}>
      <path fill="currentColor" fillRule="evenodd" d={MARK_D + WORD_D + SUB_D} />
    </svg>
  )
}

export const DiagonalArrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M11.9852 4L12 10.7704H10.9314V6.60741L10.9462 5.80741L4.74211 12L4 11.2444L10.2041 5.03704L9.47681 5.05185L5.21707 5.05185V4L11.9852 4Z" fill="currentColor"/></svg>
)
