import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { links, site } from './src/config/site.ts'

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Fills the HTML head and writes robots.txt and sitemap.xml from src/config/site.ts. */
function siteMetadata(): Plugin {
  const origin = site.websiteUrl
  const image = `${origin ?? ''}/images/social-card.png`

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: site.name,
    description: site.description,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: site.operatingSystem,
    softwareVersion: site.storeVersion,
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', url: links.store },
    downloadUrl: links.store,
    installUrl: links.store,
    sameAs: [links.github],
    license: links.licence,
    author: { '@type': 'Person', name: site.copyrightHolder },
    ...(origin ? { url: `${origin}/`, image } : {}),
  }

  const meta = (attribute: 'name' | 'property', key: string, content: string) =>
    `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`

  const head = [
    `<title>${escapeHtml(site.title)}</title>`,
    meta('name', 'description', site.description),
    origin
      ? `<link rel="canonical" href="${origin}/" />`
      : '<!-- Canonical URL placeholder: set websiteUrl in src/config/site.ts -->',
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', site.name),
    meta('property', 'og:title', site.title),
    meta('property', 'og:description', site.description),
    ...(origin ? [meta('property', 'og:url', `${origin}/`)] : []),
    meta('property', 'og:image', image),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', `${site.name}. ${site.tagline}`),
    meta('name', 'twitter:card', 'summary_large_image'),
    `<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')

  return {
    name: 'site-metadata',
    transformIndexHtml: { order: 'pre', handler: (html) => html.replace('<!--site-head-->', head) },
    generateBundle() {
      if (this.environment.name !== 'client') return
      if (!origin) this.warn('websiteUrl is not set in src/config/site.ts, so SEO URLs are placeholders.')
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n${origin ? `\nSitemap: ${origin}/sitemap.xml\n` : ''}`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${origin ?? site.placeholderOrigin}/</loc></url>
</urlset>
`,
      })
    },
  }
}

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss(), siteMetadata()],
  build: { assetsInlineLimit: 0, copyPublicDir: !isSsrBuild },
}))
