import { useState, useSyncExternalStore } from 'react'
import { Link } from 'react-router'
import { SECTION_IDS } from '../content/site'
import { useLang } from '../i18n'
import { LANGS } from '../routes'
import { readStorage, writeStorage } from '../storage'
import { ArrowLeft, Menu, Moon, Sun } from './icons'

type Theme = 'light' | 'dark'

const DARK = '(prefers-color-scheme: dark)'
const themeListeners = new Set<() => void>()

// Sin elección guardada manda el sistema (lo resuelve el CSS con light-dark()).
function currentTheme(): Theme {
  const saved = readStorage('theme')
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia?.(DARK).matches ? 'dark' : 'light'
}

function subscribeTheme(onChange: () => void) {
  themeListeners.add(onChange)
  const media = window.matchMedia?.(DARK)
  media?.addEventListener('change', onChange)
  return () => {
    themeListeners.delete(onChange)
    media?.removeEventListener('change', onChange)
  }
}

function setTheme(next: Theme) {
  document.documentElement.dataset.theme = next
  writeStorage('theme', next)
  themeListeners.forEach((notify) => notify())
}

function ThemeToggle() {
  const { t } = useLang()
  // En el prerender y la hidratación vale 'light'; React sincroniza justo después.
  const theme = useSyncExternalStore(subscribeTheme, currentTheme, () => 'light' as const)

  return (
    <button
      type="button"
      className="icon-btn"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      aria-label={theme === 'dark' ? t.ui.toLight : t.ui.toDark}
    >
      {theme === 'dark' ? <Sun /> : <Moon />}
    </button>
  )
}

// Enlaces y no botones: cada idioma es una URL propia, rastreable y sin JS.
function LangSwitch() {
  const { lang, langPath, t } = useLang()
  return (
    <nav aria-label={t.ui.langLabel} className="lang">
      {LANGS.map((l) => (
        <Link
          key={l}
          to={langPath(l)}
          state={{ keepScroll: true }}
          hrefLang={l}
          lang={l}
          aria-current={lang === l ? 'true' : undefined}
          // Lo lee el script del <head> en la próxima visita.
          onClick={() => writeStorage('lang', l)}
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </nav>
  )
}

export function Header({ home }: { home: boolean }) {
  const { t, to } = useLang()
  const [open, setOpen] = useState(false)

  return (
    <header className={home ? 'header header--home' : 'header'}>
      <div className="container header__bar">
        <Link to={to('/')} className="logo" aria-label={t.ui.logoLabel}>
          alejandro.sánchez<span>.</span>cuétara
        </Link>

        {home ? (
          <>
            <button
              type="button"
              className="icon-btn header__menu"
              aria-expanded={open}
              aria-controls="nav-links"
              onClick={() => setOpen(!open)}
            >
              <Menu />
              <span className="sr-only">{t.ui.menu}</span>
            </button>
            <nav id="nav-links" aria-label={t.ui.navLabel} className="header__nav" data-open={open}>
              <ul>
                {SECTION_IDS.map((id) => (
                  <li key={id}>
                    <a href={`#${id}`} onClick={() => setOpen(false)}>
                      {t.ui.sections[id]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </>
        ) : (
          <Link to={to('/#proyectos')} className="header__back">
            <ArrowLeft />
            {t.caseStudy.allProjects}
          </Link>
        )}

        <div className="header__tools">
          <LangSwitch />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
