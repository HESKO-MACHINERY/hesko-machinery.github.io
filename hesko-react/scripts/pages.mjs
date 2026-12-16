/* Writes the site's HTML pages, sitemap.xml, robots.txt and CNAME. Run by `npm run build` (and `npm run pages`).
   Each language has its own address, so search engines can index both:
     English  https://hesko-machinery.com/services.html
     Turkish  https://hesko-machinery.com/tr/services.html
   The pages are linked to each other with hreflang. Titles and descriptions are written into the HTML,
   so they are there before any script runs. SITE is the site's address: GitHub Pages serves it on the
   domain named in the CNAME file written below. */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

const SITE = 'https://hesko-machinery.com/'
const ROOT = resolve(import.meta.dirname, '..')
const UPDATED = new Date().toISOString().slice(0, 10)

const PAGES = [
  { page: 'home', file: 'index.html', priority: '1.0',
    en: ['HESKO Machinery — Import & Export, General Trading · Istanbul',
      'HESKO MACHİNERY SANAYİ OTOMOTİV TİCARET A.Ş. — import, export and general trading company based in Bakırköy, Istanbul. Machinery, automotive and industrial goods.'],
    tr: ['HESKO Machinery — İthalat ve İhracat, Genel Ticaret · İstanbul',
      'HESKO MACHİNERY SANAYİ OTOMOTİV TİCARET A.Ş. — Bakırköy, İstanbul merkezli ithalat, ihracat ve genel ticaret şirketi. Makine, otomotiv ve endüstriyel ürünler.'] },
  { page: 'services', file: 'services.html', priority: '0.8',
    en: ['Services — HESKO Machinery',
      'Import, export, sourcing, logistics coordination, documentation and quality control from HESKO Machinery, Istanbul.'],
    tr: ['Hizmetler — HESKO Machinery',
      'HESKO Machinery, İstanbul: ithalat, ihracat, tedarik, lojistik koordinasyonu, belgelendirme ve kalite kontrol.'] },
  { page: 'products', file: 'products.html', priority: '0.8',
    en: ['Products — HESKO Machinery',
      'Industrial machinery, automotive parts and equipment, spare parts, construction materials, tools and general goods supplied by HESKO Machinery.'],
    tr: ['Ürünler — HESKO Machinery',
      'HESKO Machinery’nin tedarik ettiği endüstriyel makineler, otomotiv parça ve ekipmanları, yedek parçalar, inşaat malzemeleri, el aletleri ve genel ticari mallar.'] },
  { page: 'process', file: 'process.html', priority: '0.7',
    en: ['How we work — HESKO Machinery',
      'Ten stages of a cross-border deal with HESKO Machinery: inquiry, sourcing, samples, contract, payment, production, quality, shipment, customs and delivery.'],
    tr: ['Nasıl çalışıyoruz — HESKO Machinery',
      'HESKO Machinery ile dış ticaret işleminin on aşaması: talep, tedarik, numune, sözleşme, ödeme, üretim, kalite, sevkiyat, gümrük ve teslimat.'] },
  { page: 'contact', file: 'contact.html', priority: '0.9',
    en: ['Contact — HESKO Machinery',
      'HESKO MACHİNERY A.Ş., Şenlikköy Mah. Yeşilköy Halkalı Cad. No: 93/2, Bakırköy / İstanbul. Request a quote for machinery, automotive and industrial goods.'],
    tr: ['İletişim — HESKO Machinery',
      'HESKO MACHİNERY A.Ş., Şenlikköy Mah. Yeşilköy Halkalı Cad. No: 93/2, Bakırköy / İstanbul. Makine, otomotiv ve endüstriyel ürünler için teklif isteyin.'] },
]
const LANGS = { en: { dir: '', locale: 'en_US' }, tr: { dir: 'tr/', locale: 'tr_TR' } }

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
// Public address of a page: the home page is the folder itself.
const url = (lang, file) => SITE + LANGS[lang].dir + (file === 'index.html' ? '' : file)

