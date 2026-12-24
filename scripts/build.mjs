import { build } from 'vite'
import { cp, mkdir, readFile, readdir, writeFile, copyFile, unlink } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

// Build in a private staging area. The repository root is also the Pages publish
// directory, which contains independent pages, screenshots and downloadable CVs.
const out = resolve('.build/client')
const ssr = resolve('.build/server')
const entry = 'src/client.tsx'
await build({
  build: {
    outDir: out,
    manifest: true,
    rollupOptions: {
      input: entry,
      output: {
        entryFileNames: 'assets/portfolio-[hash].js',
        assetFileNames: 'assets/portfolio-[hash][extname]',
      },
    },
  },
})
await build({
  build: {
    outDir: ssr,
    ssr: 'src/render.tsx',
    rollupOptions: { output: { entryFileNames: 'render.mjs' } },
  },
})
const manifest = JSON.parse(await readFile(resolve(out, '.vite/manifest.json'), 'utf8'))
const bundle = manifest[entry]
const { render } = await import(pathToFileURL(resolve(ssr, 'render.mjs')))
const font = manifest['fonts/geist-latin.woff2'].file
const pages = [['index.html', render(false, bundle, font)], ['fullstack/index.html', render(true, bundle, font)]]
const assets = await readdir(resolve(out, 'assets'))
await mkdir('assets', { recursive: true })
await mkdir('fullstack', { recursive: true })
for (const asset of assets) await copyFile(resolve(out, 'assets', asset), resolve('assets', asset))
await mkdir(resolve(out, 'fullstack'), { recursive: true })
for (const [page, html] of pages) {
  await writeFile(page, html)
  await writeFile(resolve(out, page), html)
}
// Serve only public assets during local production previews.
for (const path of ['cv', 'ruwaqi', 'shots', 'visuals', 'favicon.svg', 'fonts/OFL.txt', '.nojekyll']) {
  await cp(path, resolve(out, path), { recursive: true })
}
for (const file of await readdir('assets')) {
  if (/^portfolio-[\w-]+\.(css|js|woff2)$/.test(file) && !assets.includes(file)) await unlink(resolve('assets', file))
}
console.log('Prerendered / and /fullstack/ for GitHub Pages.')
