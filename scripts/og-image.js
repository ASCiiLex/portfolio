// Genera, en el tema oscuro de la web:
// - public/og/default-{es,en}.<hash>.png: Open Graph por defecto (1200×630, a densidad normal);
// - public/img/proyectos/<slug>/portada.{webp,jpg}: portada de marca de cada tarjeta (16:10);
// - public/og/<slug>-{es,en}.<hash>.png: la misma portada como Open Graph de cada caso (1200×630 a doble
//   densidad: 2400×1260);
// - src/content/og.json: ruta con hash, ancho y alto de cada Open Graph, los que declaran las og:image*;
// - public/img/proyectos/<slug>/cabecera-{800,1600}.{webp,jpg}: la misma portada en la cabecera del caso
//   (16:8), solo en los casos con `size.head`: los que no tienen vídeo, que ahí tiene preferencia.
// Los logos salen de brand-src/, que no se sube al repositorio ni entra en el build.
// Se ejecuta a mano: npm run og
import { createHash } from 'node:crypto'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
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
// Los Open Graph de los casos, a doble densidad: LinkedIn los recomprime y a 1× sus logos se emborronan.
// El de la portada no: su texto pequeño y fino pierde trazos al reducirlo desde 2400 hasta los ≈550 px
// del feed, y a 1200×630 se lee mejor.
const hd = await browser.newPage({ deviceScaleFactor: 2 })

// Logo recortado a su contenido visible; `recolor` cambia cada píxel opaco según su canal verde.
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
        // El recorte ignora el halo casi transparente del borde: si no, descentra el logo en la caja.
        if (d[i + 3] >= 32) {
          const p = i / 4
          x0 = Math.min(x0, p % c.width)
          x1 = Math.max(x1, p % c.width)
          y0 = Math.min(y0, Math.floor(p / c.width))
          y1 = Math.max(y1, Math.floor(p / c.width))
        }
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
// «Reveal» y el eslogan en crema y «Less» en azul claro, a partir del logo grande con eslogan (2172 px).
const revealless = await logo(await dataUrl(join(brand, 'Logo_sf.png'), 'image/png'), {
  g0: 40,
  g1: 160,
  from: [0xf4, 0xee, 0xe5],
  to: [0x6e, 0xc0, 0xf4],
})
// Madrid Hand en blanco, a partir de su versión azul más grande (614 px; la blanca solo tiene 348 px).
const madridHand = await logo(await dataUrl(join(brand, 'IMAGOTIPO VERTICAL.png'), 'image/png'), {
  g0: 0,
  g1: 1,
  from: [0xff, 0xff, 0xff],
  to: [0xff, 0xff, 0xff],
})

// Cada portada: fondo, color del pie del Open Graph, contenido a su tamaño natural (logo recortado
// o texto a 100 px) y tamaño en la tarjeta, en el Open Graph y en la cabecera de 1600×800 (ancho en px
// del logo, o cuerpo del texto). En la cabecera, el de la tarjeta por 1,6: la misma proporción con el alto.
// En el Open Graph, lo más grande que cabe: LinkedIn lo enseña a ≈550 px de ancho.
// `anchor` es la altura del contenido que va en la línea común: en los logos, el centro de una franja de
// filas (`band`: 0 la de arriba, 1 la segunda…) o del hueco entre dos franjas (`gap`: 0, entre la 0 y la 1);
// en el texto, el centro del nombre.
const COVERS = {
  revealless: {
    bg: '#111A2C',
    foot: '#A9B4C8',
    content: `<img src="${revealless}">`,
    anchor: { band: 0 },
    size: { card: 500, og: 800 },
  },
  // Franjas: isotipo, «Madrid Hand» y «SURGERY CENTER». La línea cruza entre el isotipo y el nombre,
  // que cae casi en el centro del logo: así no queda descolgado hacia arriba.
  'madrid-hand': {
    bg: '#0E1D54',
    foot: '#AEB8DA',
    content: `<img src="${madridHand}">`,
    anchor: { gap: 0 },
    size: { card: 470, og: 535, head: 752 },
  },
  // Sin logo: portada tipográfica con el verde de las tarjetas del prototipo.
  'sistema-inventario': {
    bg: '#15291F',
    foot: '#9FDCBC',
    content: `<div class="type"><div class="name">Sistema<span>Inventario</span></div><small>Django · Python · PostgreSQL · HTMX · Docker</small></div>`,
    size: { card: 82, og: 120, head: 131 },
  },
}

