import { useLocation } from 'react-router'
import type { Lang } from './content/types'
import { basePath, contents, langOf, localize } from './routes'

// El idioma sale de la URL: '/…' es español y '/en/…', inglés.
export function useLang() {
  const { pathname, hash } = useLocation()
  const lang = langOf(pathname)
  return {
    lang,
    t: contents[lang],
    // Ruta en español → la misma en el idioma actual.
    to: (path: string) => localize(path, lang),
    // Esta misma página en otro idioma.
    langPath: (next: Lang) => localize(basePath(pathname), next) + hash,
  }
}
