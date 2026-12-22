import { en } from './content/en'
import { es } from './content/es'
import type { CaseStudy, Content, Lang } from './content/types'

export const contents: Record<Lang, Content> = { es, en }
export const LANGS: Lang[] = ['es', 'en']

// Casos con ruta pública, en el orden de la portada.
export const publishedCases = (t: Content): CaseStudy[] => t.cases.filter((c) => c.published)

// El español va en la raíz y el inglés con el prefijo /en: mismas rutas en los dos.
export const langOf = (pathname: string): Lang =>
  pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'es'

// Sin barra final (salvo la raíz), para comparar rutas.
export const normalize = (pathname: string) => pathname.replace(/\/+$/, '') || '/'

// Ruta en español de cualquier ruta: '/en/privacidad' → '/privacidad'.
export const basePath = (pathname: string) =>
  normalize(langOf(pathname) === 'en' ? pathname.slice(3) : pathname)

// Ruta en español (con ancla opcional) → la misma página en `lang`: '/' → '/en/'.
export const localize = (path: string, lang: Lang) => (lang === 'en' ? `/en${path}` : path)

// Páginas que se prerenderizan, en su forma en español.
export const pagePaths = (): string[] => [
  '/',
  ...publishedCases(es).map((c) => `/proyectos/${c.slug}`),
  '/privacidad',
]
