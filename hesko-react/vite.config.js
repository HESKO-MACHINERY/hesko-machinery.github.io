import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// One HTML file per page and language (English at the root, Turkish in tr/); they share the same app
// bundle. The files are written by scripts/pages.mjs, which `npm run build` runs first.
const pages = ['index', 'services', 'products', 'process', 'contact']
const entries = pages.flatMap((p) => [[p, `${p}.html`], [`tr-${p}`, `tr/${p}.html`]])

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    rolldownOptions: {
      input: Object.fromEntries(entries.map(([name, file]) => [name, resolve(import.meta.dirname, file)])),
    },
  },
})
