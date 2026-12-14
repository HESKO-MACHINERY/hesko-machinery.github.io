# HESKO Machinery website

Website of HESKO MACHİNERY SANAYİ OTOMOTİV TİCARET A.Ş., an import, export and general trading company in Bakırköy, İstanbul. English, Turkish and Russian.

Preview: https://hesko-machinery.github.io/ (the static version is at `/static/`).

## What is in this repository

| Path | What it is |
|---|---|
| `hesko-react/` | Main site: React + Vite, five pages (home, services, products, process, contact) |
| `index.html`, `about.html`, `services.html`, `products.html`, `process.html`, `contact.html`, `styles.css`, `script.js` | Static version of the site: plain HTML, CSS and JavaScript, opens without a build |
| `brand/` | Logo files with a transparent background (SVG and PNG, black and white) |
| `Hesko Machinery Logo.png` | Original logo file |

## Company data

Trade registry number, MERSİS, tax office and number, phone and email are not filled in yet. Fields left empty stay hidden on the site.

- React site: `hesko-react/src/company.js`
- Static site: the `COMPANY` object at the top of `script.js`

The request forms send through email if one is set, otherwise through WhatsApp (needs the phone number).

## Run the React site

```bash
cd hesko-react
npm install
npm run dev       # development server
npm run build     # production build in hesko-react/dist
```

## Publishing

The `gh-pages` branch holds the built site that GitHub Pages serves: `hesko-react/dist` at the root and the static version under `static/`.
