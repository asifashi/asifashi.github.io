import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const shared = ['top', 'architecture', 'devops', 'experience', 'skills', 'contact']
const pages = [
  ['index.html', 'erp', ['apps', 'modules', 'beyond'], 'Asif_Muhammed_K_CV.pdf', 'Asif_Muhammed_K_CV_Software_Engineer.pdf'],
  ['fullstack/index.html', 'fullstack', ['products', 'stores', 'websites', 'integrations'], 'Asif_Muhammed_K_CV_Software_Engineer.pdf', 'Asif_Muhammed_K_CV.pdf'],
]
for (const [path, mode, specific, pdf, otherPdf] of pages) {
  const html = readFileSync(path, 'utf8')
  test(path + ' renders the expected content before hydration', () => {
    assert.ok(html.includes('data-portfolio="' + mode + '"'))
    assert.equal(html.match(/<h1>/g)?.length, 1)
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1])
    assert.equal(ids.length, new Set(ids).size, 'duplicate ids')
    for (const anchor of [...shared, ...specific]) assert.ok(ids.includes(anchor), anchor)
    assert.ok(html.includes('href="/cv/' + pdf + '"'))
    assert.ok(!html.includes('/cv/' + otherPdf), 'each page links only its own CV')
    assert.ok(!html.includes('_CV_FullStack.pdf'), 'old CV name')
    assert.ok(html.includes('/visuals/share-' + mode + '.png'))
    assert.ok(html.includes('/assets/portfolio-'))
    const json = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)
    assert.equal(JSON.parse(json[1])['@type'], 'Person')
  })

  test(path + ' includes the correct interactive hero', () => {
    const nodes = [...html.matchAll(/<button [^>]*data-app="([^"]+)"[^>]*aria-haspopup="dialog"/g)]
    const expected = mode === 'erp' ? ['hub', 'hr', 'market', 'pos', 'sync', 'wh'] : ['msa', 'fly', 'erp', 'market', 'sb', 'souk']
    assert.deepEqual(nodes.map(m => m[1]).sort(), expected.sort())
    if (mode === 'erp') {
      assert.match(html, /class="map-core" href="#architecture"/)
      assert.match(html, /<strong>ERPNext<\/strong><span>on Frappe<\/span>/)
    } else assert.match(html, /class="stack-wrap" href="#architecture"/)
  })

  test(path + ' links to existing files and sections', () => {
    const links = [...html.matchAll(/(?:src|href)="([/#][^"]*)"/g)].map(m => m[1])
    for (const link of links) {
      const [file, anchor] = link.split('#')
      const target = !file ? path : file.slice(1) + (file.endsWith('/') ? 'index.html' : '')
      assert.ok(existsSync(target), link)
      assert.ok(existsSync(join('.build/client', target)), 'Missing in preview ' + link)
      if (anchor) assert.ok(readFileSync(target, 'utf8').includes('id="' + anchor + '"'), link)
    }
    for (const file of ['visuals/stack-small.webp','visuals/share-' + mode + '.png']) assert.ok(existsSync(file), file)
    assert.equal(html, readFileSync(join('.build/client', path), 'utf8'))
  })
}
