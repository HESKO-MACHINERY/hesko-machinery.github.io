import { useState } from 'react'
import { useLang } from '../../i18n.jsx'
import { COMPANY, LINKS, INQUIRY_CHANNEL, sendInquiry } from '../../company.js'
import Tree from '../tree/Tree.jsx'
import Showcase from '../tree/Showcase.jsx'

const MAP_QUERY = 'Şenlikköy Mah. Yeşilköy Halkalı Cad. No:93/2 Bakırköy İstanbul'

function Field({ name, type = 'text', required = false, wide = false, area = false, autoComplete, onInput }) {
  const { t } = useLang()
  const id = 'contact-' + name
  const placeholder = t('contact.ph.' + name)
  const props = { id, name, required, autoComplete, onInput, maxLength: area ? 2000 : 200, placeholder: typeof placeholder === 'string' ? placeholder : undefined }
  return (
    <div className={'field' + (wide ? ' wide' : '')}>
      <label htmlFor={id}>{t('contact.f.' + name)}{!required && <span className="optional"> · {t('contact.optional')}</span>}</label>
      {area ? <textarea rows={4} {...props} /> : <input type={type} {...props} />}
    </div>
  )
}

function InquiryForm() {
  const { t } = useLang()
  const [status, setStatus] = useState(null)
  const clear = () => setStatus(null)
  function submit(e) {
    e.preventDefault()
    const f = e.currentTarget.elements
    const v = (k) => f[k].value.trim()
    if (!v('name') || !v('email') || !f.email.checkValidity() || !v('product')) { setStatus({ error: true, text: t('contact.invalid') }); return }
    const line = (k) => v(k) && `${t('contact.f.' + k)}: ${v(k)}`
    const ok = sendInquiry(t('foot.subject'), [
      line('name'), line('company'), line('email'), line('phone'), '',
      line('product'), line('quantity'), line('destination'),
      v('message') && '', v('message'),
    ])
    if (!ok) { setStatus({ error: true, text: t('foot.noChannel') }); return }
    setStatus({ error: false, text: INQUIRY_CHANNEL === 'email' ? t('foot.sentEmail') : t('foot.sentWa') })
  }
  return (
    <form className="card form" id="quote" onSubmit={submit} noValidate aria-labelledby="quote-title">
      <h2 id="quote-title">{t('contact.formTitle')}</h2>
      <p className="form-text">{t('contact.formText')}</p>
      <div className="fields">
        <Field name="name" required autoComplete="name" onInput={clear} />
        <Field name="company" autoComplete="organization" onInput={clear} />
        <Field name="email" type="email" required autoComplete="email" onInput={clear} />
        <Field name="phone" type="tel" autoComplete="tel" onInput={clear} />
        <Field name="product" required wide onInput={clear} />
        <Field name="quantity" onInput={clear} />
        <Field name="destination" onInput={clear} />
        <Field name="message" wide area onInput={clear} />
      </div>
      <div className="form-foot">
        {status && <div className={'form-message' + (status.error ? ' is-error' : '')} role="status">{status.text}</div>}
        <button type="submit">{t('contact.send')}</button>
      </div>
    </form>
  )
}

function Arrow() {
  return <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M11.9852 4L12 10.7704H10.9314V6.60741L10.9462 5.80741L4.74211 12L4 11.2444L10.2041 5.03704L9.47681 5.05185L5.21707 5.05185V4L11.9852 4Z" fill="currentColor" /></svg>
}

// What a request needs: the form's own fields, with their examples. Each row jumps to the form.
const REQUEST_FIELDS = [['product', 'machinery'], ['quantity', 'goods'], ['destination', 'logistics']]
// The first stages after a request (index in life.stages) and a picture for each.
const NEXT = [[0, 'customs'], [1, 'goods'], [2, 'quality']]

/* Contact page: every way to reach HESKO in one block, then the map and the request form,
   then what happens once a request is sent. Company fields that are still empty stay hidden. */
export default function Contact() {
  const { t, lang } = useLang()
  const stages = t('life.stages')
  const taxLine = COMPANY.taxNo ? (COMPANY.taxOffice ? `${COMPANY.taxOffice} / ${COMPANY.taxNo}` : COMPANY.taxNo) : ''
  const company = [
    { label: t('contact.legal'), desc: COMPANY.legalName, icon: 'docs' },
    { label: t('foot.reg'), desc: COMPANY.registryNo, icon: 'docs' },
    { label: t('foot.mersis'), desc: COMPANY.mersisNo, icon: 'docs' },
    { label: t('foot.tax'), desc: taxLine, icon: 'docs' },
    { label: t('contact.phone'), desc: COMPANY.phone, icon: 'phone', href: LINKS.tel },
    { label: t('contact.email'), desc: COMPANY.email, icon: 'mail', href: LINKS.mailto },
    { label: 'WhatsApp', desc: LINKS.wa && COMPANY.phone, icon: 'inquiry', href: LINKS.wa },
    { label: 'Telegram', desc: LINKS.tg && COMPANY.phone, icon: 'inquiry', href: LINKS.tg },
  ].filter((item) => item.desc)
  const groups = [
    { name: t('menu.office'), icon: 'pin', items: [
      { label: t('contact.address'), desc: COMPANY.address.join(', '), icon: 'pin' },
      { label: t('foot.map'), desc: t('foot.location'), icon: 'map', href: LINKS.map },
    ] },
    { name: t('contact.formTitle'), icon: 'inquiry', items: REQUEST_FIELDS.map(([field, icon]) => (
      { label: t('contact.f.' + field), desc: t('contact.ph.' + field), icon, href: '#quote' })) },
    { name: t('contact.details'), icon: 'docs', items: company },
  ]
  const next = NEXT.map(([i, shape]) => ({ shape, kicker: String(i + 1).padStart(2, '0'), title: stages[i].name, text: stages[i].lead, list: stages[i].features }))

  return (
    <section className="contact" aria-labelledby="reach-title">
      <div className="container">
        <header className="heading-row">
          <h2 id="reach-title">{t('contact.reachTitle')}</h2>
          <a className="quote" href="#quote"><span>{t('contact.formTitle')}</span><Arrow /></a>
        </header>
        <div className="tree-wrap"><Tree groups={groups} label={t('contact.reachTitle')} lang={lang} /></div>

        <div className="reach">
          <div className="card map-card">
            <div className="map">
              <iframe title={t('contact.mapTitle')} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=15&hl=${lang}&output=embed`} />
            </div>
            <div className="map-foot">
              <div>
                <p className="kicker">{t('menu.office')}</p>
                <p className="map-address">{COMPANY.address[0]}<br />{COMPANY.address[1]}</p>
                <p className="map-coords">{t('foot.location')}</p>
              </div>
              <a className="map-open" href={LINKS.map} target="_blank" rel="noreferrer">{t('foot.map')}<Arrow /></a>
            </div>
          </div>
          <InquiryForm />
        </div>

        <Showcase id="after-request" title={t('contact.nextTitle')} cards={next} />
      </div>
    </section>
  )
}
