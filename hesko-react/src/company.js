/* ════════════════════════════════════════════════════════════
   COMPANY DATA: fill in these fields.
   Empty fields stay hidden on the site.
   ════════════════════════════════════════════════════════════ */
export const COMPANY = {
  legalName: 'HESKO MACHİNERY SANAYİ OTOMOTİV TİCARET ANONİM ŞİRKETİ',
  address: ['Şenlikköy Mah. Yeşilköy Halkalı Cad. No: 93/2', 'Bakırköy / İstanbul, Türkiye'],
  registryNo: '',   // Ticaret Sicil No.
  mersisNo:   '',   // MERSİS No.
  taxOffice:  '',   // Vergi Dairesi
  taxNo:      '',   // Vergi No.
  phone:      '',   // e.g. "+90 5xx xxx xx xx" (also used for WhatsApp / Telegram)
  email:      '',   // inquiries are sent here
  whatsapp:   true,
  telegram:   true,
}

const digits = (s) => String(s || '').replace(/\D/g, '')
const phoneDigits = digits(COMPANY.phone)

export const LINKS = {
  tel: phoneDigits ? `tel:+${phoneDigits}` : '',
  mailto: COMPANY.email ? `mailto:${COMPANY.email}` : '',
  wa: phoneDigits && COMPANY.whatsapp ? `https://wa.me/${phoneDigits}` : '',
  tg: phoneDigits && COMPANY.telegram ? `https://t.me/+${phoneDigits}` : '',
  map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Şenlikköy Mah. Yeşilköy Halkalı Cad. No:93/2 Bakırköy İstanbul'),
}

/** Which channel the inquiry forms use: email first, otherwise WhatsApp. Empty string if neither is set. */
export const INQUIRY_CHANNEL = COMPANY.email ? 'email' : LINKS.wa ? 'wa' : ''

/** Opens the user's mail app or WhatsApp with the inquiry prefilled. Returns false if no channel is configured. */
export function sendInquiry(subject, lines) {
  const body = lines.filter(Boolean).join('\n')
  if (INQUIRY_CHANNEL === 'email') {
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    return true
  }
  if (INQUIRY_CHANNEL === 'wa') {
    window.open(`${LINKS.wa}?text=${encodeURIComponent(subject + '\n\n' + body)}`, '_blank', 'noopener')
    return true
  }
  return false
}
