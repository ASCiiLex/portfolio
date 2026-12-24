// @vitest-environment node
import { describe, expect, it, vi } from 'vitest'
import { site } from './content/site'
import wrangler from '../wrangler.jsonc?raw'
import worker from './worker'

const assets = () => ({ fetch: vi.fn(async () => new Response('asset')) })

async function get(url: string) {
  const env = { ASSETS: assets() }
  const res = await worker.fetch(new Request(url), env)
  return { res, served: env.ASSETS.fetch.mock.calls.length > 0 }
}

describe('worker', () => {
  it('el dominio canónico es alejandrosanchezcuetara.es, sin barra final', () => {
    expect(site.url).toBe('https://alejandrosanchezcuetara.es')
  })

  it.each([
    [
      'https://portfolio.alejandrosanchezcuetara.workers.dev/proyectos/revealless?x=1',
      'https://alejandrosanchezcuetara.es/proyectos/revealless?x=1',
    ],
    [
      'https://portfolio.alejandrosanchezcuetara.workers.dev/',
      'https://alejandrosanchezcuetara.es/',
    ],
    [
      'https://www.alejandrosanchezcuetara.es/en/proyectos/madrid-hand',
      'https://alejandrosanchezcuetara.es/en/proyectos/madrid-hand',
    ],
    [
      'http://alejandrosanchezcuetara.es/privacidad?a=1&b=2',
      'https://alejandrosanchezcuetara.es/privacidad?a=1&b=2',
    ],
    ['http://www.alejandrosanchezcuetara.es/', 'https://alejandrosanchezcuetara.es/'],
  ])('%s redirige con 301 a %s', async (from, to) => {
    const { res, served } = await get(from)
    expect(res.status).toBe(301)
    expect(res.headers.get('Location')).toBe(to)
    expect(served).toBe(false)
  })

  it.each([
    'https://alejandrosanchezcuetara.es/proyectos/revealless',
    'https://alejandrosanchezcuetara.es/no-existe',
    // Vista previa: se sirve tal cual para revisarla antes de publicar.
    'https://abc123-portfolio.alejandrosanchezcuetara.workers.dev/',
    // `wrangler dev`.
    'http://localhost:8787/',
  ])('%s lo sirven los recursos', async (url) => {
    const { res, served } = await get(url)
    expect(served).toBe(true)
    expect(await res.text()).toBe('asset')
  })

  it('la configuración declara los dominios, pasa todo por el Worker y mantiene workers.dev activo', () => {
    // JSONC: fuera los comentarios de línea completa y las comas finales.
    const text = wrangler.replace(/^\s*\/\/.*$/gm, '').replace(/,(\s*[}\]])/g, '$1')
    const config = JSON.parse(text)
    expect(config.main).toBe('src/worker.ts')
    expect(config.assets).toMatchObject({
      binding: 'ASSETS',
      run_worker_first: true,
      html_handling: 'auto-trailing-slash',
      not_found_handling: '404-page',
    })
    // El dominio canónico y www, como Custom Domains del propio Worker.
    expect(config.routes).toEqual([
      { pattern: new URL(site.url).hostname, custom_domain: true },
      { pattern: `www.${new URL(site.url).hostname}`, custom_domain: true },
    ])
    // Con `routes`, workers.dev se apagaría sin esto y la redirección desde los CV dejaría de llegar.
    expect(config.workers_dev).toBe(true)
  })
})
