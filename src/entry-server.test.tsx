// @vitest-environment node
/// <reference types="node" />
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import og from './content/og.json'
import { site } from './content/site'
import { NOT_FOUND, outputFile, outputPaths, renderPage } from './entry-server'
import { contents, LANGS, publishedCases } from './routes'
import { pageMeta, robotsTxt, sitemapXml } from './seo'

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
    expect(html).toContain(
      `<meta property="og:image" content="${site.url}${og['revealless-es'].path}" />`,
    )
    expect(html).toContain('<meta name="twitter:card" content="summary_large_image" />')
    // El contenido va renderizado, no solo las etiquetas.
    expect(html).toMatch(/<h1[^>]*>RevealLess<\/h1>/)
    expect(html).toContain('<div id="root" data-path="/proyectos/revealless">')
  })

  it('la versión inglesa cambia lang, título e imagen', () => {
    const html = renderPage(template, '/en/proyectos/revealless')
    expect(html).toContain('<html lang="en">')
    expect(html).toContain('<title>RevealLess · Case study · Alejandro Sánchez Cuétara</title>')
    expect(html).toContain(`content="${site.url}${og['revealless-en'].path}"`)
    expect(html).toContain(`<meta property="og:locale" content="en_GB" />`)
  })

  it('las páginas sin imagen propia usan la Open Graph por defecto de su idioma', () => {
    expect(renderPage(template, '/en/privacidad')).toContain(
      `content="${site.url}${og['default-en'].path}"`,
    )
  })

  // Solo lista las rutas: Vite no carga los archivos hasta que se llama a cada import.
  const inPublic = Object.keys(import.meta.glob('/public/**/*'))

  it('ninguna página pasa de 125 caracteres en su description (y og:description)', () => {
    const long = outputPaths()
      .map((u) => [u, pageMeta(u).description] as const)
      .filter(([, d]) => d.length > 125)
    expect(long).toEqual([])
  })

  it('ningún archivo de public/ cuelga de una carpeta con la ruta de una página', () => {
    // Cloudflare podría tratar /proyectos/x como carpeta y redirigir a /proyectos/x/.
    const pages = outputPaths().filter((u) => u !== NOT_FOUND && !u.endsWith('/'))
    expect(inPublic.filter((f) => pages.some((u) => f.startsWith(`/public${u}/`)))).toEqual([])
  })

  it('cada caso publicado tiene en public/ su portada (WebP y JPEG) y su Open Graph por idioma', () => {
    const images: Record<string, { path: string } | undefined> = og
    for (const lang of LANGS) {
      for (const c of publishedCases(contents[lang])) {
        const files = [`${c.card}.webp`, `${c.card}.jpg`, images[`${c.slug}-${lang}`]?.path]
        for (const f of files) expect(inPublic, f).toContain(`/public${f}`)
      }
    }
  })

  it('cada Open Graph lleva en el nombre el hash de su contenido, y en public/og no sobra ninguna', () => {
    // Si la imagen cambia sin cambiar el nombre, LinkedIn seguiría enseñando la de su caché.
    for (const [name, { path }] of Object.entries(og)) {
      const hash = createHash('sha256')
        .update(readFileSync(`./public${path}`))
        .digest('hex')
      expect(path).toBe(`/og/${name}.${hash.slice(0, 8)}.png`)
    }
    expect(inPublic.filter((f) => f.startsWith('/public/og/')).sort()).toEqual(
      Object.values(og)
        .map((i) => `/public${i.path}`)
        .sort(),
    )
  })

  it('cada página declara en og:image:width y og:image:height lo que mide su Open Graph, de menos de 5 MB', () => {
    for (const url of outputPaths()) {
      const html = renderPage(template, url)
      const tag = (k: string) => html.match(new RegExp(`og:image${k}" content="([^"]+)"`))?.[1]
      const png = readFileSync(`./public${tag('')?.replace(site.url, '')}`)
      // Ancho y alto van en la cabecera IHDR, en los bytes 16 a 23.
      expect([png.readUInt32BE(16), png.readUInt32BE(20)].map(String), url).toEqual([
        tag(':width'),
        tag(':height'),
      ])
      expect(png.length, url).toBeLessThan(5 * 1024 * 1024)
    }
  })

  it('la Open Graph de la portada va a 1200×630 y las de los casos, a doble densidad', () => {
    // A 2400 de ancho, el texto pequeño de la portada pierde trazos al reducirlo para el feed.
    for (const [name, { width, height }] of Object.entries(og))
      expect([width, height], name).toEqual(
        name.startsWith('default-') ? [1200, 630] : [2400, 1260],
      )
  })

  it('cada captura y portada de vídeo tiene en public/ su WebP y su JPEG en cada ancho', () => {
    for (const lang of LANGS) {
      for (const c of publishedCases(contents[lang])) {
        const imgs = [c.cover, ...c.shots].flatMap((s) => (s.image ? [s.image] : []))
        if (c.video) imgs.push(c.video.poster)
        for (const img of imgs) {
          for (const w of img.widths) {
            for (const ext of ['webp', 'jpg']) {
              expect(inPublic).toContain(`/public${img.src}-${w}.${ext}`)
            }
          }
        }
      }
    }
  })

  it('el caso de RevealLess no usa una captura como Open Graph ni carga YouTube al servirse', () => {
    const html = renderPage(template, '/proyectos/revealless')
    expect(html).toContain(
      '<meta property="og:image" content="' + site.url + og['revealless-es'].path + '" />',
    )
    expect(html).toContain('video-portada-1280.jpg')
    expect(html).toContain('fichas-personaje-1871.jpg')
    expect(html).not.toMatch(/<iframe|youtube(-nocookie)?\.com\/embed|ytimg|googlevideo/)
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

describe('fuentes', () => {
  // Del disco: Vitest vacía las importaciones de CSS, también con ?raw.
  const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8')

  it('index.html precarga fuentes de Fontsource que existen, como font/woff2 con crossorigin', () => {
    const preloads = [...read('../index.html').matchAll(/<link\s+rel="preload"[^>]*>/g)].map(
      ([tag]) => tag,
    )
    expect(preloads).toHaveLength(3)
    for (const tag of preloads) {
      const href = tag.match(/href="([^"]+)"/)![1]
      expect(href).toMatch(/^\/node_modules\/@fontsource-variable\/.+-latin-wght-normal\.woff2$/)
      expect(existsSync(new URL(`..${href}`, import.meta.url)), href).toBe(true)
      expect(tag).toContain('as="font"')
      expect(tag).toContain('type="font/woff2"')
      expect(tag).toContain('crossorigin')
    }
  })

  it('cada fuente web tiene detrás su respaldo ajustado, declarado con @font-face', () => {
    const css = read('./styles.css')
    for (const family of ['Space Grotesk', 'Inter', 'JetBrains Mono']) {
      expect(css).toMatch(new RegExp(`'${family} Variable', '${family} Fallback',`))
      expect(css).toMatch(new RegExp(`font-family: '${family} Fallback';[^}]+size-adjust:`))
    }
  })

  it('las fuentes de texto tienen además un respaldo con Roboto, para Android, en regular y negrita', () => {
    const css = read('./styles.css')
    for (const family of ['Space Grotesk', 'Inter']) {
      expect(css).toMatch(new RegExp(`'${family} Fallback',\\s+'${family} Fallback Roboto',`))
      for (const weight of ['100 500', '600 900']) {
        expect(css).toMatch(
          new RegExp(
            `font-family: '${family} Fallback Roboto';\\s+src: [^;]*local\\('Roboto'\\)[^}]+font-weight: ${weight};[^}]+size-adjust:`,
          ),
        )
      }
    }
  })
})
