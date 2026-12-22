import type { Shot as ShotData, Tint } from '../content/types'

interface Props {
  shot: ShotData
  tint: Tint
  ratio: string
  eager?: boolean
}

// Captura real si hay `src`; si no, un marcador con el texto alternativo.
export function Shot({ shot, tint, ratio, eager = false }: Props) {
  if (shot.src) {
    return (
      <img
        className="shot"
        src={shot.src}
        alt={shot.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        style={{ aspectRatio: ratio }}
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
