// Writes dist/index.html (en) and dist/pl/index.html (pl) with the full page in HTML.
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'

const { render, CONTENT, EMAIL, LINKS, SITE } = await import('../dist-ssr/entry-server.js')
const template = await readFile('dist/index.html', 'utf8')
if (!template.includes('<!--app-->') || !template.includes('<!--head-->')) throw new Error('template markers missing')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const assets = await readdir('dist/assets')
const preload = (subset) => {
  const file = assets.find((f) => f.startsWith(`overpass-${subset}-wght-normal`))
  if (!file) throw new Error(`font subset missing: ${subset}`)
  return `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />`
}

function head(c) {
  const url = SITE + c.path
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Maciej Szulia',
    jobTitle: c.role,
    url,
    email: `mailto:${EMAIL}`,
    sameAs: [LINKS.linkedin, LINKS.github, LINKS.gitlab],
    knowsLanguage: ['pl', 'en', 'de'],
  }
  return [
    `<title>${esc(c.title)}</title>`,
    preload('latin'),
    ...(c.lang === 'pl' ? [preload('latin-ext')] : []),
    `<meta name="description" content="${esc(c.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="en" href="${SITE}/" />`,
    `<link rel="alternate" hreflang="pl" href="${SITE}/pl/" />`,
    `<meta property="og:type" content="profile" />`,
    `<meta property="og:title" content="${esc(c.title)}" />`,
    `<meta property="og:description" content="${esc(c.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE}/og.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:locale" content="${c.ogLocale}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')
}

for (const lang of ['en', 'pl']) {
  const c = CONTENT[lang]
  const html = template
    .replace('<html lang="en">', `<html lang="${lang}">`)
    .replace('<!--head-->', head(c))
    .replace('<!--app-->', render(lang))
  const out = lang === 'en' ? 'dist/index.html' : 'dist/pl/index.html'
  await mkdir(dirname(out), { recursive: true })
  await writeFile(out, html)
  console.log(`prerendered ${out} (${html.length} bytes)`)
}