const coverHtml = (
  { bg, foot, content },
  { w, h, og, label, zoom = 1, top = 0, left = 0 },
) => `<!doctype html>
<html><head><style>${fonts}
  body { width: ${w}px; height: ${h}px; background: ${bg}; position: relative; font-family: Display; }
  img { display: block; }
  #wrap { position: absolute; top: ${top}px; left: ${left}px; }
  #c { zoom: ${zoom}; width: max-content; }
  .type { font-size: 100px; color: #ECEEF1; font-weight: 600; line-height: 1; letter-spacing: -0.035em;
    text-align: center; white-space: nowrap; }
  /* text-box recorta el interlineado: cada línea va de la altura de las mayúsculas a la línea base. */
  .type .name, .type small { text-box: trim-both cap alphabetic; }
  .type .name { margin-bottom: 0.55em; }
  .type span { color: #9FDCBC; }
  .type small { display: block; font-family: Mono; font-size: 0.27em; font-weight: 400;
    letter-spacing: 0; color: #9FDCBC; }
  .foot { position: absolute; left: 64px; right: 64px; bottom: 48px; display: flex;
    justify-content: space-between; font-family: Mono; font-size: 26px; color: ${foot}; }
</style></head><body>
  <div id="wrap"><div id="c">${content}</div></div>
  ${og ? `<div class="foot"><span>alejandro.sánchez.cuétara</span><span>${label}</span></div>` : ''}
</body></html>`

