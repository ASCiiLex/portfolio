// Captura páginas públicas de madridhand.es (sin panel ni datos de pacientes) a 2× de densidad
// y deja los originales en brand-src/madridhand/, de donde los toma scripts/capturas.py.
// Se ejecuta a mano: node scripts/capturas-madrid-hand.js
// Las capturas `fullPage` redimensionan la ventana y Amelia se repinta con un fundido: por eso
// cada captura usa una ventana lo bastante alta y nunca `fullPage`.
import { mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const OUT = fileURLToPath(new URL('../brand-src/madridhand', import.meta.url))
await mkdir(OUT, { recursive: true })
const browser = await chromium.launch()

async function open(url, width, mobile = false, height = mobile ? 844 : 900) {
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 2,
    isMobile: mobile,
    hasTouch: mobile,
  })
  const page = await ctx.newPage()
  await page.goto(url, { waitUntil: 'networkidle' })
  // Imágenes diferidas: recorre la página y vuelve arriba.
  for (let y = 0; y < 6000; y += 500) {
    await page.mouse.wheel(0, 500)
    await page.waitForTimeout(100)
  }
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForLoadState('networkidle')
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all(
      [...document.images].map((i) =>
        i.complete
          ? null
          : new Promise((r) => {
              i.onload = i.onerror = r
            }),
      ),
    )
  })
  // Banner de cookies: si aparece, se oculta antes de capturar.
  const banners = await page.evaluate(() => {
    const sel =
      '[id*=cookie i],[class*=cookie i],[id*=consent i],[class*=consent i],[class*=cmplz i],[id*=cmplz i],#moove_gdpr_cookie_info_bar,.cky-consent-container'
    const found = [...document.querySelectorAll(sel)].filter(
      (e) => e.getBoundingClientRect().height > 0,
    )
    found.forEach((e) => (e.style.display = 'none'))
    return found.length
  })
  await page.waitForTimeout(2500) // animaciones de entrada (Elementor, Amelia)
  return { ctx, page, banners }
}

const report = []
{
  const { ctx, page, banners } = await open('https://madridhand.es/', 1440)
  await page.screenshot({ path: `${OUT}/inicio-1440.png` })
  report.push({ page: 'inicio', banners })
  await ctx.close()
}
{
  // Ventana alta: la cuadrícula se ve sin desplazar, así no se activa la cabecera fija.
  const { ctx, page, banners } = await open('https://madridhand.es/', 1440, false, 2200)
  const clip = await page.evaluate(() => {
    const h = [...document.querySelectorAll('h3')].find((e) =>
      /técnicas quirúrgicas avanzadas/i.test(e.innerText),
    )
    let c = h
    while (c && !/Lesiones/.test(c.innerText)) c = c.parentElement
    const r = c.getBoundingClientRect()
    return { x: 0, y: Math.round(r.top) - 24, width: 1440, height: Math.round(r.height) + 48 }
  })
  await page.screenshot({ path: `${OUT}/tratamientos-1440.png`, clip })
  report.push({ page: 'tratamientos', banners, clip })
  await ctx.close()
}
{
  const { ctx, page, banners } = await open('https://madridhand.es/pedir-cita/', 1440, false, 1400)
  await page.waitForSelector('#amelia-container')
  await page.waitForTimeout(2500)
  const clip = await page.evaluate(() => {
    const h1 = document.querySelector('h1').getBoundingClientRect()
    const am = document.querySelector('#amelia-v2-booking-1000').getBoundingClientRect()
    return {
      x: 0,
      y: Math.round(h1.top) - 40,
      width: 1440,
      height: Math.round(am.bottom - h1.top) + 80,
    }
  })
  const empty = await page.evaluate(() =>
    [...document.querySelectorAll('#amelia-container input')].every((i) => !i.value),
  )
  await page.screenshot({ path: `${OUT}/pedir-cita-1440.png`, clip })
  report.push({ page: 'pedir-cita', banners, clip, empty })
  await ctx.close()
}
{
  const { ctx, page, banners } = await open('https://madridhand.es/', 390, true)
  await page.screenshot({ path: `${OUT}/inicio-390.png` })
  report.push({ page: 'inicio-390', banners })
  await ctx.close()
}
console.log(JSON.stringify(report))
await browser.close()
