/* The site's pages. Each one is its own HTML file (listed in vite.config.js);
   its <div id="root" data-page="…"> tells the app which page is open. */
export const PAGES = ['home', 'services', 'products', 'process', 'contact']

export const HREF = {
  home: './',
  services: 'services.html',
  products: 'products.html',
  process: 'process.html',
  contact: 'contact.html',
  quote: 'contact.html#quote',
}

const fromRoot = typeof document !== 'undefined' ? document.getElementById('root')?.dataset.page : ''
export const PAGE = PAGES.includes(fromRoot) ? fromRoot : 'home'
