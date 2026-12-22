import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { en } from './content/en'
import { es } from './content/es'
import type { Content, Lang } from './content/types'
import { readStorage, writeStorage } from './storage'

const contents: Record<Lang, Content> = { es, en }

interface LangState {
  lang: Lang
  setLang: (lang: Lang) => void
}

const LangContext = createContext<LangState | null>(null)

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (readStorage('lang') === 'en' ? 'en' : 'es'))

  useEffect(() => {
    document.documentElement.lang = lang
    writeStorage('lang', lang)
  }, [lang])

  return <LangContext value={{ lang, setLang }}>{children}</LangContext>
}

export function useLang() {
  const state = useContext(LangContext)
  if (!state) throw new Error('useLang necesita <LangProvider>')
  return { ...state, t: contents[state.lang] }
}

// Casos con ruta pública, en el orden de la portada.
export const publishedCases = (t: Content) => t.cases.filter((c) => c.published)
