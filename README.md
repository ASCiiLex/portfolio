# Portfolio · Alejandro Sánchez Cuétara

Web personal y portfolio: portada con proyectos, trayectoria y un formulario «¿Qué necesitas?» para empleo y clientes, más un caso de estudio por proyecto. Bilingüe (ES/EN), con modo claro y oscuro, y sitio estático, sin backend propio.

## Stack

- React 19 + TypeScript (strict) + Vite
- React Router: `/`, `/proyectos/:slug`, `/privacidad` y 404 propia; en inglés, las mismas rutas con el prefijo `/en/`
- Prerender en el build: un HTML por ruta e idioma con su contenido y su `<head>` (título, descripción, Open Graph, canonical y hreflang)
- i18n sin dependencias: el idioma sale de la URL (`src/i18n.ts`, `src/routes.ts`) y los contenidos están tipados por idioma
- CSS plano con variables (`src/styles.css`): el modo oscuro sale de los mismos tokens con `light-dark()`. Es el tema por defecto, sin seguir el del sistema; el claro solo se activa con el conmutador y se guarda en `localStorage`
- Fuentes autoalojadas con Fontsource: Space Grotesk, Inter y JetBrains Mono, con `font-display: optional` (el plugin `fontDisplayOptional` de `vite.config.ts` lo cambia en el CSS de Fontsource, que trae `swap`, y `scripts/prerender.js` hace fallar el build si queda algún `swap`). `index.html` precarga el subconjunto latino de las tres: con red normal llegan a tiempo y se usan desde el primer pintado; si alguna tarda, esa visita sigue con su respaldo y no se cambia después, así que nunca hay salto (CLS 0 también con red lenta), y las páginas siguientes ya la toman de la caché. Ese respaldo está ajustado para que se parezca lo más posible: `src/styles.css` declara uno por familia (Arial, o Courier New en la monoespaciada; Liberation en Linux, con las mismas métricas) con `size-adjust` y `ascent`/`descent-override`, en regular y en negrita, y otro con Roboto para Android, que no tiene Arial ni Liberation (solo Inter y Space Grotesk: la monoespaciada de Android ya tiene el mismo ancho). Los valores salen de las métricas de cada fuente, ponderadas con el texto de la portada (los de Roboto, con Roboto 3 y los titulares a 600, como los dibuja su versión variable); si se cambia de fuente, hay que recalcularlos
- Formulario con [Formspree](https://formspree.io)
- Vitest + Testing Library, ESLint + Prettier; Playwright (solo en desarrollo) para las imágenes Open Graph

## Arrancarlo

Requiere Node 22 (fijado en `.nvmrc`, que también lee el build de Cloudflare).

```bash
npm install
npm run dev        # http://localhost:5173
```

| Script               | Qué hace                                                                    |
| -------------------- | --------------------------------------------------------------------------- |
| `npm run dev`        | Servidor de desarrollo                                                      |
| `npm run build`      | Typecheck, build y prerender de todas las rutas en `dist/`                  |
| `npm run preview`    | Sirve `dist/` en local                                                      |
| `npm run og`         | Regenera las portadas de las tarjetas y las imágenes Open Graph (ver abajo) |
| `npm run lighthouse` | Lighthouse en producción, portada y los tres casos (ver «Lighthouse»)       |
| `npm run typecheck`  | Solo TypeScript                                                             |
| `npm run lint`       | ESLint                                                                      |
| `npm run format`     | Prettier                                                                    |
| `npm test`           | Tests (portada, idioma, rutas, 404, formulario y prerender)                 |

## Editar contenidos

Todo el texto vive en `src/content/`, separado de los componentes:

- `es.ts` y `en.ts`: textos de cada idioma. Los dos cumplen el tipo `Content` (`types.ts`), así que TypeScript avisa si falta algo en uno de ellos.
- `site.ts`: datos que no cambian con el idioma (dominio, email, enlaces, CV, foto y orden de las secciones).

Los datos que faltan se marcan en el contenido con `[pendiente]` (o `[pending]`, y admiten detalle: `[pendiente: cifras]`), y esas marcas no se pintan nunca (`src/pending.ts`). En un caso, un apartado cuyo texto queda vacío sin ellas (problema, contexto, resultado sin métricas, qué haría después, el «por qué» o el «qué sacrifiqué» de una decisión, el papel o el contexto de la cabecera) no aparece, y los demás se renumeran. En cuanto se sustituye la marca por el dato, el apartado aparece solo, sin tocar código.

Archivos que hay que aportar en `public/`:

- `public/img/foto.jpg`: foto de «Sobre mí» (se muestra a 132×164 px; mejor a 264×328 px o más).
- `public/cv/CV_Alejandro_Sanchez_Cuetara_Full_Stack.pdf`: CV de los botones «Descargar CV».
- Capturas: en `public/img/proyectos/<slug>/`, enlazadas desde el contenido con `image` (ver abajo).

## Añadir un caso de estudio

1. Añade un objeto a `cases` en `es.ts` **y** en `en.ts`, con el mismo `slug` (el tipo `CaseStudy` dice qué campos lleva).
2. Pon `published: true` para que salga en la portada y tenga ruta en `/proyectos/<slug>`. Con `false` queda preparado pero sin publicar, como Iris.
3. Portada de la tarjeta e imagen para redes (opcionales): `card` es la ruta sin extensión de un `.webp` de 16:10 y su `.jpg` de respaldo (`/img/proyectos/<slug>/portada`), y su imagen Open Graph, una PNG de 1200×630 a doble densidad (2400×1260) por idioma (`/og/<slug>-<idioma>.<hash>.png`). Las genera `npm run og` (ver «Portadas e imágenes Open Graph»). Sin `card`, la tarjeta muestra el marcador de `cover`; sin imagen Open Graph propia, se usa la de por defecto. En la cabecera del caso manda el vídeo, si lo hay; si no, va `cover`: en Madrid Hand y SistemaInventario, la portada de marca a 16:8 (`cabecera-{800,1600}`, también de `npm run og`, con `size.head` en `COVERS`), con `alt: ''` porque es decorativa.
4. Capturas, solo dentro del caso: añade el original a `CAPTURAS` en `scripts/capturas.py` y ejecútalo (`python3 scripts/capturas.py`, con Pillow); deja en `public/img/proyectos/<slug>/` un `<nombre>-<ancho>.webp` y su `.jpg` por cada ancho (320 para las miniaturas, 640, 1280 y 1920 como máximo, sin ampliar nunca el original). Las de Madrid Hand se capturan antes de la web publicada con `node scripts/capturas-madrid-hand.js` (solo páginas públicas, nunca el panel ni datos de pacientes). Las de SistemaInventario salen de su demo en local (botón «Entrar en la demo», con datos ficticios), a 1440 × 900 y con la barra «Demo con datos ficticios» a la vista. Nunca en `public/proyectos/`: una carpeta con el nombre de una página haría que Cloudflare la tratara como carpeta. Registra la imagen en `images` de `src/content/site.ts` (ruta sin ancho ni extensión, anchos y alto al ancho mayor) y ponla en `image` de `cover` o de cada `shots`, con un `alt` descriptivo y `caption` en los dos idiomas. Van en la galería del caso, en el orden de `shots`: un visor 16:10 donde cada imagen se ve entera, miniaturas, flechas, teclado (← →), deslizamiento en móvil, contador y ampliación al pulsar el visor. Solo se pide la imagen activa (la primera, con prioridad) y las miniaturas en diferido; cuando la activa termina de cargar, se precargan la anterior y la siguiente. Solo entran las capturas con `image`: sin ninguna, el caso no tiene apartado «Capturas», y en cuanto se añade la primera aparece la galería con su número, sin tocar código. Un pie con `[pendiente]` no se muestra. Nunca como imagen Open Graph. En Madrid Hand, nunca datos de pacientes.
5. Vídeo (opcional): `video` con el id de YouTube, un `title` accesible por idioma y una portada propia (`poster`, generada igual que las capturas a partir de la miniatura `i.ytimg.com/vi/<id>/maxresdefault.jpg`). Ocupa el lugar de la captura de portada como elemento principal del caso, tras una fachada: el reproductor de `youtube-nocookie.com` solo se carga al pulsar play, así que antes no hay peticiones a Google ni cookies. La política de privacidad debe mencionarlo.
   El build lo prerenderiza en los dos idiomas y lo añade al sitemap sin más pasos. El orden de `cases` es el de la portada y el de «Siguiente caso».

## Portadas e imágenes Open Graph

`npm run og` (`scripts/og-image.js`) compone con Playwright, en el tema oscuro de la web:

- `public/og/default-{es,en}.<hash>.png`: la imagen Open Graph por defecto, a 1200×630: a doble densidad, su texto pequeño pierde trazos cuando LinkedIn la reduce para el feed;
- `public/img/proyectos/<slug>/portada.webp` y `.jpg` (800×500, 16:10): la portada de marca de cada tarjeta, al estilo de las tarjetas «Destacado» de LinkedIn;
- `public/og/<slug>-{es,en}.<hash>.png`: la misma portada a 1200×630 a doble densidad (2400×1260), con un pie «Caso de estudio» o «Case study»;
- `src/content/og.json`: la ruta de cada Open Graph con el hash (8 caracteres del SHA-256 de su contenido) en el nombre, su ancho y su alto, que usan `og:image`, `og:image:width` y `og:image:height`. Así cada cambio de imagen cambia su URL y LinkedIn no sigue enseñando la de su caché;
- `public/img/proyectos/<slug>/cabecera-{800,1600}.{webp,jpg}` (16:8): la misma portada en la cabecera de los casos sin vídeo.

Las tres portadas comparten una línea a media altura: los nombres de RevealLess y SistemaInventario (el centro de la franja que va de las mayúsculas a la línea base) van sobre ella, con su eslogan o subtítulo debajo, y en Madrid Hand la línea pasa entre el isotipo y el nombre, de modo que el logo queda centrado. Son: RevealLess, con su logo con eslogan sobre su marino y los colores de su versión oscura; Madrid Hand, con su logo recoloreado en blanco (desde la versión azul más grande) sobre su marino `#0E1D54`; y SistemaInventario, tipográfica, con el verde del prototipo. Los logos originales van en `brand-src/`, que está en `.gitignore`, así que no se sube ni entra en el build. Para regenerar las portadas hace falta tenerla en local; las imágenes generadas sí se suben.

## Formulario «¿Qué necesitas?»

El destino depende de la opción elegida:

| Opción                               | Variable                       | Tipo     |
| ------------------------------------ | ------------------------------ | -------- |
| Un perfil para mi equipo             | `VITE_FORM_ENDPOINT_EMPLEO`    | Empleo   |
| Un proyecto web · Mejorar un proceso | `VITE_FORM_ENDPOINT_PROYECTOS` | Clientes |

Configuración:

1. En Formspree, crea dos formularios, cada uno con su email de destino, y copia sus endpoints (`https://formspree.io/f/<id>`).
2. En local, copia `.env.example` a `.env.local` y rellena las dos variables. En el hosting, defínelas en sus variables de entorno. `.env*` no se sube al repositorio.
3. El asunto llega como `[Portfolio] <opción> · <nombre>`.

Notas:

- Las variables `VITE_*` acaban en el JavaScript público: es normal en Formspree (el endpoint no es secreto), pero activa en Formspree la restricción por dominio y su protección antispam.
- El campo oculto `_gotcha` es un honeypot: si llega relleno, la web finge el éxito y no envía nada.
- Si falta el endpoint o falla el envío, el formulario muestra el error y ofrece el email directo.

## Idiomas

El español está en la raíz y el inglés en `/en/` con las mismas rutas (`/en/proyectos/revealless`). Cada página declara `hreflang` hacia su otra versión y el selector ES/EN enlaza con ella. Al elegir idioma se guarda en `localStorage`, y en la siguiente visita un script del `<head>` lleva a esa versión antes de pintar. Los rastreadores no tienen esa preferencia, así que siempre ven la URL pedida.

## Prerender

`npm run build` compila el cliente, luego `src/entry-server.tsx` con el build SSR de Vite, y `scripts/prerender.js` escribe en `dist/`:

- un HTML por ruta e idioma, con el contenido ya renderizado y su `<head>` propio: `/proyectos/revealless` va en `proyectos/revealless.html` y `/en/` en `en/index.html`, para que Cloudflare sirva cada URL canónica sin redirigirla;
- `404.html` (con `noindex`), que los hostings estáticos sirven en cualquier ruta que no exista;
- `sitemap.xml` (con `hreflang`) y `robots.txt`.

En el navegador, React hidrata el HTML si es de esa misma ruta y, si no (la 404), pinta desde cero. Así no hay avisos de hidratación. No hace falta servidor en producción.

## Lighthouse

`npm run lighthouse` (`scripts/lighthouse.js`) pasa Lighthouse a la web publicada (`url` de `site.ts`), o a otra URL base con `npm run lighthouse -- http://localhost:4173` (por ejemplo, contra `npm run preview` antes de publicar), a la portada y a los tres casos, en móvil y en escritorio, y muestra una tabla con las cuatro categorías, LCP, CLS y TBT. Necesita red y tarda alrededor de un minuto.

- Usa el Lighthouse de `devDependencies` (versión exacta, 13.9.1) y el Chromium de Linux de Playwright como `CHROME_PATH`, sin interfaz. Si falta, `npx playwright install chromium`.
- Lighthouse no ve los saltos por cambio de fuente: con su red las fuentes precargadas llegan antes del primer pintado. Para eso hay que medir con las fuentes retrasadas (por ejemplo, con Playwright, retrasando las peticiones `.woff2` y sumando los `layout-shift` con `PerformanceObserver`).
- Los informes HTML y JSON quedan en una carpeta nueva del directorio temporal del sistema (`/tmp/portfolio-lighthouse-XXXXXX`); el script imprime su ruta.
- En WSL, chrome-launcher crea el perfil temporal de Chrome con una ruta de Windows (`C:\Users\…\AppData\Local\lighthouse.XXXX`) que acaba como carpeta relativa al directorio actual. Por eso el script lanza Lighthouse desde una subcarpeta de esa carpeta temporal y la borra al terminar. Si alguna vez se lanza Lighthouse a mano desde el repo, `.gitignore` las ignora (`*lighthouse.*/`), pero hay que borrarlas.

## Despliegue

Producción: **https://alejandrosanchezcuetara.es**, un Worker de Cloudflare con recursos estáticos y un script mínimo delante (`src/worker.ts`), conectado a GitHub con Workers Builds. Cada push a `main` despliega solo.

`wrangler.jsonc` define el Worker: nombre `portfolio`, script `src/worker.ts`, recursos en `./dist` con el binding `ASSETS` y estas reglas:

- `run_worker_first: true`: todas las peticiones pasan por el script, también las de rutas que existen como archivo. Responde 301 al dominio canónico, con la misma ruta y query, a lo que llega por `portfolio.alejandrosanchezcuetara.workers.dev` (los CV ya enviados enlazan ahí), por `www.alejandrosanchezcuetara.es` o por `http://alejandrosanchezcuetara.es`. Lo demás, incluidas las vistas previas de Cloudflare (`<x>-portfolio.<subdominio>.workers.dev`, que llevan `noindex`) y `wrangler dev`, lo delega en `env.ASSETS`, que aplica las dos reglas siguientes y `_headers`.

- `html_handling: "auto-trailing-slash"`: `ruta.html` se sirve en `/ruta` y `carpeta/index.html` en `/carpeta/`, con 200 y sin redirigir, que es como escribe el prerender cada URL canónica.
- `not_found_handling: "404-page"`: lo que no existe devuelve `dist/404.html` con código 404. No hay fallback de SPA.

Configuración en Cloudflare (Workers & Pages → el Worker `portfolio` → Settings → Build):

| Campo              | Valor                 |
| ------------------ | --------------------- |
| Repositorio        | `ASCiiLex/portfolio`  |
| Rama de producción | `main`                |
| Comando de build   | `npm run build`       |
| Comando de deploy  | `npx wrangler deploy` |

`npx wrangler deploy` usa la versión de wrangler fijada en `devDependencies` (necesita Node 22.19 o posterior).

Variables: `VITE_FORM_ENDPOINT_EMPLEO` y `VITE_FORM_ENDPOINT_PROYECTOS`, con los endpoints de Formspree, en **Settings → Build → Variables and secrets** (las de build, no las de runtime del Worker). Se leen en el build, así que tras cambiarlas hay que volver a desplegar. La versión de Node sale de `.nvmrc`.

`public/_headers` acaba en `dist/` y Cloudflare lo aplica a los recursos estáticos sin servirlo: caché de un año e inmutable para `/assets/*` (llevan hash), revalidación en cada visita para el HTML y lo demás, y cabeceras de seguridad (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`).

### Dominio

- `url` en `src/content/site.ts` (sin barra final) es la única fuente de las URL absolutas: canonical, hreflang, `og:url`, `og:image`, sitemap, robots y JSON-LD. `src/worker.ts` toma de ahí el dominio canónico.
- La zona `alejandrosanchezcuetara.es` está en Cloudflare (plan Free), con los nameservers de Cloudflare puestos en Hostinger, donde se compró el dominio.
- Los dos dominios del Worker, `alejandrosanchezcuetara.es` y `www.alejandrosanchezcuetara.es`, se declaran en `wrangler.jsonc` como `routes` con `custom_domain: true`: el código es la fuente de verdad y cada despliegue los crea con su DNS y su certificado, sin tocar el panel. Necesitan la zona activa y que no haya ya un CNAME en esos nombres; si no, el despliegue falla y sigue publicada la versión anterior. `workers_dev: true` va explícito porque, con `routes`, Cloudflare apaga workers.dev y la redirección desde los CV dejaría de llegar.
- Formspree solo acepta envíos desde el dominio de «Restrict to Domain».
- Para cambiar de dominio: `url` en `site.ts`, `routes` en `wrangler.jsonc`, el host de workers.dev en `src/worker.ts` si cambia y Formspree.
