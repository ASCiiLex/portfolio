import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { App } from './App'
import { site } from './content/site'
import { basePath, langOf, localize } from './routes'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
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

describe('caso de RevealLess: capturas y vídeo', () => {
  it('las capturas van en WebP con JPEG de respaldo, en varios anchos y sin recortar', () => {
    const { container } = renderAt('/proyectos/revealless')
    const pictures = container.querySelectorAll('.shot-zoom picture')
    // La principal y las cuatro de la sección.
    expect(pictures).toHaveLength(5)
    const [first] = pictures
    expect(first?.querySelector('source')).toHaveAttribute('type', 'image/webp')
    expect(first?.querySelector('source')?.getAttribute('srcset')).toBe(
      '/img/proyectos/revealless/feed-silenciado-640.webp 640w, /img/proyectos/revealless/feed-silenciado-1280.webp 1280w, /img/proyectos/revealless/feed-silenciado-1910.webp 1910w',
    )
    const img = first?.querySelector('img')
    expect(img).toHaveAttribute('src', '/img/proyectos/revealless/feed-silenciado-1910.jpg')
    expect(img).toHaveAttribute('width', '1910')
    expect(img).toHaveAttribute('height', '987')
    // La principal es la única que no espera al scroll.
    expect(img).toHaveAttribute('loading', 'eager')
    expect(pictures[1]?.querySelector('img')).toHaveAttribute('loading', 'lazy')
    expect(
      screen.getByText(
        'La misma publicación vista por tres usuarios: quien aún no ha llegado a esa parte no la ve.',
      ),
    ).toBeInTheDocument()
  })

  it('al pulsar una captura se amplía en un diálogo con su pie, y se cierra', async () => {
    const user = userEvent.setup()
    renderAt('/proyectos/revealless')
    const caption =
      'Continuidades enlazadas: un post que compara el manga y el anime de One Piece, con su saga y su arco.'
    // La imagen grande no se pide hasta abrir.
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    await user.click(
      screen.getByRole('button', {
        name: /^Ampliar imagen: Feed de RevealLess con posts de One Piece/,
      }),
    )
    const dialog = screen.getByRole('dialog', { name: caption })
    expect(within(dialog).getByText(caption)).toBeInTheDocument()
    expect(within(dialog).getByRole('img')).toHaveAttribute(
      'src',
      '/img/proyectos/revealless/continuidades-1896.jpg',
    )
    await user.click(within(dialog).getByRole('button', { name: 'Cerrar' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('el vídeo no carga nada de YouTube hasta pulsar play', async () => {
    const user = userEvent.setup()
    const { container } = renderAt('/proyectos/revealless')
    const section = screen.getByRole('heading', { name: /Vídeo de presentación/ })
    expect(section).toHaveTextContent('01Vídeo de presentación')
    // El vídeo desplaza la numeración del resto.
    expect(screen.getByRole('heading', { name: /Problema/ })).toHaveTextContent('02Problema')
    expect(container.querySelector('iframe')).toBeNull()
    expect(container.innerHTML).not.toMatch(/youtube(-nocookie)?\.com\/embed|ytimg|googlevideo/)
    expect(container.querySelector('.video picture source')?.getAttribute('srcset')).toContain(
      '/img/proyectos/revealless/video-portada-1280.webp',
    )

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

  it('en inglés, con su título y sus pies traducidos', () => {
    renderAt('/en/proyectos/revealless')
    expect(
      screen.getByRole('button', { name: 'Play: RevealLess presentation video' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText('One Piece character bounties change depending on the episode you are on.'),
    ).toBeInTheDocument()
  })

  it('los casos sin vídeo ni capturas reales mantienen su numeración y sus marcadores', () => {
    const { container } = renderAt('/proyectos/madrid-hand')
    expect(screen.getByRole('heading', { name: /Problema/ })).toHaveTextContent('01Problema')
    expect(container.querySelector('.video, .shot-zoom')).toBeNull()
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
