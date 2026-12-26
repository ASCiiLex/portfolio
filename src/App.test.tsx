import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { App } from './App'
import { en } from './content/en'
import { es } from './content/es'
import { SECTION_IDS, site } from './content/site'
import { filled } from './pending'
import { basePath, langOf, localize, pagePaths } from './routes'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

// Ya no queda un caso publicado sin capturas: se le quitan a uno mientras dura la prueba.
function withoutShots(slug: string, run: () => void) {
  const c = es.cases.find((x) => x.slug === slug)!
  const saved = c.shots
  c.shots = saved.map(({ alt, caption }) => ({ alt, caption }))
  try {
    run()
  } finally {
    c.shots = saved
  }
}

const langLink = (name: 'ES' | 'EN') => screen.getByRole('link', { name })

const headline = () => screen.getByRole('heading', { level: 1 })

describe('portada', () => {
  it('pinta el titular, las secciones y los tres casos publicados', () => {
    renderAt('/')
    expect(headline()).toHaveTextContent('Desarrollador Full Stack con visión de negocio.')
    for (const name of ['Casos de estudio', 'Del negocio al código', 'Experiencia y formación']) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument()
    }
    const links = screen.getAllByRole('link', { name: /Ver caso de estudio/ })
    expect(links.map((a) => a.getAttribute('href'))).toEqual([
      '/proyectos/revealless',
      '/proyectos/sistema-inventario',
      '/proyectos/madrid-hand',
    ])
    expect(document.title).toBe('Alejandro Sánchez Cuétara · Desarrollador Full Stack')
  })

  it('cada tarjeta lleva su portada de marca en WebP con JPEG de respaldo, sin capturas', () => {
    const { container } = renderAt('/')
    const pictures = [...container.querySelectorAll('.card picture')]
    expect(pictures.map((p) => p.querySelector('source')?.getAttribute('srcset'))).toEqual([
      '/img/proyectos/revealless/portada.webp',
      '/img/proyectos/sistema-inventario/portada.webp',
      '/img/proyectos/madrid-hand/portada.webp',
    ])
    for (const p of pictures) {
      expect(p.querySelector('source')).toHaveAttribute('type', 'image/webp')
      expect(p.querySelector('img')?.getAttribute('src')).toMatch(/\/portada\.jpg$/)
      expect(p.querySelector('img')).toHaveAttribute('alt', '')
    }
    expect(container.querySelector('.card .shot')).toBeNull()
  })

  it('la portada de cada tarjeta enlaza a su caso sin duplicar el enlace accesible', () => {
    const { container } = renderAt('/')
    const covers = [...container.querySelectorAll('.card > a')]
    expect(covers.map((a) => a.getAttribute('href'))).toEqual([
      '/proyectos/revealless',
      '/proyectos/sistema-inventario',
      '/proyectos/madrid-hand',
    ])
    for (const a of covers) {
      expect(a).toHaveAttribute('tabindex', '-1')
      expect(a).toHaveAttribute('aria-hidden', 'true')
      expect(a.querySelector('picture')).not.toBeNull()
    }
  })

  it('el sobre mí va antes que los casos, en la página y en el menú', () => {
    const { container } = renderAt('/')
    const ids = [...container.querySelectorAll('main section[id]')].map((s) => s.id)
    expect(ids.indexOf('sobre-mi')).toBeLessThan(ids.indexOf('proyectos'))
    expect(SECTION_IDS.slice(0, 2)).toEqual(['sobre-mi', 'proyectos'])
  })
})

describe('tema', () => {
  // El tema del sistema no cuenta: aunque prefiera claro, sale oscuro.
  const prefersLight = () =>
    vi.stubGlobal('matchMedia', (q: string) => ({ matches: q.includes('light'), media: q }))

  it('sin elección guardada es oscuro y el conmutador pasa a claro y lo guarda', async () => {
    prefersLight()
    const user = userEvent.setup()
    renderAt('/')
    expect(document.documentElement.dataset.theme).toBeUndefined()
    await user.click(screen.getByRole('button', { name: 'Cambiar a modo claro' }))
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(localStorage.getItem('theme')).toBe('light')
    await user.click(screen.getByRole('button', { name: 'Cambiar a modo oscuro' }))
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(localStorage.getItem('theme')).toBe('dark')
    delete document.documentElement.dataset.theme
  })

  it('respeta el claro guardado en otra visita', () => {
    localStorage.setItem('theme', 'light')
    renderAt('/')
    expect(screen.getByRole('button', { name: 'Cambiar a modo oscuro' })).toBeInTheDocument()
  })
})

