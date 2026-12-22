// Datos que no dependen del idioma.
export const site = {
  name: 'Alejandro Sánchez Cuétara',
  email: 'alejandrosanchezcuetara@gmail.com',
  github: 'https://github.com/ASCiiLex',
  linkedin: 'https://www.linkedin.com/in/alejandro-sanchez-cuetara',
  cv: '/cv/CV_Alejandro_Sanchez_Cuetara_Full_Stack.pdf',
  photo: '/img/foto.jpg',
} as const

// Orden de las secciones de la portada: su id es el ancla.
export const SECTION_IDS = [
  'proyectos',
  'sobre-mi',
  'trayectoria',
  'que-necesitas',
  'contacto',
] as const
