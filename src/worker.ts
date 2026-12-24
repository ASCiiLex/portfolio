// Worker delante de los recursos estáticos. Redirige con 301 al dominio canónico, con la misma ruta y
// query, lo que llega por workers.dev (enlaces ya enviados, como los de los CV), por www o por http;
// todo lo demás lo sirven los recursos, con su html_handling y su 404.
import { site } from './content/site'

const canonical = new URL(site.url)

// Solo estos hosts. Las vistas previas (<x>-portfolio.<subdominio>.workers.dev) siguen sirviendo la web
// para revisarla antes de publicar, y Cloudflare ya les añade X-Robots-Tag: noindex.
const REDIRECT_HOSTS = new Set([
  'portfolio.alejandrosanchezcuetara.workers.dev',
  `www.${canonical.hostname}`,
])

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> }
}

export default {
  fetch(request: Request, env: Env): Response | Promise<Response> {
    const url = new URL(request.url)
    // http solo en el dominio canónico: `wrangler dev` sirve en http://localhost y no debe redirigir.
    const insecure = url.protocol === 'http:' && url.hostname === canonical.hostname
    if (REDIRECT_HOSTS.has(url.hostname) || insecure) {
      return Response.redirect(`${canonical.origin}${url.pathname}${url.search}`, 301)
    }
    return env.ASSETS.fetch(request)
  },
}
