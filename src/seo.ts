import og from './content/og.json'
import { site } from './content/site'
import type { Lang, Seo } from './content/types'
import { basePath, contents, langOf, LANGS, localize, pagePaths, publishedCases } from './routes'

// Open Graph de `npm run og`: ruta con el hash de su contenido, ancho y alto.
interface OgImage {
  path: string
  width: number
  height: number
}
const ogImages: Record<string, OgImage | undefined> = og

export interface PageMeta extends Seo {
  lang: Lang
  path: string
  image: OgImage
  // Sin versiones en otro idioma ni canonical: la 404.
  indexable: boolean
}

export const absolute = (path: string) => `${site.url}${path}`

const OG_LOCALE: Record<Lang, string> = { es: 'es_ES', en: 'en_GB' }

// Metadatos de cualquier ruta; la misma lógica sirve al prerender y al cliente.
export function pageMeta(pathname: string): PageMeta {
  const lang = langOf(pathname)
  const t = contents[lang]
  const base = basePath(pathname)
  const page = (seo: Seo, image?: OgImage): PageMeta => ({
    ...seo,
    lang,
    path: localize(base, lang),
    image: image ?? og[`default-${lang}` as const],
    indexable: true,
  })

  if (base === '/') return page(t.seo.home)
  if (base === '/privacidad') return page(t.seo.privacy)
  const slug = base.match(/^\/proyectos\/([^/]+)$/)?.[1]
  const c = publishedCases(t).find((x) => x.slug === slug)
  if (c)
    return page(
      { title: `${c.name} · ${t.seo.caseSuffix}`, description: c.tagline },
      // Un caso sin imagen propia usa la de por defecto.
      ogImages[`${c.slug}-${lang}`],
    )
  return { ...page(t.seo.notFound), path: pathname, indexable: false }
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export function headTags(m: PageMeta): string {
  const base = basePath(m.path)
  const meta = (attr: 'name' | 'property', key: string, value: string) =>
    `<meta ${attr}="${key}" content="${esc(value)}" />`
  const link = (rel: string, href: string, hreflang?: string) =>
    `<link rel="${rel}"${hreflang ? ` hreflang="${hreflang}"` : ''} href="${esc(absolute(href))}" />`

  const tags = [
    `<title>${esc(m.title)}</title>`,
    meta('name', 'description', m.description),
    ...(m.indexable
      ? [
          link('canonical', m.path),
          ...LANGS.map((l) => link('alternate', localize(base, l), l)),
          link('alternate', base, 'x-default'),
          meta('property', 'og:url', absolute(m.path)),
        ]
      : [meta('name', 'robots', 'noindex')]),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', site.name),
    meta('property', 'og:locale', OG_LOCALE[m.lang]),
    meta('property', 'og:title', m.title),
    meta('property', 'og:description', m.description),
    meta('property', 'og:image', absolute(m.image.path)),
    meta('property', 'og:image:width', String(m.image.width)),
    meta('property', 'og:image:height', String(m.image.height)),
    meta('name', 'twitter:card', 'summary_large_image'),
  ]
  return tags.join('\n    ')
}

export function sitemapXml(): string {
  const urls = pagePaths().flatMap((base) => {
    const alternates = LANGS.map(
      (l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${absolute(localize(base, l))}"/>`,
    ).join('')
    return LANGS.map((l) => `  <url><loc>${absolute(localize(base, l))}</loc>${alternates}</url>`)
  })
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
}

export const robotsTxt = () => `User-agent: *\nAllow: /\n\nSitemap: ${absolute('/sitemap.xml')}\n`

// Datos estructurados schema.org de la portada.
export function personJsonLd(jobTitle: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    jobTitle,
    email: site.email,
    url: absolute('/'),
    sameAs: [site.linkedin, site.github],
    alumniOf: site.alumniOf.map((name) => ({ '@type': 'EducationalOrganization', name })),
    knowsAbout: site.knowsAbout,
  }
}

// `<` escapado para que ningún texto pueda cerrar el <script>.
export const toJsonLd = (data: object) => JSON.stringify(data).replace(/</g, '\\u003c')
