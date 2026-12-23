// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { site } from './content/site'
import { NOT_FOUND, outputFile, outputPaths, renderPage } from './entry-server'
import { robotsTxt, sitemapXml } from './seo'

const template = `<!doctype html><html lang="es"><head><!--head--></head><body><div id="root"></div></body></html>`

describe('prerender', () => {
  it('un caso lleva su propio <title>, og:title, canonical y hreflang', () => {
    const html = renderPage(template, '/proyectos/revealless')
    const title = 'RevealLess · Caso de estudio · Alejandro Sánchez Cuétara'
    expect(html).toContain(`<title>${title}</title>`)
    expect(html).toContain(`<meta property="og:title" content="${title}" />`)
    expect(html).toContain(`<link rel="canonical" href="${site.url}/proyectos/revealless" />`)
    expect(html).toContain(
      `<link rel="alternate" hreflang="en" href="${site.url}/en/proyectos/revealless" />`,
    )
    expect(html).toContain(`<meta property="og:image" content="${site.url}/og/default-es.png" />`)
    expect(html).toContain('<meta name="twitter:card" content="summary_large_image" />')
    // El contenido va renderizado, no solo las etiquetas.
    expect(html).toMatch(/<h1[^>]*>RevealLess<\/h1>/)
    expect(html).toContain('<div id="root" data-path="/proyectos/revealless">')
  })

  it('la versión inglesa cambia lang, título e imagen', () => {
    const html = renderPage(template, '/en/proyectos/revealless')
    expect(html).toContain('<html lang="en">')
    expect(html).toContain('<title>RevealLess · Case study · Alejandro Sánchez Cuétara</title>')
    expect(html).toContain(`content="${site.url}/og/default-en.png"`)
    expect(html).toContain(`<meta property="og:locale" content="en_GB" />`)
  })

  it('el HTML prerenderizado sale con el conmutador en oscuro', () => {
    expect(renderPage(template, '/')).toContain('aria-label="Cambiar a modo claro"')
  })

  it('la 404 no se indexa ni declara canonical', () => {
    const html = renderPage(template, NOT_FOUND)
    expect(html).toContain('<meta name="robots" content="noindex" />')
    expect(html).toContain(
      '<title>Página no encontrada · Page not found · Alejandro Sánchez Cuétara</title>',
    )
    expect(html).not.toContain('rel="canonical"')
  })

  it('falla si la plantilla pierde sus marcas', () => {
    expect(() => renderPage('<html lang="es"></html>', '/')).toThrow(/Falta/)
  })

  it('genera todas las rutas en los dos idiomas y el sitemap con hreflang', () => {
    expect(outputPaths()).toEqual([
      '/',
      '/en/',
      '/proyectos/revealless',
      '/en/proyectos/revealless',
      '/proyectos/sistema-inventario',
      '/en/proyectos/sistema-inventario',
      '/proyectos/madrid-hand',
      '/en/proyectos/madrid-hand',
      '/privacidad',
      '/en/privacidad',
      NOT_FOUND,
    ])
    const xml = sitemapXml()
    expect(xml.match(/<url>/g)).toHaveLength(10)
    expect(xml).toContain(`<loc>${site.url}/en/</loc>`)
    expect(robotsTxt()).toContain(`Sitemap: ${site.url}/sitemap.xml`)
  })

  it('escribe cada ruta en un archivo que Cloudflare sirve sin redirigir', () => {
    expect(outputFile('/')).toBe('index.html')
    expect(outputFile('/en/')).toBe('en/index.html')
    expect(outputFile('/proyectos/revealless')).toBe('proyectos/revealless.html')
    expect(outputFile('/en/privacidad')).toBe('en/privacidad.html')
    expect(outputFile(NOT_FOUND)).toBe('404.html')
  })
})
