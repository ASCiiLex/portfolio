import { useEffect, useRef, useState } from 'react'
import type { Shot as ShotData, ShotImage, Tint } from '../content/types'
import { useLang } from '../i18n'

const srcSet = (img: ShotImage, ext: string) =>
  img.widths.map((w) => `${img.src}-${w}.${ext} ${w}w`).join(', ')

// Ancho del contenedor: 1200 px menos 2×32 de margen; por debajo, casi todo el viewport.
export const CONTAINER_SIZES = '(min-width: 1200px) 1136px, 100vw'

interface PictureProps {
  image: ShotImage
  alt: string
  sizes: string
  eager?: boolean
  className?: string
}

// WebP con JPEG de respaldo, en todos los anchos generados.
export function Picture({ image, alt, sizes, eager = false, className }: PictureProps) {
  const width = image.widths[image.widths.length - 1] as number
  return (
    <picture>
      <source type="image/webp" srcSet={srcSet(image, 'webp')} sizes={sizes} />
      <img
        className={className}
        src={`${image.src}-${width}.jpg`}
        srcSet={srcSet(image, 'jpg')}
        sizes={sizes}
        width={width}
        height={image.height}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
      />
    </picture>
  )
}

interface Props {
  shot: ShotData
  tint: Tint
  // Solo para el marcador: la captura real conserva su proporción.
  ratio: string
  eager?: boolean
}

// Captura real si hay `image` (se amplía al pulsarla); si no, un marcador con el texto alternativo.
export function Shot({ shot, tint, ratio, eager = false }: Props) {
  if (shot.image) return <Zoomable shot={shot} image={shot.image} eager={eager} />
  return (
    <div
      className={`shot shot--${tint}`}
      style={{ aspectRatio: ratio }}
      role="img"
      aria-label={shot.alt}
    >
      <span aria-hidden="true">{shot.alt}</span>
    </div>
  )
}

function Zoomable({ shot, image, eager }: { shot: ShotData; image: ShotImage; eager: boolean }) {
  const { t } = useLang()
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  // <dialog> modal: atrapa el foco, cierra con Esc y lo devuelve al botón al cerrar.
  useEffect(() => {
    if (open) dialog.current?.showModal()
  }, [open])

  return (
    <>
      <button
        type="button"
        className="shot-zoom"
        aria-haspopup="dialog"
        aria-label={`${t.caseStudy.zoom}: ${shot.alt}`}
        onClick={() => setOpen(true)}
      >
        <Picture
          image={image}
          alt={shot.alt}
          sizes={CONTAINER_SIZES}
          eager={eager}
          className="shot shot--image"
        />
      </button>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={shot.caption ?? shot.alt}
        onClose={() => setOpen(false)}
        // Pulsar fuera de la imagen (en el fondo) también cierra.
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        {/* La imagen grande solo se pide al abrir. */}
        {open && (
          <figure className="lightbox__body">
            <button
              type="button"
              className="lightbox__close"
              aria-label={t.caseStudy.close}
              onClick={() => dialog.current?.close()}
            >
              ×
            </button>
            {/* En móvil la imagen va a más alto que la pantalla y se desplaza en horizontal. */}
            <div className="lightbox__scroll" tabIndex={0}>
              <Picture image={image} alt={shot.alt} sizes="(max-width: 700px) 300vw, 100vw" eager />
            </div>
            {shot.caption && <figcaption>{shot.caption}</figcaption>}
          </figure>
        )}
      </dialog>
    </>
  )
}
