import type { SECTION_IDS } from './site'

export type Lang = 'es' | 'en'
export type SectionId = (typeof SECTION_IDS)[number]
export type NeedId = 'equipo' | 'proyecto' | 'proceso'
export type Tint = 'blue' | 'green' | 'orange' | 'neutral'

export interface Seo {
  title: string
  description: string
}

// Captura real en public/: `<src>-<ancho>.webp` y `.jpg` por cada ancho (de menor a mayor),
// y su alto al ancho mayor para reservar el hueco. Las genera scripts/capturas.py.
export interface ShotImage {
  src: string
  widths: number[]
  height: number
}

// Sin `image`, se pinta un marcador con el texto alternativo.
export interface Shot {
  alt: string
  caption?: string
  image?: ShotImage
}

// Vídeo de YouTube tras una fachada: no se carga nada de YouTube hasta pulsar.
export interface Video {
  id: string
  // Título accesible del reproductor y del botón.
  title: string
  // Portada propia en public/, como ShotImage.
  poster: ShotImage
}

export interface ExtLink {
  label: string
  href: string
  // Llamada principal del caso: se pinta como botón, con `note` debajo si la lleva.
  primary?: boolean
  note?: string
}

export interface Decision {
  choice: string
  why: string
  cost: string
}

export interface Metric {
  value: string
  label: string
}

export interface CaseStudy {
  slug: string
  // Sin publicar: no sale en la portada ni tiene ruta.
  published: boolean
  name: string
  tag: string
  year: string
  summary: string
  tagline: string
  chips: string[]
  tint: Tint
  role: string
  context: string
  stack: string[]
  links: ExtLink[]
  cover: Shot
  // Portada de marca de la tarjeta (16:10): ruta sin extensión de un .webp y su .jpg de respaldo en public/.
  // Sin ella, la tarjeta muestra el marcador de `cover`.
  card?: string
  video?: Video
  problem: string
  constraints: string
  decisions: Decision[]
  shots: Shot[]
  result: string
  metrics: Metric[]
  next: string
}

export type CodeValue = string | number | string[]

export interface TimelineItem {
  when: string
  kind: 'work' | 'edu'
  title: string
  place: string
  desc: string
}

export interface Content {
  seo: { home: Seo; privacy: Seo; notFound: Seo; caseSuffix: string; jobTitle: string }
  ui: {
    skip: string
    logoLabel: string
    navLabel: string
    menu: string
    langLabel: string
    toDark: string
    toLight: string
    downloadCv: string
    sections: Record<SectionId, string>
  }
  hero: {
    kicker: string
    titleBefore: string
    titleAccent: string
    titleAfter: string
    lead: string
    ctaProjects: string
    codeLabel: string
    codeName: string
    code: { key: string; value: CodeValue }[]
  }
  projects: {
    title: string
    aside: string
    viewCase: string
    soonLabel: string
    soonName: string
    soonText: string
    moreTitle: string
  }
  about: {
    title: string
    photoAlt: string
    paragraphs: string[]
    cta: { before: string; projects: string; middle: string; need: string; after: string }
    beforeTitle: string
    before: { title: string; desc: string }[]
    stackTitle: string
    stack: { label: string; value: string }[]
  }
  timeline: {
    title: string
    kinds: Record<TimelineItem['kind'], string>
    items: TimelineItem[]
    languages: string
  }
  need: {
    title: string
    intro: string
    steps: { title: string; desc: string }[]
    form: {
      label: string
      needLegend: string
      needs: Record<NeedId, { title: string; desc: string }>
      name: string
      email: string
      company: string
      optional: string
      timeline: string
      timelines: string[]
      message: string
      messagePlaceholder: string
      consentBefore: string
      consentLink: string
      consentAfter: string
      submit: string
      sending: string
      errors: Record<'name' | 'email' | 'message' | 'consent', string>
      successTitle: string
      successText: string
      again: string
      failureTitle: string
      failureText: string
    }
  }
  contact: { title: string; copyright: string; builtWith: string }
  caseStudy: {
    kicker: string
    allProjects: string
    // Versión corta para la cabecera en móvil, contenida en allProjects (el nombre accesible).
    allProjectsShort: string
    meta: { role: string; context: string; stack: string; links: string }
    sections: {
      problem: string
      constraints: string
      decisions: string
      shots: string
      result: string
      next: string
    }
    decision: { choice: string; why: string; cost: string }
    zoom: string
    prev: string
    next: string
    show: string
    close: string
    play: string
    videoNote: string
    navLabel: string
    back: string
    nextCase: string
  }
  privacy: {
    title: string
    updated: string
    // Cada bloque es un párrafo o, si es una lista de textos, una lista.
    sections: { title: string; body: (string | string[])[] }[]
    back: string
  }
  notFound: { kicker: string; title: string; text: string; cta: string }
  cases: CaseStudy[]
}