// Company facts for search engines: only what the site already states. Phone and email are added
// here once they are filled in src/company.js.
const organization = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': SITE + '#organization', name: 'HESKO Machinery',
      legalName: 'HESKO MACHİNERY SANAYİ OTOMOTİV TİCARET ANONİM ŞİRKETİ', url: SITE,
      logo: SITE + 'apple-touch-icon.png', image: SITE + 'og-image.png',
      description: 'Import, export and general trading company based in Bakırköy, Istanbul. Machinery, automotive and industrial goods.',
      address: { '@type': 'PostalAddress', streetAddress: 'Şenlikköy Mah. Yeşilköy Halkalı Cad. No: 93/2', addressLocality: 'Bakırköy',
        addressRegion: 'İstanbul', addressCountry: 'TR' } },
    { '@type': 'WebSite', '@id': SITE + '#website', name: 'HESKO Machinery', alternateName: 'HESKO', url: SITE,
      inLanguage: ['en', 'tr'], publisher: { '@id': SITE + '#organization' } },
  ],
}

// Turkish-speaking visitors who open an English page are sent to the Turkish one, as before, unless they
// picked English themselves. Runs before the page draws, so there is no flash. Crawlers stay put.
const toTurkish = `<script>try{var s=localStorage.getItem('hesko-lang'),n=(navigator.language||'').slice(0,2).toLowerCase();if(s==='tr'||(!s&&n==='tr'))location.replace('tr/'+location.pathname.split('/').pop()+location.hash)}catch(e){}</script>`

function html({ page, file }, lang, [title, description]) {
  const up = LANGS[lang].dir ? '../' : './'
  const other = lang === 'en' ? 'tr' : 'en'
  return `<!DOCTYPE html>
<html lang="${lang}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <link rel="canonical" href="${url(lang, file)}" />
    <link rel="alternate" hreflang="en" href="${url('en', file)}" />
    <link rel="alternate" hreflang="tr" href="${url('tr', file)}" />
    <link rel="alternate" hreflang="x-default" href="${url('en', file)}" />
    ${lang === 'en' ? toTurkish + '\n    ' : ''}<meta name="theme-color" content="#030710" />
    <link rel="apple-touch-icon" href="${up}apple-touch-icon.png" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="HESKO Machinery" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:url" content="${url(lang, file)}" />
    <meta property="og:image" content="${SITE}og-image.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="HESKO Machinery logo" />
    <meta property="og:locale" content="${LANGS[lang].locale}" />
    <meta property="og:locale:alternate" content="${LANGS[other].locale}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content="${SITE}og-image.png" />
    <link rel="icon" type="image/svg+xml" href="${up}favicon.svg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Onest:wght@200;300;400;500&display=swap" rel="stylesheet" />
${page === 'home' ? `    <script type="application/ld+json">${JSON.stringify(organization)}</script>\n` : ''}  </head>
  <body>
    <div id="root" data-page="${page}" data-lang="${lang}"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`
}

function write(path, text) {
  const full = resolve(ROOT, path)
  mkdirSync(dirname(full), { recursive: true })
  writeFileSync(full, text)
}

for (const p of PAGES) for (const lang of Object.keys(LANGS)) write(LANGS[lang].dir + p.file, html(p, lang, p[lang]))

const alternates = (file) => Object.keys(LANGS).map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${url(l, file)}" />`)
  .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${url('en', file)}" />`).join('\n')
write('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${PAGES.flatMap((p) => Object.keys(LANGS).map((lang) => `  <url>
    <loc>${url(lang, p.file)}</loc>
    <lastmod>${UPDATED}</lastmod>
    <priority>${p.priority}</priority>
${alternates(p.file)}
  </url>`)).join('\n')}
</urlset>
`)
write('public/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`)
// GitHub Pages reads the custom domain from this file at the root of the published site.
write('public/CNAME', new URL(SITE).hostname + '\n')

/* The list of HTML entry points for vite.config.js. */
export const ENTRIES = PAGES.flatMap((p) => Object.keys(LANGS).map((lang) => LANGS[lang].dir + p.file))
console.log(`pages: ${ENTRIES.length} HTML files, sitemap.xml, robots.txt and CNAME written`)
