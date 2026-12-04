import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { products } from './src/data/products.js'

// URL publique du site. Priorité à SITE_URL (domaine personnalisé), puis à l'URL
// de production que Vercel expose pendant le build. Vide en local.
const rawUrl =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : '')
const siteUrl = rawUrl.replace(/\/+$/, '')

const sitemapPaths = [
  '/',
  '/boutique',
  '/collections',
  '/contact',
  ...products.map((product) => `/produit/${product.slug}`),
]

// Ajoute og:image / og:url, puis génère robots.txt et sitemap.xml avec l'URL réelle.
function seo() {
  return {
    name: 'vms-seo',
    transformIndexHtml(html) {
      const image = `${siteUrl}/og-image.jpg`
      const tags = [
        `<meta property="og:image" content="${image}" />`,
        `<meta name="twitter:image" content="${image}" />`,
      ]
      if (siteUrl) tags.push(`<meta property="og:url" content="${siteUrl}/" />`)
      return html.replace('</head>', `    ${tags.join('\n    ')}\n  </head>`)
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /']
      if (siteUrl) robots.push('', `Sitemap: ${siteUrl}/sitemap.xml`)
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots.join('\n') + '\n' })

      if (siteUrl) {
        const urls = sitemapPaths
          .map((path) => `  <url><loc>${siteUrl}${path === '/' ? '/' : path}</loc></url>`)
          .join('\n')
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        })
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), seo()],
  define: {
    __SITE_URL__: JSON.stringify(siteUrl),
  },
})
