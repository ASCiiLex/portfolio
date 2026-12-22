// Escribe en dist/ un HTML por ruta e idioma, la 404, el sitemap y robots.txt.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')
const server = join(root, 'dist-server')

const { renderPage, outputPaths, NOT_FOUND, sitemapXml, robotsTxt } = await import(
  join(server, 'entry-server.js')
)
const template = await readFile(join(dist, 'index.html'), 'utf8')

const write = async (file, content) => {
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, content)
}

for (const url of outputPaths()) {
  const file = url === NOT_FOUND ? join(dist, '404.html') : join(dist, url, 'index.html')
  await write(file, renderPage(template, url))
}
await write(join(dist, 'sitemap.xml'), sitemapXml())
await write(join(dist, 'robots.txt'), robotsTxt())
await rm(server, { recursive: true })

console.log(`Prerender: ${outputPaths().length} páginas, sitemap.xml y robots.txt`)
