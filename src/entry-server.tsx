import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { App } from './App'
import { LANGS, localize, pagePaths } from './routes'
import { headTags, pageMeta } from './seo'

export { robotsTxt, sitemapXml } from './seo'

// Ruta de la 404: no existe, así que pinta NotFound.
export const NOT_FOUND = '/404'

// Todas las rutas que se escriben en dist/, en los dos idiomas, más la 404.
export const outputPaths = () => [
  ...pagePaths().flatMap((base) => LANGS.map((l) => localize(base, l))),
  NOT_FOUND,
]

// Archivo de dist/ de cada ruta. Cloudflare (html_handling auto-trailing-slash) sirve /ruta desde
// ruta.html tal cual; con ruta/index.html redirigiría a /ruta/ y la URL canónica no respondería 200.
export const outputFile = (url: string) =>
  url === NOT_FOUND
    ? '404.html'
    : url.endsWith('/')
      ? `${url.slice(1)}index.html`
      : `${url.slice(1)}.html`

const HTML = '<html lang="es">'
const HEAD = '<!--head-->'
const ROOT = '<div id="root"></div>'

// HTML completo de una ruta a partir del index.html compilado por Vite.
export function renderPage(template: string, url: string): string {
  for (const mark of [HTML, HEAD, ROOT]) {
    if (!template.includes(mark)) throw new Error(`Falta ${mark} en index.html`)
  }
  const meta = pageMeta(url)
  const app = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
  return template
    .replace(HTML, `<html lang="${meta.lang}">`)
    .replace(HEAD, headTags(meta))
    .replace(ROOT, `<div id="root" data-path="${url}">${app}</div>`)
}
