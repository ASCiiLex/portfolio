// Genera, en el tema oscuro de la web:
// - public/og/default-{es,en}.png: Open Graph por defecto (1200×630);
// - public/img/proyectos/<slug>/portada.{webp,jpg}: portada de marca de cada tarjeta (16:10);
// - public/og/<slug>-{es,en}.png: la misma portada como Open Graph de cada caso.
// Los logos salen de brand-src/, que no se sube al repositorio ni entra en el build.
// Se ejecuta a mano: npm run og
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const root = fileURLToPath(new URL('..', import.meta.url))
const out = join(root, 'public', 'og')
const brand = join(root, 'brand-src')

const dataUrl = async (path, type) =>
  `data:${type};base64,${(await readFile(path)).toString('base64')}`

// Fuentes incrustadas: una página en about:blank no puede cargar file://.
const font = (pkg, file) =>
  dataUrl(join(root, 'node_modules', '@fontsource-variable', pkg, 'files', file), 'font/woff2')
const display = await font('space-grotesk', 'space-grotesk-latin-wght-normal.woff2')
const mono = await font('jetbrains-mono', 'jetbrains-mono-latin-wght-normal.woff2')

const fonts = `
  @font-face { font-family: Display; src: url(${display}); font-weight: 300 700; }
  @font-face { font-family: Mono; src: url(${mono}); font-weight: 100 800; }
  * { margin: 0; box-sizing: border-box; }`

const LANGS = {
  es: {
    before: 'Full Stack con visión de ',
    accent: 'negocio',
    after: '.',
    label: 'Caso de estudio',
  },
  en: { before: 'Full Stack with a ', accent: 'business', after: ' mindset.', label: 'Case study' },
}

const defaultHtml = ({ before, accent, after }) => `<!doctype html>
<html><head><style>${fonts}
  body { width: 1200px; height: 630px; background: #111418; color: #ECEEF1; font-family: Display;
    padding: 80px 88px; display: flex; flex-direction: column; justify-content: space-between;
    border-bottom: 12px solid #8FA6FF; }
  .logo { font-weight: 700; font-size: 30px; letter-spacing: -0.01em; }
  .accent { color: #8FA6FF; }
  h1 { font-weight: 600; font-size: 92px; line-height: 1; letter-spacing: -0.035em; }
  p { margin-top: 28px; font-weight: 500; font-size: 48px; letter-spacing: -0.02em; color: #BCC2CA; }
  .stack { font-family: Mono; font-size: 24px; color: #A3AAB3; }
</style></head><body>
  <div class="logo">alejandro.sánchez<span class="accent">.</span>cuétara</div>
  <div>
    <h1>Alejandro Sánchez Cuétara</h1>
    <p>${before}<span class="accent">${accent}</span>${after}</p>
  </div>
  <div class="stack">Django · React · TypeScript · PostgreSQL</div>
</body></html>`

const browser = await chromium.launch()
const page = await browser.newPage()

// Logo recortado a su contenido; `recolor` cambia cada píxel opaco según su canal verde.
const logo = (src, recolor) =>
  page.evaluate(
    async ({ src, recolor }) => {
      const img = new Image()
      img.src = src
      await img.decode()
      const c = document.createElement('canvas')
      c.width = img.width
      c.height = img.height
      const ctx = c.getContext('2d')
      ctx.drawImage(img, 0, 0)
      const data = ctx.getImageData(0, 0, c.width, c.height)
      const d = data.data
      let [x0, y0, x1, y1] = [c.width, c.height, 0, 0]
      for (let i = 0; i < d.length; i += 4) {
        if (d[i + 3] === 0) continue
        const p = i / 4
        x0 = Math.min(x0, p % c.width)
        x1 = Math.max(x1, p % c.width)
        y0 = Math.min(y0, Math.floor(p / c.width))
        y1 = Math.max(y1, Math.floor(p / c.width))
        if (recolor) {
          // Interpola entre los dos colores de destino: el verde separa el marino (≈40) del azul claro (≈160).
          const t = Math.min(1, Math.max(0, (d[i + 1] - recolor.g0) / (recolor.g1 - recolor.g0)))
          for (let k = 0; k < 3; k++)
            d[i + k] = recolor.from[k] + t * (recolor.to[k] - recolor.from[k])
        }
      }
      ctx.putImageData(data, 0, 0)
      const crop = document.createElement('canvas')
      crop.width = x1 - x0 + 1
      crop.height = y1 - y0 + 1
      crop.getContext('2d').drawImage(c, -x0, -y0)
      return crop.toDataURL('image/png')
    },
    { src, recolor },
  )

// RevealLess sobre su marino, con los colores de su propia versión oscura (brand-src/RevealLess.PNG):
// «Reveal» y el eslogan en crema y «Less» en azul claro, a partir de los logos grandes (2172 px).
const reveallessColors = { g0: 40, g1: 160, from: [0xf4, 0xee, 0xe5], to: [0x6e, 0xc0, 0xf4] }
const reveallessLogo = async (file) =>
  logo(await dataUrl(join(brand, file), 'image/png'), reveallessColors)
