// Escribe en dist/ un HTML por ruta e idioma, la 404, el sitemap y robots.txt.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')
const server = join(root, 'dist-server')

const { renderPage, outputPaths, outputFile, sitemapXml, robotsTxt } = await import(
  join(server, 'entry-server.js')
)
const template = await readFile(join(dist, 'index.html'), 'utf8')

const write = async (file, content) => {
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, content)
}

for (const url of outputPaths()) {
  await write(join(dist, outputFile(url)), renderPage(template, url))
}
await write(join(dist, 'sitemap.xml'), sitemapXml())
await write(join(dist, 'robots.txt'), robotsTxt())
await rm(server, { recursive: true })

// Las fuentes van con font-display: optional (plugin de vite.config.ts): con swap volverían los saltos.
for (const f of (await readdir(join(dist, 'assets'))).filter((f) => f.endsWith('.css'))) {
  if (/font-display:\s*swap/.test(await readFile(join(dist, 'assets', f), 'utf8'))) {
    throw new Error(`${f} lleva font-display: swap`)
  }
}

console.log(`Prerender: ${outputPaths().length} páginas, sitemap.xml y robots.txt`)
