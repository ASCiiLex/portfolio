// Lighthouse en producción (u otra URL base) para la portada y los tres casos, en móvil y escritorio.
// Usa el Chromium de Linux de Playwright (CHROME_PATH) y deja informes y temporales fuera del repo.
// Se ejecuta a mano: npm run lighthouse [-- <url base>], p. ej. -- http://localhost:4173 con npm run preview
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { site } from '../src/content/site.ts'

// La de devDependencies, por ruta absoluta: se lanza desde fuera del repo.
const LIGHTHOUSE = fileURLToPath(new URL('../node_modules/.bin/lighthouse', import.meta.url))
const BASE = (process.argv[2] ?? site.url).replace(/\/$/, '')
const PAGES = [
  ['portada', '/'],
  ['revealless', '/proyectos/revealless'],
  ['sistema-inventario', '/proyectos/sistema-inventario'],
  ['madrid-hand', '/proyectos/madrid-hand'],
]
const FORMS = ['mobile', 'desktop']
const CATEGORIES = ['performance', 'accessibility', 'best-practices', 'seo']

const chrome = chromium.executablePath()
if (!existsSync(chrome)) {
  console.error(`No está el Chromium de Playwright en ${chrome}: npx playwright install chromium`)
  process.exit(1)
}

const run = mkdtempSync(join(tmpdir(), 'portfolio-lighthouse-'))
// En WSL, chrome-launcher crea el perfil temporal con una ruta de Windows que acaba relativa al
// directorio actual: se lanza desde aquí dentro y se borra al terminar.
const cwd = join(run, 'chrome')
mkdirSync(cwd)

const score = (s) => (s == null ? '—' : String(Math.round(s * 100)))
console.assert(score(0.995) === '100' && score(0.5) === '50' && score(null) === '—')

const rows = []
let failed = false
try {
  for (const [name, path] of PAGES) {
    for (const form of FORMS) {
      const base = join(run, `${name}-${form}`)
      const args = [
        BASE + path,
        '--quiet',
        '--chrome-flags=--headless=new',
        '--output=json',
        '--output=html',
        `--output-path=${base}`,
        ...(form === 'desktop' ? ['--preset=desktop'] : []),
      ]
      const r = spawnSync(LIGHTHOUSE, args, { cwd, env: { ...process.env, CHROME_PATH: chrome } })
      if (r.status !== 0) {
        failed = true
        console.error(`Falló ${name} (${form}):\n${r.stderr}`)
        continue
      }
      const report = JSON.parse(readFileSync(`${base}.report.json`, 'utf8'))
      const audit = (id) => report.audits[id].displayValue
      rows.push({
        página: name,
        formato: form,
        ...Object.fromEntries(CATEGORIES.map((c) => [c, score(report.categories[c].score)])),
        LCP: audit('largest-contentful-paint'),
        CLS: audit('cumulative-layout-shift'),
        TBT: audit('total-blocking-time'),
      })
    }
  }
} finally {
  rmSync(cwd, { recursive: true, force: true })
}

console.table(rows)
console.log(`${BASE} · informes HTML y JSON en ${run}`)
if (failed) process.exit(1)
