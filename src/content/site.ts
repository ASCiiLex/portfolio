// Datos que no dependen del idioma.
export const site = {
  name: 'Alejandro Sánchez Cuétara',
  email: 'alejandrosanchezcuetara@gmail.com',
  github: 'https://github.com/ASCiiLex',
  linkedin: 'https://www.linkedin.com/in/alejandro-sanchez-cuetara',
  cv: '/cv/CV_Alejandro_Sanchez_Cuetara_Full_Stack.pdf',
  photo: '/img/foto.jpg',
  // Única fuente de las URL absolutas: canonical, hreflang, og:url, og:image, sitemap, robots y JSON-LD.
  // Sin barra final. Para el dominio propio basta con cambiarla y volver a desplegar.
  url: 'https://portfolio.alejandrosanchezcuetara.workers.dev',
  alumniOf: ['Conquer Blocks', 'ICEMD', 'ESIC', 'URJC'],
  knowsAbout: ['Django', 'React', 'TypeScript', 'PostgreSQL'],
} as const

// Orden de las secciones de la portada: su id es el ancla.
export const SECTION_IDS = [
  'proyectos',
  'sobre-mi',
  'trayectoria',
  'que-necesitas',
  'contacto',
] as const

// Capturas y portadas de vídeo que genera scripts/capturas.py (alto al ancho mayor).
const rl = (name: string, widths: number[], height: number) => ({
  src: `/img/proyectos/revealless/${name}`,
  widths,
  height,
})
export const images = {
  revealless: {
    feed: rl('feed-silenciado', [640, 1280, 1910], 987),
    characters: rl('fichas-personaje', [640, 1280, 1871], 782),
    publish: rl('publicar-frontera', [592], 983),
    continuities: rl('continuidades', [640, 1280, 1896], 912),
    bounties: rl('recompensas', [640, 1252], 855),
    poster: rl('video-portada', [640, 1280], 720),
  },
}

export const videos = { revealless: 'lq8sGbHnAWM' }