describe('idioma', () => {
  it('el selector enlaza la misma página en el otro idioma', () => {
    renderAt('/proyectos/revealless')
    expect(langLink('ES')).toHaveAttribute('aria-current', 'true')
    expect(langLink('EN')).toHaveAttribute('href', '/en/proyectos/revealless')
    expect(langLink('EN')).toHaveAttribute('hreflang', 'en')
  })

  it('cambia a inglés, actualiza <html lang> y guarda la elección', async () => {
    const user = userEvent.setup()
    renderAt('/')

    await user.click(langLink('EN'))

    expect(headline()).toHaveTextContent('Full Stack developer with a business mindset.')
    expect(langLink('EN')).toHaveAttribute('aria-current', 'true')
    expect(langLink('ES')).toHaveAttribute('href', '/')
    expect(document.documentElement.lang).toBe('en')
    expect(localStorage.getItem('lang')).toBe('en')
  })

  it('/en/ sirve la versión inglesa con enlaces en inglés', () => {
    renderAt('/en/')
    expect(headline()).toHaveTextContent('Full Stack developer')
    const links = screen.getAllByRole('link', { name: /View case study/ })
    expect(links[0]).toHaveAttribute('href', '/en/proyectos/revealless')
  })

  it('mapea rutas entre idiomas', () => {
    expect(localize('/', 'en')).toBe('/en/')
    expect(localize('/#proyectos', 'en')).toBe('/en/#proyectos')
    expect(localize('/privacidad', 'es')).toBe('/privacidad')
    expect(basePath('/en/')).toBe('/')
    expect(basePath('/en/proyectos/revealless/')).toBe('/proyectos/revealless')
    expect(langOf('/en')).toBe('en')
    expect(langOf('/enlace')).toBe('es')
  })
})

describe('rutas', () => {
  it('muestra un caso de estudio con su siguiente caso', () => {
    renderAt('/proyectos/revealless')
    expect(headline()).toHaveTextContent('RevealLess')
    expect(screen.getByText('Caso de estudio · 01')).toBeInTheDocument()
    const nav = screen.getByRole('navigation', { name: 'Casos de estudio' })
    expect(within(nav).getByRole('link', { name: /SistemaInventario/ })).toHaveAttribute(
      'href',
      '/proyectos/sistema-inventario',
    )
  })

  it('el último caso enlaza con el primero', () => {
    renderAt('/proyectos/madrid-hand')
    const nav = screen.getByRole('navigation', { name: 'Casos de estudio' })
    expect(within(nav).getByRole('link', { name: /RevealLess/ })).toBeInTheDocument()
  })

  it.each(['/no-existe', '/proyectos/no-existe', '/proyectos/iris', '/en/no-existe'])(
    '404 bilingüe en %s, con enlace a la portada de cada idioma',
    (path) => {
      renderAt(path)
      expect(headline()).toHaveTextContent('Esta página no existe.This page does not exist.')
      expect(screen.getByText('This page does not exist.')).toHaveAttribute('lang', 'en')
      expect(screen.getByRole('link', { name: 'Volver al inicio' })).toHaveAttribute('href', '/')
      expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/en/')
    },
  )
})

describe('caso de RevealLess: vídeo principal', () => {
  it('el vídeo ocupa la cabecera, sin captura principal, y no carga nada de YouTube hasta pulsar', async () => {
    const user = userEvent.setup()
    const { container } = renderAt('/proyectos/revealless')
    const cover = container.querySelector('.case__cover') as HTMLElement
    expect(cover.querySelector('.video')).not.toBeNull()
    expect(cover.querySelector('.shot')).toBeNull()
    // La portada del vídeo es el elemento principal: se pide con prioridad.
    const poster = cover.querySelector('.video img')
    expect(poster).toHaveAttribute('loading', 'eager')
    expect(poster).toHaveAttribute('fetchpriority', 'high')
    // Sin sección de vídeo: la numeración vuelve a empezar en «Problema».
    expect(screen.queryByRole('heading', { name: /Vídeo de presentación/ })).toBeNull()
    expect(screen.getByRole('heading', { name: /Problema/ })).toHaveTextContent('01Problema')
    expect(screen.getByRole('heading', { name: /Capturas/ })).toHaveTextContent('04Capturas')
    expect(container.querySelector('iframe')).toBeNull()
    expect(container.innerHTML).not.toMatch(/youtube(-nocookie)?\.com\/embed|ytimg|googlevideo/)

    await user.click(
      screen.getByRole('button', { name: 'Reproducir: Vídeo de presentación de RevealLess' }),
    )
    const frame = screen.getByTitle('Vídeo de presentación de RevealLess')
    expect(frame).toHaveAttribute(
      'src',
      'https://www.youtube-nocookie.com/embed/lq8sGbHnAWM?autoplay=1&rel=0',
    )
    expect(frame).toHaveFocus()
  })

  it('en inglés, con su título traducido', () => {
    renderAt('/en/proyectos/revealless')
    expect(
      screen.getByRole('button', { name: 'Play: RevealLess presentation video' }),
    ).toBeInTheDocument()
  })
})

