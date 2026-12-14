import { useState } from 'react'
import { useLang } from '../../i18n.jsx'
import { COMPANY, LINKS, INQUIRY_CHANNEL, sendInquiry } from '../../company.js'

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

/* Contact page: company details and the map on the left, the request form on the right. */
export default function Contact() {
  const { t, lang } = useLang()
  const taxLine = COMPANY.taxNo ? (COMPANY.taxOffice ? `${COMPANY.taxOffice} / ${COMPANY.taxNo}` : COMPANY.taxNo) : ''
  const rows = [
    [t('contact.legal'), COMPANY.legalName],
    [t('contact.address'), <>{COMPANY.address[0]}<br />{COMPANY.address[1]}</>],
    [t('foot.reg'), COMPANY.registryNo],
    [t('foot.mersis'), COMPANY.mersisNo],
    [t('foot.tax'), taxLine],
    [t('contact.phone'), COMPANY.phone && <a href={LINKS.tel}>{COMPANY.phone}</a>],
    [t('contact.email'), COMPANY.email && <a href={LINKS.mailto}>{COMPANY.email}</a>],
  ].filter(([, v]) => v)
  const actions = [
    LINKS.wa && [LINKS.wa, 'WhatsApp'],
    LINKS.tg && [LINKS.tg, 'Telegram'],
    [LINKS.map, t('foot.map')],
  ].filter(Boolean)

  return (
    <section className="contact" aria-label={t('pages.contact.name')}>
      <div className="container">
        <div className="info">
          <div className="card details">
            <h2>{t('contact.details')}</h2>
            <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <div className="actions">
              {actions.map(([href, label]) => <a key={label} className="action" href={href} target="_blank" rel="noreferrer">{label} ↗</a>)}
            </div>
          </div>
          <div className="map">
            <iframe title={t('contact.mapTitle')} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=15&hl=${lang}&output=embed`} />
          </div>
        </div>
        <InquiryForm />
      </div>
    </section>
  )
}