// La tarjeta lleva el logo con eslogan; el Open Graph, de momento, el que no lo lleva.
const revealless = {
  card: await reveallessLogo('Logo_sf.png'),
  og: await reveallessLogo('Logo_sf_ss.png'),
}
// Madrid Hand en blanco, a partir de su versión azul más grande (614 px; la blanca solo tiene 348 px).
const madridHand = await logo(await dataUrl(join(brand, 'IMAGOTIPO VERTICAL.png'), 'image/png'), {
  g0: 0,
  g1: 1,
  from: [0xff, 0xff, 0xff],
  to: [0xff, 0xff, 0xff],
})

// Cada portada: fondo, contenido centrado y color del pie del Open Graph.
const COVERS = {
  revealless: {
    bg: '#111A2C',
    foot: '#A9B4C8',
    body: (og) =>
      `<img src="${og ? revealless.og : revealless.card}" style="width: ${og ? 560 : 500}px">`,
  },
  'madrid-hand': {
    bg: '#0E1D54',
    foot: '#AEB8DA',
    body: (og) => `<img src="${madridHand}" style="width: ${og ? 500 : 440}px">`,
  },
  // Sin logo: portada tipográfica con el verde de las tarjetas del prototipo.
  'sistema-inventario': {
    bg: '#15291F',
    foot: '#9FDCBC',
    body: (og) => `<div class="type" style="font-size: ${og ? 96 : 82}px">
      Sistema<span>Inventario</span>
      <small style="font-size: ${og ? 26 : 22}px">Django · Python · SQL</small>
    </div>`,
  },
}

const coverHtml = ({ bg, foot, body }, { w, h, og, label }) => `<!doctype html>
<html><head><style>${fonts}
  body { width: ${w}px; height: ${h}px; background: ${bg}; display: grid; place-items: center;
    position: relative; font-family: Display; }
  img { display: block; }
  .type { color: #ECEEF1; font-weight: 600; line-height: 1; letter-spacing: -0.035em; text-align: center; }
  .type span { color: #9FDCBC; }
  .type small { display: block; margin-top: 28px; font-family: Mono; font-weight: 400;
    letter-spacing: 0; color: #9FDCBC; }
  .foot { position: absolute; left: 64px; right: 64px; bottom: 48px; display: flex;
    justify-content: space-between; font-family: Mono; font-size: 22px; color: ${foot}; }
</style></head><body>
  <div style="${og ? 'margin-bottom: 56px' : ''}">${body(og)}</div>
  ${og ? `<div class="foot"><span>alejandro.sánchez.cuétara</span><span>${label}</span></div>` : ''}
</body></html>`

const shoot = async (html, w, h, opts) => {
  await page.setViewportSize({ width: w, height: h })
  await page.setContent(html)
  await page.evaluate(() => document.fonts.ready)
  return page.screenshot(opts)
}

// Chromium codifica WebP desde un canvas; JPEG y PNG salen directamente de la captura.
const toWebp = (png, quality) =>
  page.evaluate(
    async ({ b64, quality }) => {
      const img = new Image()
      img.src = `data:image/png;base64,${b64}`
      await img.decode()
      const c = document.createElement('canvas')
      c.width = img.width
      c.height = img.height
      c.getContext('2d').drawImage(img, 0, 0)
      return c.toDataURL('image/webp', quality).split(',')[1]
    },
    { b64: png.toString('base64'), quality },
  )

await mkdir(out, { recursive: true })
for (const [lang, text] of Object.entries(LANGS)) {
  await shoot(defaultHtml(text), 1200, 630, { path: join(out, `default-${lang}.png`) })
}

for (const [slug, cover] of Object.entries(COVERS)) {
  const dir = join(root, 'public', 'img', 'proyectos', slug)
  await mkdir(dir, { recursive: true })
  // 800×500: el doble del ancho máximo de una tarjeta, para pantallas de alta densidad.
  const card = coverHtml(cover, { w: 800, h: 500, og: false })
  const png = await shoot(card, 800, 500, { type: 'png' })
  await writeFile(join(dir, 'portada.webp'), Buffer.from(await toWebp(png, 0.9), 'base64'))
  await shoot(card, 800, 500, { path: join(dir, 'portada.jpg'), type: 'jpeg', quality: 88 })
  for (const [lang, { label }] of Object.entries(LANGS)) {
    const og = coverHtml(cover, { w: 1200, h: 630, og: true, label })
    await shoot(og, 1200, 630, { path: join(out, `${slug}-${lang}.png`) })
  }
}

await browser.close()
const n = Object.keys(COVERS).length
console.log(
  `Imágenes: ${Object.keys(LANGS).length} OG por defecto, ${n} portadas y ${n * 2} OG de casos`,
)
