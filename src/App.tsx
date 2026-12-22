import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import { Header } from './components/Header'
import { useLang } from './i18n'
import { CaseStudy } from './pages/CaseStudy'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Privacy } from './pages/Privacy'
import { basePath } from './routes'
import { pageMeta } from './seo'

// Al cambiar de ruta: al ancla si la hay, si no, arriba del todo. El cambio de idioma no mueve.
function useScrollOnNavigate() {
  const { pathname, hash, state } = useLocation()
  const keepScroll = (state as { keepScroll?: boolean } | null)?.keepScroll
  useEffect(() => {
    if (keepScroll) return
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (target) target.scrollIntoView?.()
    else window.scrollTo(0, 0)
  }, [pathname, hash, keepScroll])
}

// El HTML prerenderizado ya trae el <head>; al navegar en cliente basta con título, descripción e idioma.
function useHead() {
  const { pathname } = useLocation()
  useEffect(() => {
    const meta = pageMeta(pathname)
    document.title = meta.title
    document.head
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', meta.description)
    document.documentElement.lang = meta.lang
  }, [pathname])
}

const PREFIXES = ['/', '/en/']

export function App() {
  const { t } = useLang()
  const { pathname } = useLocation()
  useScrollOnNavigate()
  useHead()

  return (
    <>
      <a href="#contenido" className="skip">
        {t.ui.skip}
      </a>
      <Header home={basePath(pathname) === '/'} />
      <main id="contenido" tabIndex={-1}>
        <Routes>
          {PREFIXES.map((prefix) => (
            <Route key={prefix} path={prefix}>
              <Route index element={<Home />} />
              <Route path="proyectos/:slug" element={<CaseStudy />} />
              <Route path="privacidad" element={<Privacy />} />
            </Route>
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}