describe('cabecera de los casos', () => {
  it.each([
    ['/proyectos/revealless', 'Todos los proyectos', 'Proyectos'],
    ['/en/proyectos/revealless', 'All projects', 'Projects'],
  ])(
    'en %s, la vuelta se llama «%s» y en móvil muestra «%s», que forma parte del nombre',
    (path, name, short) => {
      const { container } = renderAt(path)
      const back = screen.getByRole('link', { name })
      expect(back).toHaveAttribute('href', expect.stringMatching(/#proyectos$/))
      const visible = container.querySelector('.header__back-short') as HTMLElement
      expect(visible).toHaveTextContent(short)
      expect(visible).toHaveAttribute('aria-hidden', 'true')
      expect(name.toLowerCase()).toContain(short.toLowerCase())
    },
  )

  it.each(['madrid-hand', 'sistema-inventario'])(
    'sin vídeo, %s lleva su portada de marca a 16:8, decorativa y con prioridad',
    (slug) => {
      const { container } = renderAt(`/proyectos/${slug}`)
      const cover = container.querySelector('.case__cover') as HTMLElement
      expect(cover.querySelector('.video')).toBeNull()
      expect(cover.querySelector('[role="img"]')).toBeNull()
      const img = cover.querySelector('img')
      expect(img).toHaveAttribute('alt', '')
      expect(img).toHaveAttribute('src', `/img/proyectos/${slug}/cabecera-1600.jpg`)
      expect(img).toHaveAttribute('width', '1600')
      expect(img).toHaveAttribute('height', '800')
      expect(img).toHaveAttribute('loading', 'eager')
      expect(cover.querySelector('source')?.getAttribute('srcset')).toBe(
        `/img/proyectos/${slug}/cabecera-800.webp 800w, /img/proyectos/${slug}/cabecera-1600.webp 1600w`,
      )
    },
  )

  it('con vídeo, el vídeo tiene preferencia sobre la portada', () => {
    const { container } = renderAt('/proyectos/revealless')
    const cover = container.querySelector('.case__cover') as HTMLElement
    expect(cover.querySelector('.video')).not.toBeNull()
    expect(cover.querySelector('img')?.getAttribute('src')).toMatch(/video-portada/)
  })
})

describe('ficha de SistemaInventario', () => {
  it.each([
    [
      '/proyectos/sistema-inventario',
      'Probar la demo',
      'Sin registro. Si lleva un rato sin visitas, puede tardar en arrancar.',
    ],
    [
      '/en/proyectos/sistema-inventario',
      'Try the demo',
      'No sign-up. If it hasn’t had visitors for a while, it may take a moment to start.',
    ],
  ])(
    'en %s, «%s» es el botón principal, a la raíz de la demo, con su aviso debajo',
    (path, label, note) => {
      const { container } = renderAt(path)
      const demo = screen.getByRole('link', { name: new RegExp(`^${label}`) })
      expect(demo).toHaveAttribute('href', 'https://sistemainventario.up.railway.app')
      expect(demo).toHaveClass('btn', 'btn--primary')
      expect(container.querySelector('.case__links-note')).toHaveTextContent(note)
      // GitHub sigue siendo un enlace normal.
      expect(screen.getByRole('link', { name: /^GitHub/ })).not.toHaveClass('btn')
    },
  )

  it('muestra el stack completo, las cinco decisiones, las cifras y qué haría después', () => {
    const { container } = renderAt('/proyectos/sistema-inventario')
    expect(screen.getByText('Django · Python · PostgreSQL · HTMX · Docker')).toBeInTheDocument()
    expect(container.querySelectorAll('.decision')).toHaveLength(5)
    expect([...container.querySelectorAll('.metrics li')].map((m) => m.textContent)).toEqual([
      'Más de 180tests automáticos',
      '46consultas para crear una demo completa, antes 2.524',
    ])
    expect(screen.getByRole('heading', { level: 2, name: /Qué haría después/ })).toBeInTheDocument()
  })
})

describe('galería de capturas', () => {
  const captions = [
    'Al avanzar en la obra cambian hasta las fichas de personaje: Frodo pasa de «Portador del Anillo» a «Partió a los Puertos Grises».',
    'Publicar con frontera de spoiler: la IA la sugiere y, en un crossover, solo lo ve quien ha llegado en las dos obras.',
    'Continuidades enlazadas: un post que compara el manga y el anime de One Piece, con su saga y su arco.',
    'Las recompensas de los personajes de One Piece cambian según el episodio en el que vas.',
    'La misma publicación vista por tres usuarios: quien aún no ha llegado a esa parte no la ve.',
  ]
  const gallery = (container: HTMLElement) => container.querySelector('.gallery') as HTMLElement
  const caption = (container: HTMLElement) =>
    gallery(container).querySelector('.gallery__caption')?.textContent
  const counter = (container: HTMLElement) =>
    gallery(container).querySelector('.gallery__count')?.textContent
  const current = () =>
    screen
      .getAllByRole('button', { name: /^Ver imagen/ })
      .findIndex((b) => b.getAttribute('aria-current') === 'true')

  it('muestra solo la imagen activa, en WebP con JPEG de respaldo, y las miniaturas en diferido', () => {
    const { container } = renderAt('/proyectos/revealless')
    const view = gallery(container).querySelector('.gallery__view') as HTMLElement
    expect(view.querySelectorAll('img')).toHaveLength(1)
    expect(view.querySelector('source')).toHaveAttribute('type', 'image/webp')
    expect(view.querySelector('source')?.getAttribute('srcset')).toBe(
      '/img/proyectos/revealless/fichas-personaje-320.webp 320w, /img/proyectos/revealless/fichas-personaje-640.webp 640w, /img/proyectos/revealless/fichas-personaje-1280.webp 1280w, /img/proyectos/revealless/fichas-personaje-1871.webp 1871w',
    )
    const img = view.querySelector('img')
    expect(img).toHaveAttribute('src', '/img/proyectos/revealless/fichas-personaje-1871.jpg')
    expect(img).toHaveAttribute('loading', 'eager')
    expect(img).toHaveAttribute('fetchpriority', 'high')
    const thumbs = gallery(container).querySelectorAll('.gallery__thumb img')
    expect(thumbs).toHaveLength(5)
    for (const t of thumbs) expect(t).toHaveAttribute('loading', 'lazy')
    expect(caption(container)).toBe(captions[0])
    expect(counter(container)).toBe('1 / 5')
    expect(current()).toBe(0)
  })

  it('las flechas recorren las capturas en orden, con vuelta, y anuncian el cambio', async () => {
    const user = userEvent.setup()
    const { container } = renderAt('/proyectos/revealless')
    const live = gallery(container).querySelector('[aria-live="polite"]') as HTMLElement
    // Nada que anunciar al cargar la página.
    expect(live).toBeEmptyDOMElement()
    for (let i = 1; i < 5; i++) {
      await user.click(screen.getByRole('button', { name: 'Imagen siguiente' }))
      expect(caption(container)).toBe(captions[i])
      expect(counter(container)).toBe(`${i + 1} / 5`)
      expect(current()).toBe(i)
    }
    expect(live).toHaveTextContent(`5 / 5: ${captions[4]}`)
    // La última imagen siguiente vuelve a la primera, y al revés.
    await user.click(screen.getByRole('button', { name: 'Imagen siguiente' }))
    expect(counter(container)).toBe('1 / 5')
    await user.click(screen.getByRole('button', { name: 'Imagen anterior' }))
    expect(counter(container)).toBe('5 / 5')
    // La nueva imagen activa no se pide con prioridad.
    expect(gallery(container).querySelector('.gallery__view img')).toHaveAttribute(
      'loading',
      'lazy',
    )
  })

  it('las miniaturas son botones que eligen la imagen y marcan la activa', async () => {
    const user = userEvent.setup()
    const { container } = renderAt('/proyectos/revealless')
    await user.click(screen.getByRole('button', { name: `Ver imagen 3: ${captions[2]}` }))
    expect(caption(container)).toBe(captions[2])
    expect(current()).toBe(2)
    expect(
      screen
        .getAllByRole('button', { name: /^Ver imagen/ })
        .filter((b) => b.hasAttribute('aria-current')),
    ).toHaveLength(1)
  })

  it('con el teclado, ← y → cambian de imagen y el foco sigue a la miniatura activa', async () => {
    const user = userEvent.setup()
    const { container } = renderAt('/proyectos/revealless')
    await user.click(screen.getByRole('button', { name: /^Ver imagen 2/ }))
    await user.keyboard('{ArrowRight}')
    expect(counter(container)).toBe('3 / 5')
    expect(screen.getByRole('button', { name: /^Ver imagen 3/ })).toHaveFocus()
    await user.keyboard('{ArrowLeft}{ArrowLeft}{ArrowLeft}')
    expect(counter(container)).toBe('5 / 5')
  })

  it('deslizar en horizontal cambia de imagen; un toque corto, no', () => {
    const { container } = renderAt('/proyectos/revealless')
    const stage = gallery(container).querySelector('.gallery__stage') as HTMLElement
    const swipe = (from: number, to: number) => {
      fireEvent.touchStart(stage, { touches: [{ clientX: from }] })
      fireEvent.touchEnd(stage, { changedTouches: [{ clientX: to }] })
    }
    swipe(300, 100)
    expect(counter(container)).toBe('2 / 5')
    swipe(100, 300)
    expect(counter(container)).toBe('1 / 5')
    swipe(200, 180)
    expect(counter(container)).toBe('1 / 5')
  })

  it('pulsar el visor abre la ampliación de la imagen activa, que también cambia con →, y se cierra', async () => {
    const user = userEvent.setup()
    renderAt('/proyectos/revealless')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /^Ver imagen 3/ }))
    await user.click(
      screen.getByRole('button', {
        name: /^Ampliar imagen: Feed de RevealLess con posts de One Piece/,
      }),
    )
    const dialog = screen.getByRole('dialog', { name: captions[2] })
    expect(within(dialog).getByRole('img')).toHaveAttribute(
      'src',
      '/img/proyectos/revealless/continuidades-1896.jpg',
    )
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('dialog', { name: captions[3] })).toBeInTheDocument()
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Cerrar' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('en inglés, con sus etiquetas y pies traducidos', () => {
    renderAt('/en/proyectos/revealless')
    expect(screen.getByRole('button', { name: 'Next image' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Previous image' })).toBeInTheDocument()
    expect(
      screen.getByRole('button', {
        name: 'Show image 4: One Piece character bounties change depending on the episode you are on.',
      }),
    ).toBeInTheDocument()
  })

  it('al cargar la imagen activa precarga la anterior y la siguiente, con los sizes del visor', async () => {
    const created: { sizes: string; srcset: string }[] = []
    vi.stubGlobal(
      'Image',
      class {
        sizes = ''
        srcset = ''
        constructor() {
          created.push(this)
        }
      },
    )
    const user = userEvent.setup()
    const { container } = renderAt('/proyectos/revealless')
    const view = () => gallery(container).querySelector('.gallery__view img') as HTMLElement
    const preloaded = () => created.map((i) => i.srcset.split(' ')[0])
    fireEvent.load(view())
    expect(preloaded()).toEqual([
      '/img/proyectos/revealless/feed-silenciado-320.webp',
      '/img/proyectos/revealless/publicar-frontera-320.webp',
    ])
    expect(created[0]?.sizes).toBe('(min-width: 1200px) 1136px, 100vw')
    expect(created[0]?.srcset).toContain('feed-silenciado-1910.webp 1910w')
    created.length = 0
    await user.click(screen.getByRole('button', { name: 'Imagen siguiente' }))
    fireEvent.load(view())
    expect(preloaded()).toEqual([
      '/img/proyectos/revealless/fichas-personaje-320.webp',
      '/img/proyectos/revealless/continuidades-320.webp',
    ])
  })

  it('Madrid Hand lleva sus cuatro capturas en la galería', async () => {
    const user = userEvent.setup()
    const { container } = renderAt('/proyectos/madrid-hand')
    expect(counter(container)).toBe('1 / 4')
    expect(caption(container)).toBe('Portada: especialidad, sedes y horario a primera vista.')
    expect(gallery(container).querySelector('.gallery__view img')).toHaveAttribute(
      'src',
      '/img/proyectos/madrid-hand/inicio-1920.jpg',
    )
    await user.click(screen.getByRole('button', { name: /^Ver imagen 4/ }))
    expect(caption(container)).toBe('Diseño adaptado a móvil.')
    expect(screen.getByRole('heading', { name: /Problema/ })).toHaveTextContent('01Problema')
  })

  it('SistemaInventario lleva sus tres capturas de la demo, con pies en ES y en EN', async () => {
    const user = userEvent.setup()
    const { container, unmount } = renderAt('/proyectos/sistema-inventario')
    expect(counter(container)).toBe('1 / 3')
    expect(caption(container)).toBe(
      'Panel principal: valor del inventario, stock por categoría y productos bajo mínimo.',
    )
    const view = () => gallery(container).querySelector('.gallery__view img') as HTMLElement
    expect(view()).toHaveAttribute('src', '/img/proyectos/sistema-inventario/dashboard-1440.jpg')
    expect(view()).toHaveAttribute('width', '1440')
    expect(view()).toHaveAttribute('height', '900')
    expect(view().getAttribute('alt')).toMatch(/^Dashboard de SistemaInventario/)
    await user.click(screen.getByRole('button', { name: /^Ver imagen 2/ }))
    expect(caption(container)).toBe(
      'Alertas de stock bajo para reponer antes de quedarse sin existencias.',
    )
    await user.click(screen.getByRole('button', { name: /^Ver imagen 3/ }))
    expect(caption(container)).toBe(
      'Registro de auditoría: quién cambió qué y cuándo, con más de 300 movimientos de demo.',
    )
    expect(view()).toHaveAttribute('src', '/img/proyectos/sistema-inventario/auditoria-1440.jpg')
    unmount()

    const en = renderAt(localize('/proyectos/sistema-inventario', 'en'))
    expect(caption(en.container)).toBe(
      'Main dashboard: inventory value, stock by category and products below minimum.',
    )
    expect(gallery(en.container).querySelector('.gallery__view img')?.getAttribute('alt')).toMatch(
      /^SistemaInventario dashboard at 1440 px/,
    )
  })

  it('un caso sin capturas reales no tiene galería, solo su cabecera de marca', () => {
    withoutShots('sistema-inventario', () => {
      const { container } = renderAt('/proyectos/sistema-inventario')
      expect(container.querySelector('.gallery')).toBeNull()
      expect(container.querySelector('.shot:not(.shot--image)')).toBeNull()
      expect(container.querySelector('.case__cover img')?.getAttribute('src')).toMatch(
        /sistema-inventario\/cabecera-1600\.jpg$/,
      )
      expect(container.querySelector('.video')).toBeNull()
    })
  })
})

describe('formulario «¿Qué necesitas?»', () => {
  const fillValid = async (user: ReturnType<typeof userEvent.setup>) => {
    await user.type(screen.getByLabelText(/Nombre/), 'Ana')
    await user.type(screen.getByLabelText(/^Email/), 'ana@empresa.com')
    await user.type(screen.getByLabelText(/Cuéntame el caso/), 'Necesito un MVP.')
    await user.click(screen.getByRole('checkbox'))
  }

  it('no envía con campos vacíos y marca cada error', async () => {
    const user = userEvent.setup()
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    renderAt('/')

    await user.click(screen.getByRole('button', { name: 'Enviar mi caso' }))

    expect(fetchMock).not.toHaveBeenCalled()
    const name = screen.getByLabelText(/Nombre/)
    expect(name).toHaveAttribute('aria-invalid', 'true')
    expect(name).toHaveFocus()
    expect(name).toHaveAccessibleDescription('Escribe tu nombre.')
    expect(screen.getByText(/Escribe un email válido/)).toBeInTheDocument()
    expect(screen.getByText(/Cuéntame en unas líneas/)).toBeInTheDocument()
    expect(screen.getByText(/Necesito que aceptes/)).toBeInTheDocument()
  })

  it('envía al endpoint de la opción elegida y muestra el éxito', async () => {
    const user = userEvent.setup()
    vi.stubEnv('VITE_FORM_ENDPOINT_EMPLEO', 'https://example.test/empleo')
    vi.stubEnv('VITE_FORM_ENDPOINT_PROYECTOS', 'https://example.test/proyectos')
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal('fetch', fetchMock)
    renderAt('/')

    const web = screen.getByRole('button', { name: /Un proyecto web/ })
    await user.click(web)
    expect(web).toHaveAttribute('aria-pressed', 'true')
    await fillValid(user)
    await user.click(screen.getByRole('button', { name: 'Enviar mi caso' }))

    expect(fetchMock).toHaveBeenCalledOnce()
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit]
    expect(url).toBe('https://example.test/proyectos')
    const body = JSON.parse(init.body as string)
    expect(body._subject).toBe('[Portfolio] Un proyecto web · Ana')
    expect(body.timeline).toBe('Lo antes posible')
    expect(await screen.findByText('¡Recibido!')).toBeInTheDocument()
  })

  it('el empleo va a su propio endpoint', async () => {
    const user = userEvent.setup()
    vi.stubEnv('VITE_FORM_ENDPOINT_EMPLEO', 'https://example.test/empleo')
    vi.stubEnv('VITE_FORM_ENDPOINT_PROYECTOS', 'https://example.test/proyectos')
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal('fetch', fetchMock)
    renderAt('/')

    await fillValid(user)
    await user.click(screen.getByRole('button', { name: 'Enviar mi caso' }))

    expect(fetchMock.mock.calls[0]?.[0]).toBe('https://example.test/empleo')
  })

  it('si el envío falla, ofrece el email como alternativa y conserva los datos', async () => {
    const user = userEvent.setup()
    vi.stubEnv('VITE_FORM_ENDPOINT_EMPLEO', 'https://example.test/empleo')
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }))
    renderAt('/')

    await fillValid(user)
    await user.click(screen.getByRole('button', { name: 'Enviar mi caso' }))

    const alert = await screen.findByRole('alert')
    expect(within(alert).getByRole('link')).toHaveAttribute(
      'href',
      expect.stringMatching(/^mailto:/),
    )
    expect(screen.getByLabelText(/Nombre/)).toHaveValue('Ana')
  })

  it('con el honeypot relleno no envía nada', async () => {
    const user = userEvent.setup()
    vi.stubEnv('VITE_FORM_ENDPOINT_EMPLEO', 'https://example.test/empleo')
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    const { container } = renderAt('/')

    await fillValid(user)
    await user.type(container.querySelector('input[name="_gotcha"]') as HTMLElement, 'spam')
    await user.click(screen.getByRole('button', { name: 'Enviar mi caso' }))

    expect(fetchMock).not.toHaveBeenCalled()
    expect(await screen.findByText('¡Recibido!')).toBeInTheDocument()
  })
})

