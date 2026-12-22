import { useEffect } from 'react'
import { site } from './content/site'
import type { Seo } from './content/types'

// Datos estructurados schema.org de la portada.
export function personJsonLd(jobTitle: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    jobTitle,
    email: site.email,
    ...(site.url ? { url: site.url } : {}),
    sameAs: [site.linkedin, site.github],
    alumniOf: site.alumniOf.map((name) => ({ '@type': 'EducationalOrganization', name })),
    knowsAbout: site.knowsAbout,
  }
}

// `<` escapado para que ningún texto pueda cerrar el <script>.
export const toJsonLd = (data: object) => JSON.stringify(data).replace(/</g, '\\u003c')

function setMeta(selector: string, value: string) {
  document.head.querySelector(selector)?.setAttribute('content', value)
}

// Actualiza las etiquetas de index.html para la ruta y el idioma actuales.
export function useSeo({ title, description }: Seo) {
  useEffect(() => {
    document.title = title
    setMeta('meta[name="description"]', description)
    setMeta('meta[property="og:title"]', title)
    setMeta('meta[property="og:description"]', description)
  }, [title, description])
}
