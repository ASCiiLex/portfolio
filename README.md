# Portfolio · Alejandro Sánchez Cuétara

Web personal y portfolio: portada con proyectos, trayectoria y un formulario «¿Qué necesitas?» para empleo y clientes, más un caso de estudio por proyecto. Bilingüe (ES/EN), con modo claro y oscuro, y sitio estático, sin backend propio.

## Stack

- React 19 + TypeScript (strict) + Vite
- React Router: `/`, `/proyectos/:slug`, `/privacidad` y 404 propia
- i18n con un contexto propio (`src/i18n.tsx`) y contenidos tipados por idioma
- CSS plano con variables (`src/styles.css`): el modo oscuro sale de los mismos tokens con `light-dark()`
- Fuentes autoalojadas con Fontsource: Space Grotesk, Inter y JetBrains Mono
- Formulario con [Formspree](https://formspree.io)
- Vitest + Testing Library, ESLint + Prettier

## Arrancarlo

Requiere Node 20 o posterior.

```bash
npm install
npm run dev        # http://localhost:5173
```

| Script              | Qué hace                                         |
| ------------------- | ------------------------------------------------ |
| `npm run dev`       | Servidor de desarrollo                           |
| `npm run build`     | Typecheck y build estático en `dist/`            |
| `npm run preview`   | Sirve `dist/` en local                           |
| `npm run typecheck` | Solo TypeScript                                  |
| `npm run lint`      | ESLint                                           |
| `npm run format`    | Prettier                                         |
| `npm test`          | Tests (portada, idioma, rutas, 404 y formulario) |

## Editar contenidos

Todo el texto vive en `src/content/`, separado de los componentes:

- `es.ts` y `en.ts`: textos de cada idioma. Los dos cumplen el tipo `Content` (`types.ts`), así que TypeScript avisa si falta algo en uno de ellos.
- `site.ts`: datos que no cambian con el idioma (email, enlaces, CV, foto y orden de las secciones).

Los datos que faltan aparecen como `[pendiente]` en la web.

Archivos que hay que aportar en `public/`:

- `public/img/foto.jpg`: foto de «Sobre mí» (se muestra a 132×164 px; mejor a 264×328 px o más).
- `public/cv/CV_Alejandro_Sanchez_Cuetara_Full_Stack.pdf`: CV de los botones «Descargar CV».
- Capturas: en `public/proyectos/<slug>/`, enlazadas desde el contenido con `src` (ver abajo).

## Añadir un caso de estudio

1. Añade un objeto a `cases` en `es.ts` **y** en `en.ts`, con el mismo `slug` (el tipo `CaseStudy` dice qué campos lleva).
2. Pon `published: true` para que salga en la portada y tenga ruta en `/proyectos/<slug>`. Con `false` queda preparado pero sin publicar, como Iris.
3. Capturas: deja las imágenes en `public/proyectos/<slug>/` y añade `src` en `cover` y en cada `shots`, por ejemplo `{ src: '/proyectos/revealless/feed.webp', alt: '…', caption: '…' }`. Sin `src` se pinta un marcador con el texto alternativo. Usa WebP o AVIF: la portada del caso va a 16:8 y las demás a 4:3, con unos 1600 px de ancho como máximo. En Madrid Hand, nunca datos de pacientes.
4. Añade la URL a `public/sitemap.xml`.

El orden de `cases` es el de la portada y el de «Siguiente caso».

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

## Despliegue (paso 5, fuera de esta versión)

`npm run build` genera un sitio estático en `dist/`. Las rutas de la SPA ya tienen fallback a `index.html` en Vercel (`vercel.json`) y en Netlify (`public/_redirects`). En GitHub Pages haría falta copiar `dist/index.html` a `dist/404.html`.

Con el dominio definitivo: rellena `url` en `src/content/site.ts` (se añade solo al JSON-LD de la portada), sustituye `[pendiente-dominio]` en `public/sitemap.xml`, activa la línea `Sitemap` de `public/robots.txt` y añade `og:url` y `og:image` en `index.html`.