describe('política de privacidad', () => {
  it('la casilla del formulario enlaza a la política en cada idioma', async () => {
    const user = userEvent.setup()
    const { unmount } = renderAt('/')
    const es = within(screen.getByRole('form', { name: 'Cuéntame tu caso' }))
    expect(es.getByRole('link', { name: 'política de privacidad' })).toHaveAttribute(
      'href',
      '/privacidad',
    )
    unmount()

    renderAt('/en/')
    const en = within(screen.getByRole('form', { name: 'Tell me about your case' }))
    await user.click(en.getByRole('link', { name: 'privacy policy' }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Privacy policy')
  })

  it.each([
    ['/privacidad', es],
    ['/en/privacidad', en],
  ] as const)(
    '%s tiene sus secciones, la lista de proveedores y los enlaces de contacto',
    (url, t) => {
      renderAt(url)
      const titles = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)
      expect(titles).toEqual(t.privacy.sections.map((s) => s.title))
      expect(t.privacy.sections).toHaveLength(es.privacy.sections.length)
      expect(within(screen.getByRole('list')).getAllByRole('listitem')).toHaveLength(3)
      const mail = screen.getAllByRole('link', { name: site.email })
      expect(mail).toHaveLength(2)
      for (const a of mail) expect(a).toHaveAttribute('href', `mailto:${site.email}`)
      expect(screen.getByRole('link', { name: 'aepd.es' })).toHaveAttribute(
        'href',
        'https://www.aepd.es',
      )
    },
  )

  it('el formulario envía solo los campos que enumera la política', async () => {
    // Si cambia esta lista, hay que cambiar también «Qué datos recojo» en es.ts y en.ts.
    const user = userEvent.setup()
    vi.stubEnv('VITE_FORM_ENDPOINT_EMPLEO', 'https://example.test/empleo')
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal('fetch', fetchMock)
    renderAt('/')
    await user.type(screen.getByLabelText(/Nombre/), 'Ana')
    await user.type(screen.getByLabelText(/^Email/), 'ana@empresa.com')
    await user.type(screen.getByLabelText(/Cuéntame el caso/), 'Busco backend.')
    await user.click(screen.getByRole('checkbox'))
    await user.click(screen.getByRole('button', { name: 'Enviar mi caso' }))

    const init = fetchMock.mock.calls[0]?.[1] as RequestInit
    expect(Object.keys(JSON.parse(init.body as string)).sort()).toEqual(
      ['_subject', 'company', 'email', 'message', 'name', 'need', 'timeline'].sort(),
    )
  })

  it('la web no pone cookies y solo guarda en localStorage el tema y el idioma', async () => {
    const user = userEvent.setup()
    renderAt('/')
    await user.click(screen.getByRole('button', { name: 'Cambiar a modo claro' }))
    await user.click(langLink('EN'))
    expect(Object.keys(localStorage).sort()).toEqual(['lang', 'theme'])
    expect(document.cookie).toBe('')
    delete document.documentElement.dataset.theme
  })
})

describe('nombre y SEO', () => {
  const jsonLd = () =>
    JSON.parse(document.querySelector('script[type="application/ld+json"]')?.textContent ?? '{}')

  it('el logotipo lleva el nombre completo y su etiqueta accesible', () => {
    renderAt('/')
    const logo = screen.getByRole('link', { name: 'Alejandro Sánchez Cuétara, ir al inicio' })
    expect(logo).toHaveTextContent('alejandro.sánchez.cuétara')
    expect(logo).toHaveAttribute('href', '/')
  })

  it.each(['/', '/proyectos/revealless', '/privacidad', '/no-existe'])(
    'un único <h1> en %s',
    (path) => {
      renderAt(path)
      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    },
  )

  it('títulos por ruta e idioma', async () => {
    const user = userEvent.setup()
    renderAt('/proyectos/revealless')
    expect(document.title).toBe('RevealLess · Caso de estudio · Alejandro Sánchez Cuétara')
    await user.click(langLink('EN'))
    expect(document.title).toBe('RevealLess · Case study · Alejandro Sánchez Cuétara')
    await user.click(screen.getByRole('link', { name: /go to the home page/ }))
    expect(document.title).toBe('Alejandro Sánchez Cuétara · Full Stack Developer')
  })

  it('la portada publica un Person en JSON-LD en el idioma activo', async () => {
    const user = userEvent.setup()
    renderAt('/')
    expect(jsonLd()).toMatchObject({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Alejandro Sánchez Cuétara',
      jobTitle: 'Desarrollador Full Stack',
      sameAs: [
        'https://www.linkedin.com/in/alejandro-sanchez-cuetara',
        'https://github.com/ASCiiLex',
      ],
      knowsAbout: ['Django', 'React', 'TypeScript', 'PostgreSQL'],
    })
    expect(jsonLd().email).toMatch(/^alejandrosanchezcuetara@/)
    expect(jsonLd().alumniOf.map((o: { name: string }) => o.name)).toEqual([
      'Conquer Blocks',
      'ICEMD',
      'ESIC',
      'URJC',
    ])
    expect(jsonLd().url).toBe(`${site.url}/`)

    await user.click(langLink('EN'))
    expect(jsonLd().jobTitle).toBe('Full Stack Developer')
  })

  it('solo la portada lleva JSON-LD', () => {
    renderAt('/proyectos/revealless')
    expect(document.querySelector('script[type="application/ld+json"]')).toBeNull()
  })
})

describe('datos pendientes', () => {
  const PENDING = /\[(pendiente|pending)/i

  it('quita las marcas «pendiente» y deja el resto del texto', () => {
    expect(filled('Desplegado. [pendiente: cifras]')).toBe('Desplegado.')
    expect(filled('[pending]')).toBe('')
    expect(filled(undefined)).toBe('')
    expect(filled('Sin marcas')).toBe('Sin marcas')
  })

  it('ninguna página publicada, en ES ni en EN, muestra un hueco «pendiente»', () => {
    for (const lang of ['es', 'en'] as const) {
      for (const path of pagePaths()) {
        const url = localize(path, lang)
        const { container, unmount } = renderAt(url)
        expect(container.textContent, url).not.toMatch(PENDING)
        unmount()
      }
    }
  })

  it('sin capturas reales no hay sección de capturas, y sin contenido tampoco «Qué haría después»; el resto se renumera', () => {
    withoutShots('madrid-hand', () => {
      renderAt('/proyectos/madrid-hand')
      const headings = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)
      expect(headings).toEqual([
        '01Problema',
        '02Contexto y restricciones',
        '03Decisiones y trade-offs',
        '04Resultado',
      ])
      expect(screen.getByText(/^Las citas llegan/)).toHaveTextContent(/promoción\.$/)
    })
  })

  it('las secciones alternan el fondo aunque falte alguna', () => {
    withoutShots('madrid-hand', () => {
      const { container } = renderAt('/proyectos/madrid-hand')
      const alt = [...container.querySelectorAll('section.section')].map((s) =>
        s.classList.contains('section--alt'),
      )
      expect(alt).toEqual([true, false, true])
    })
  })

  it('con capturas reales la galería se mantiene', () => {
    renderAt('/proyectos/madrid-hand')
    expect(screen.getByRole('heading', { level: 2, name: '04Capturas' })).toBeInTheDocument()
  })

  it('a una decisión sin coste solo le falta esa línea', () => {
    const { container } = renderAt('/proyectos/madrid-hand')
    const decisions = [...container.querySelectorAll('.decision')]
    expect(decisions).toHaveLength(4)
    expect(decisions.map((d) => d.textContent?.includes('Qué sacrifiqué'))).toEqual([
      true,
      true,
      false,
      false,
    ])
  })

  it('los datos pendientes siguen en el contenido para reaparecer al rellenarlos', () => {
    for (const t of [es, en]) {
      const mh = t.cases.find((c) => c.slug === 'madrid-hand')
      expect(mh?.next).toMatch(PENDING)
      expect(mh?.decisions[2]?.cost).toMatch(PENDING)
      expect(mh?.decisions[3]?.cost).toMatch(PENDING)
    }
  })
})
