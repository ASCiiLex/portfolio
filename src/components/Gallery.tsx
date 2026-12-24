import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from 'react'
import type { Shot as ShotData, ShotImage } from '../content/types'
import { useLang } from '../i18n'
import { ArrowLeft, ArrowRight } from './icons'
import { CONTAINER_SIZES, Picture, Shot, srcSet } from './Shot'

// Desplazamiento mínimo, en px, para que un gesto cuente como deslizar.
const SWIPE = 40

// Visor 16:10 con la imagen entera, miniaturas, flechas, teclado (← →), deslizamiento y ampliación.
// Solo se pide la imagen activa; las miniaturas, en diferido.
export function Gallery({ shots }: { shots: ShotData[] }) {
  const { t } = useLang()
  const cs = t.caseStudy
  const [index, setIndex] = useState(0)
  // El anuncio solo suena al cambiar de imagen, no al cargar la página.
  const [moved, setMoved] = useState(false)
  const [zoom, setZoom] = useState(false)
  const thumbs = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const touchX = useRef<number | null>(null)
  const total = shots.length

  // Cuando termina la imagen activa, se precargan la anterior y la siguiente con los mismos `sizes`
  // que el visor: al cambiar, el navegador ya tiene el tamaño que va a elegir y no se ve el fondo vacío.
  useEffect(() => {
    const view = stage.current?.querySelector<HTMLImageElement>('.gallery__view img')
    if (!view || total < 2) return
    const preload = () => {
      for (const s of [shots[(index + total - 1) % total], shots[(index + 1) % total]]) {
        if (!s?.image) continue
        const img = new Image()
        img.sizes = CONTAINER_SIZES
        img.srcset = srcSet(s.image, 'webp')
      }
    }
    // La primera puede llegar cargada en el HTML prerenderizado, antes de hidratar.
    if (view.complete) preload()
    else view.addEventListener('load', preload, { once: true })
    return () => view.removeEventListener('load', preload)
  }, [index, shots, total])

  const shot = shots[index]
  if (!shot) return null

  const go = (i: number) => {
    const next = (i + total) % total
    setIndex(next)
    setMoved(true)
    const row = thumbs.current
    const thumb = row?.children[next] as HTMLElement | undefined
    if (!row || !thumb) return
    // Centra la miniatura activa moviendo solo la fila, nunca la página.
    row.scrollLeft = thumb.offsetLeft - (row.clientWidth - thumb.offsetWidth) / 2
    if (row.contains(document.activeElement)) thumb.focus()
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    go(index + (e.key === 'ArrowRight' ? 1 : -1))
  }

  const onTouchEnd = (e: TouchEvent) => {
    const start = touchX.current
    const end = e.changedTouches[0]?.clientX
    touchX.current = null
    if (start == null || end == null || Math.abs(end - start) < SWIPE) return
    go(index + (end < start ? 1 : -1))
  }

  return (
    <figure className="gallery" onKeyDown={total > 1 ? onKeyDown : undefined}>
      <div
        className="gallery__stage"
        ref={stage}
        onTouchStart={(e) => (touchX.current = e.touches[0]?.clientX ?? null)}
        onTouchEnd={onTouchEnd}
      >
        {shot.image ? (
          <button
            type="button"
            className="gallery__view"
            aria-haspopup="dialog"
            aria-label={`${cs.zoom}: ${shot.alt}`}
            onClick={() => setZoom(true)}
          >
            <Picture
              key={shot.image.src}
              image={shot.image}
              alt={shot.alt}
              sizes={CONTAINER_SIZES}
              eager={index === 0}
            />
          </button>
        ) : (
          <Shot shot={shot} tint="neutral" ratio="16 / 10" />
        )}
        {total > 1 && (
          <>
            <button
              type="button"
              className="gallery__arrow gallery__arrow--prev"
              aria-label={cs.prev}
              onClick={() => go(index - 1)}
            >
              <ArrowLeft />
            </button>
            <button
              type="button"
              className="gallery__arrow gallery__arrow--next"
              aria-label={cs.next}
              onClick={() => go(index + 1)}
            >
              <ArrowRight />
            </button>
            <p className="gallery__count mono" aria-hidden="true">
              {index + 1} / {total}
            </p>
          </>
        )}
      </div>
      <figcaption className="gallery__caption">{shot.caption}</figcaption>
      <p className="sr-only" aria-live="polite">
        {moved && `${index + 1} / ${total}: ${shot.caption ?? shot.alt}`}
      </p>
      {total > 1 && (
        <div className="gallery__thumbs" ref={thumbs}>
          {shots.map((s, i) => (
            <button
              key={s.alt}
              type="button"
              className="gallery__thumb"
              aria-label={`${cs.show} ${i + 1}: ${s.caption ?? s.alt}`}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => go(i)}
            >
              {s.image ? (
                <Picture image={s.image} alt="" sizes="120px" />
              ) : (
                <span aria-hidden="true">{i + 1}</span>
              )}
            </button>
          ))}
        </div>
      )}
      {zoom && shot.image && (
        <Lightbox shot={shot} image={shot.image} onClose={() => setZoom(false)} />
      )}
    </figure>
  )
}

interface LightboxProps {
  shot: ShotData
  image: ShotImage
  onClose: () => void
}

// <dialog> modal: atrapa el foco, cierra con Esc y lo devuelve al visor al cerrar.
// Va dentro de la galería, así que ← → también cambian de imagen con la ampliación abierta.
function Lightbox({ shot, image, onClose }: LightboxProps) {
  const { t } = useLang()
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = dialog.current
    if (d && !d.open) d.showModal()
  }, [])

  return (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-label={shot.caption ?? shot.alt}
      onClose={onClose}
      // Pulsar fuera de la imagen (en el fondo) también cierra.
      onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
    >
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
          <Picture
            key={image.src}
            image={image}
            alt={shot.alt}
            sizes="(max-width: 700px) 300vw, 100vw"
            eager
          />
        </div>
        {shot.caption && <figcaption>{shot.caption}</figcaption>}
      </figure>
    </dialog>
  )
}
