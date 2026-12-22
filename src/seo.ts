import { useEffect } from 'react'
import type { Seo } from './content/types'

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
