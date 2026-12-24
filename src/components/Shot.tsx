import type { Shot as ShotData, ShotImage, Tint } from '../content/types'

export const srcSet = (img: ShotImage, ext: string) =>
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

// Captura real si hay `image`; si no, un marcador con el texto alternativo.
export function Shot({ shot, tint, ratio, eager = false }: Props) {
  if (shot.image) {
    return (
      <Picture
        image={shot.image}
        alt={shot.alt}
        sizes={CONTAINER_SIZES}
        eager={eager}
        className="shot shot--image"
      />
    )
  }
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