const shoot = async (html, w, h, opts, p = page) => {
  await p.setViewportSize({ width: w, height: h })
  await p.setContent(html)
  await p.evaluate(() => document.fonts.ready)
  return p.screenshot(opts)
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

// El hash del contenido va en el nombre: LinkedIn y demás guardan la imagen en caché por URL,
// así que cada cambio de imagen tiene que cambiar también su URL.
const ogPaths = {}
const writeOg = async (name, png) => {
  const file = `${name}.${createHash('sha256').update(png).digest('hex').slice(0, 8)}.png`
  await writeFile(join(out, file), png)
  // Ancho y alto, de la cabecera IHDR (bytes 16 a 23).
  ogPaths[name] = { path: `/og/${file}`, width: png.readUInt32BE(16), height: png.readUInt32BE(20) }
}

// Fuera las de la ejecución anterior: con otro hash ya no las enlaza nadie.
await rm(out, { recursive: true, force: true })
await mkdir(out, { recursive: true })
for (const [lang, text] of Object.entries(LANGS)) {
  await writeOg(`default-${lang}`, await shoot(defaultHtml(text), 1200, 630, {}))
}

// Tamaño natural de cada contenido y altura de su ancla, medidos con zoom 1. En el texto, el nombre va de
// la altura de las mayúsculas a la línea base; en los logos, las franjas salen de las filas con píxeles visibles.
const natural = {}
for (const [slug, cover] of Object.entries(COVERS)) {
  await shoot(coverHtml(cover, { w: 800, h: 500 }), 800, 500, { type: 'png' })
  const m = await page.evaluate(async () => {
    const c = document.querySelector('#c')
    const r = c.getBoundingClientRect()
    const name = c.querySelector('.name')
    if (name) {
      const n = name.getBoundingClientRect()
      return { w: r.width, h: r.height, anchor: (n.top + n.bottom) / 2 - r.top }
    }
    const img = c.querySelector('img')
    const cv = document.createElement('canvas')
    cv.width = img.naturalWidth
    cv.height = img.naturalHeight
    const ctx = cv.getContext('2d')
    ctx.drawImage(img, 0, 0)
    const d = ctx.getImageData(0, 0, cv.width, cv.height).data
    const bands = []
    for (let y = 0; y < cv.height; y++) {
      let ink = false
      for (let x = 0; x < cv.width && !ink; x++) ink = d[(y * cv.width + x) * 4 + 3] >= 32
      if (!ink) continue
      const last = bands.at(-1)
      // Huecos de menos de 6 px (el punto de una i, un trazo suelto) no separan franjas.
      if (last && y - last[1] <= 6) last[1] = y + 1
      else bands.push([y, y + 1])
    }
    return { w: r.width, h: r.height, bands }
  })
  const { band, gap } = cover.anchor ?? {}
  if (band !== undefined) m.anchor = (m.bands[band][0] + m.bands[band][1]) / 2
  if (gap !== undefined) m.anchor = (m.bands[gap][1] + m.bands[gap + 1][0]) / 2
  natural[slug] = m
}

// Colocación en una portada de w×h: cada contenido a su tamaño, centrado en horizontal y con su ancla
// en la línea común `cy`, el centro vertical (en el Open Graph, el de la zona por encima del pie).
const layout = (w, cy, key) =>
  Object.fromEntries(
    Object.entries(COVERS)
      .filter(([, c]) => c.size[key])
      .map(([slug, c]) => {
        const n = natural[slug]
        const zoom = c.content.startsWith('<img') ? c.size[key] / n.w : c.size[key] / 100
        return [
          slug,
          { zoom, top: Math.round(cy - n.anchor * zoom), left: Math.round((w - n.w * zoom) / 2) },
        ]
      }),
  )
const cardLayout = layout(800, 250, 'card')
// En el Open Graph, el centro útil queda por encima del pie.
const ogLayout = layout(1200, (630 - 56) / 2, 'og')
const headLayout = layout(1600, 400, 'head')

// Reduce una captura PNG a `w` de ancho y la codifica (WebP o JPEG) con el canvas de Chromium.
const encode = async (png, w, type, quality) =>
  Buffer.from(
    await page.evaluate(
      async ({ b64, w, type, quality }) => {
        const img = new Image()
        img.src = `data:image/png;base64,${b64}`
        await img.decode()
        const c = document.createElement('canvas')
        c.width = w
        c.height = Math.round((img.height * w) / img.width)
        const ctx = c.getContext('2d')
        ctx.imageSmoothingQuality = 'high'
        ctx.drawImage(img, 0, 0, c.width, c.height)
        return c.toDataURL(type, quality).split(',')[1]
      },
      { b64: png.toString('base64'), w, type, quality },
    ),
    'base64',
  )

for (const [slug, cover] of Object.entries(COVERS)) {
  const dir = join(root, 'public', 'img', 'proyectos', slug)
  await mkdir(dir, { recursive: true })
  // 800×500: el doble del ancho máximo de una tarjeta, para pantallas de alta densidad.
  const card = coverHtml(cover, { w: 800, h: 500, ...cardLayout[slug] })
  const png = await shoot(card, 800, 500, { type: 'png' })
  await writeFile(join(dir, 'portada.webp'), Buffer.from(await toWebp(png, 0.9), 'base64'))
  await shoot(card, 800, 500, { path: join(dir, 'portada.jpg'), type: 'jpeg', quality: 88 })
  if (headLayout[slug]) {
    const head = await shoot(
      coverHtml(cover, { w: 1600, h: 800, ...headLayout[slug] }),
      1600,
      800,
      {
        type: 'png',
      },
    )
    for (const w of [800, 1600]) {
      await writeFile(join(dir, `cabecera-${w}.webp`), await encode(head, w, 'image/webp', 0.9))
      await writeFile(join(dir, `cabecera-${w}.jpg`), await encode(head, w, 'image/jpeg', 0.88))
    }
  }
  for (const [lang, { label }] of Object.entries(LANGS)) {
    const og = coverHtml(cover, { w: 1200, h: 630, og: true, label, ...ogLayout[slug] })
    await writeOg(`${slug}-${lang}`, await shoot(og, 1200, 630, {}, hd))
  }
  const { w, h, anchor, bands } = natural[slug]
  const { zoom, top: y } = cardLayout[slug]
  const mid = y + anchor * zoom
  console.log(
    `${slug}: ${Math.round(w * zoom)}×${Math.round(h * zoom)}, de y=${y} a ${Math.round(y + h * zoom)}, ` +
      `ancla en y=${mid.toFixed(1)}${bands ? `, franjas ${JSON.stringify(bands)}` : ''}`,
  )
}

await browser.close()
await writeFile(join(root, 'src', 'content', 'og.json'), `${JSON.stringify(ogPaths, null, 2)}\n`)
const n = Object.keys(COVERS).length
console.log(
  `Imágenes: ${Object.keys(LANGS).length} OG por defecto, ${n} portadas y ${n * 2} OG de casos`,
)
