# HESKO Machinery website

Website of HESKO MACHİNERY SANAYİ OTOMOTİV TİCARET A.Ş., an import, export and general trading company in Bakırköy, İstanbul. English and Turkish.

Site: https://hesko-machinery.com/ (served by GitHub Pages from the `gh-pages` branch; the domain is registered at Hostinger)

## What is in this repository

| Path | What it is |
|---|---|
| `hesko-react/` | The site: React + Vite, five pages (home, services, products, process, contact) in English, and the same five in Turkish under `tr/` |
| `brand/` | Logo files with a transparent background (SVG and PNG, black and white) |
| `Hesko Machinery Logo.png` | Original logo file |

## Company data

Trade registry number, MERSİS, tax office and number, phone and email are not filled in yet. Fields left empty stay hidden on the site. They are set in `hesko-react/src/company.js`.

The request forms send through email if one is set, otherwise through WhatsApp (needs the phone number).

## Languages and search engines

Each language has its own addresses, so search engines index both: `services.html` is English, `tr/services.html` is Turkish. The HTML pages, `sitemap.xml`, `robots.txt` and the `CNAME` file are written by `hesko-react/scripts/pages.mjs`, which also holds each page's title and description. Edit them there, not in the HTML files. The site's address is `SITE` in that script.

## Run the React site

```bash
cd hesko-react
npm install
npm run dev       # development server
npm run build     # writes the pages, then the production build in hesko-react/dist
```

## Publishing

The `gh-pages` branch holds the built site that GitHub Pages serves: the contents of `hesko-react/dist`.
