import { renderToString } from 'react-dom/server'
import { Portfolio } from './Portfolio'
import { person } from './data'

export function render(full: boolean, bundle: { file: string; css: string[] }, font: string) {
  const host = 'https://asifashi.github.io'
  const url = host + (full ? '/fullstack/' : '/')
  const role = full ? 'Senior Software Engineer' : person.role
  const title = person.name + ' · ' + role
  const description = full
    ? 'Software engineering in Riyadh. Explore MyShortAddress, a multi-tenant sales CRM, the erppluss cloud ERP, online stores and the infrastructure behind them.'
    : 'Asif Muhammed K builds Frappe and ERPNext systems in Riyadh. Explore seven production apps, retail POS, marketplace integrations, and cloud infrastructure.'
  const profile = {
    '@context': 'https://schema.org', '@type': 'Person', name: person.name, jobTitle: role,
    address: { '@type': 'PostalAddress', addressLocality: 'Riyadh', addressCountry: 'SA' },
    url, sameAs: [full ? host + '/' : host + '/fullstack/', person.github, person.linkedin],
    knowsAbout: ['ERPNext', 'Frappe Framework', 'Python', 'React', 'System design', 'DevOps', 'TypeScript', 'SaaS'],
  }
  const html = renderToString(<Portfolio full={full} />)
  return `<!doctype html>
<html lang="en" data-portfolio="${full ? 'fullstack' : 'erp'}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#0a0a0b">
  <link rel="canonical" href="${url}">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="profile">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${host}/visuals/share-${full ? 'fullstack' : 'erp'}.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${title}">
  <meta name="twitter:card" content="summary_large_image">
  <link data-bundle rel="preload" href="/${font}" as="font" type="font/woff2" crossorigin>
  <script>try{if(localStorage.getItem('asif-theme')==='light'){document.documentElement.dataset.theme='light';document.querySelector('meta[name=theme-color]').content='#f8f7f4'}}catch{}</script>
  <script type="application/ld+json">${JSON.stringify(profile)}</script>
  ${bundle.css.map(file => '<link data-bundle rel="stylesheet" href="/' + file + '">').join('\n  ')}
</head>
<body><div id="root">${html}</div><script type="module" src="/${bundle.file}"></script></body>
</html>\n`
}
