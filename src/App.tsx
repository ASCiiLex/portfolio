import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import { Header } from './components/Header'
import { useLang } from './i18n'
import { CaseStudy } from './pages/CaseStudy'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Privacy } from './pages/Privacy'

// Al cambiar de ruta: al ancla si la hay, si no, arriba del todo.
function useScrollOnNavigate() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (target) target.scrollIntoView?.()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
}

export function App() {
  const { t } = useLang()
  const { pathname } = useLocation()
  useScrollOnNavigate()

  return (
    <>
      <a href="#contenido" className="skip">
        {t.ui.skip}
      </a>
      <Header home={pathname === '/'} />
      <main id="contenido" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/proyectos/:slug" element={<CaseStudy />} />
          <Route path="/privacidad" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}
