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
  url: 'https://alejandrosanchezcuetara.es',
  alumniOf: ['Conquer Blocks', 'ICEMD', 'ESIC', 'URJC'],
  knowsAbout: ['Django', 'React', 'TypeScript', 'PostgreSQL'],
} as const

// Orden de las secciones de la portada: su id es el ancla.
export const SECTION_IDS = [
  'sobre-mi',
  'proyectos',
  'trayectoria',
  'que-necesitas',
  'contacto',
] as const

// Capturas y portadas de vídeo que genera scripts/capturas.py (alto al ancho mayor).
// Las cabeceras de marca, `npm run og`.
const img = (slug: string, name: string, widths: number[], height: number) => ({
  src: `/img/proyectos/${slug}/${name}`,
  widths,
  height,
})
export const images = {
  revealless: {
    feed: img('revealless', 'feed-silenciado', [320, 640, 1280, 1910], 987),
    characters: img('revealless', 'fichas-personaje', [320, 640, 1280, 1871], 782),
    publish: img('revealless', 'publicar-frontera', [320, 592], 983),
    continuities: img('revealless', 'continuidades', [320, 640, 1280, 1896], 912),
    bounties: img('revealless', 'recompensas', [320, 640, 1252], 855),
    poster: img('revealless', 'video-portada', [320, 640, 1280], 720),
  },
  madridHand: {
    home: img('madrid-hand', 'inicio', [320, 640, 1280, 1920], 1200),
    treatments: img('madrid-hand', 'tratamientos', [320, 640, 1280, 1920], 653),
    booking: img('madrid-hand', 'pedir-cita', [320, 640, 1280, 1920], 1265),
    mobile: img('madrid-hand', 'inicio-movil', [320, 640, 780], 1688),
    // Portada de marca a 16:8 para la cabecera del caso: la genera `npm run og`.
    head: img('madrid-hand', 'cabecera', [800, 1600], 800),
  },
  sistemaInventario: {
    dashboard: img('sistema-inventario', 'dashboard', [320, 640, 1280, 1440], 900),
    alerts: img('sistema-inventario', 'alertas-stock-bajo', [320, 640, 1280, 1440], 900),
    audit: img('sistema-inventario', 'auditoria', [320, 640, 1280, 1440], 900),
    head: img('sistema-inventario', 'cabecera', [800, 1600], 800),
  },
}

export const videos = { revealless: 'lq8sGbHnAWM' }
