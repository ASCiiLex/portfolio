import { useEffect, useRef, useState } from 'react'
import type { Video as VideoData } from '../content/types'
import { useLang } from '../i18n'
import { CONTAINER_SIZES, Picture } from './Shot'

// Fachada: portada propia y botón de play. El reproductor de youtube-nocookie.com solo se carga
// al pulsar, así que antes no hay peticiones a Google ni cookies. Es el elemento principal del
// caso: su portada se carga con prioridad.
export function Video({ video }: { video: VideoData }) {
  const { t } = useLang()
  const [playing, setPlaying] = useState(false)
  const frame = useRef<HTMLIFrameElement>(null)

  // El botón desaparece al pulsarlo: el foco pasa al reproductor.
  useEffect(() => {
    if (playing) frame.current?.focus()
  }, [playing])

  return (
    <div className="video">
      {playing ? (
        <iframe
          ref={frame}
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
          title={video.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button
          type="button"
          className="video__play"
          aria-label={`${t.caseStudy.play}: ${video.title}`}
          onClick={() => setPlaying(true)}
        >
          <Picture image={video.poster} alt="" sizes={CONTAINER_SIZES} eager />
          <span className="video__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="28" height="28" focusable="false">
              <path d="M8 5v14l11-7z" fill="currentColor" />
            </svg>
          </span>
        </button>
      )}
    </div>
  )
}
