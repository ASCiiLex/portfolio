// Genera public/og/default-{es,en}.png (1200×630), en el tema oscuro de la web. Se ejecuta a mano: npm run og
import { mkdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const root = fileURLToPath(new URL('..', import.meta.url))
const out = join(root, 'public', 'og')

// Fuentes incrustadas: una página en about:blank no puede cargar file://.
const font = async (pkg, file) => {
  const path = join(root, 'node_modules', '@fontsource-variable', pkg, 'files', file)
  return `data:font/woff2;base64,${(await readFile(path)).toString('base64')}`
}
const display = await font('space-grotesk', 'space-grotesk-latin-wght-normal.woff2')
const mono = await font('jetbrains-mono', 'jetbrains-mono-latin-wght-normal.woff2')

const LANGS = {
  es: { before: 'Full Stack con visión de ', accent: 'negocio', after: '.' },
  en: { before: 'Full Stack with a ', accent: 'business', after: ' mindset.' },
}

const html = ({ before, accent, after }) => `<!doctype html>
<html><head><style>
  @font-face { font-family: Display; src: url(${display}); font-weight: 300 700; }
  @font-face { font-family: Mono; src: url(${mono}); font-weight: 100 800; }
  * { margin: 0; box-sizing: border-box; }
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

await mkdir(out, { recursive: true })
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
for (const [lang, text] of Object.entries(LANGS)) {
  await page.setContent(html(text))
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: join(out, `default-${lang}.png`) })
}
await browser.close()
console.log(`OG: ${Object.keys(LANGS).length} imágenes en public/og/`)
