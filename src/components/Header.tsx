import { useState } from 'react'
import { Link } from 'react-router'
import type { Lang } from '../content/types'
import { SECTION_IDS } from '../content/site'
import { useLang } from '../i18n'
import { readStorage, writeStorage } from '../storage'
import { ArrowLeft, Menu, Moon, Sun } from './icons'

type Theme = 'light' | 'dark'

// Sin elección guardada manda el sistema (lo resuelve el CSS con light-dark()).
function currentTheme(): Theme {
  const saved = readStorage('theme')
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function ThemeToggle() {
  const { t } = useLang()
  const [theme, setTheme] = useState<Theme>(currentTheme)

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    writeStorage('theme', next)
    setTheme(next)
  }

  return (
    <button
      type="button"
      className="icon-btn"
      onClick={toggle}
      aria-label={theme === 'dark' ? t.ui.toLight : t.ui.toDark}
    >
      {theme === 'dark' ? <Sun /> : <Moon />}
    </button>
  )
}

const LANGS: Lang[] = ['es', 'en']

function LangSwitch() {
  const { lang, setLang, t } = useLang()
  return (
    <div role="group" aria-label={t.ui.langLabel} className="lang">
      {LANGS.map((l) => (
        <button key={l} type="button" lang={l} aria-pressed={lang === l} onClick={() => setLang(l)}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

export function Header({ home }: { home: boolean }) {
  const { t } = useLang()
  const [open, setOpen] = useState(false)

  return (
    <header className={home ? 'header header--home' : 'header'}>
      <div className="container header__bar">
        <Link to="/" className="logo" aria-label={t.ui.logoLabel}>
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
          <Link to="/#proyectos" className="header__back">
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
