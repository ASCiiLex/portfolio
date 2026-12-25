import { Link } from 'react-router'
import { Eyebrow } from '../components/Eyebrow'
import { ArrowRight, ArrowUpRight } from '../components/icons'
import { Shot } from '../components/Shot'
import { site } from '../content/site'
import { useLang } from '../i18n'
import { publishedCases } from '../routes'

export function Projects() {
  const { t, to } = useLang()
  const p = t.projects

  return (
    <section id="proyectos" className="section" aria-labelledby="h-proyectos">
      <div className="container">
        <div className="section__head section__head--split">
          <div>
            <Eyebrow n={2}>{t.ui.sections.proyectos}</Eyebrow>
            <h2 id="h-proyectos">{p.title}</h2>
          </div>
          <p className="section__aside">{p.aside}</p>
        </div>

        <div className="cards">
          {publishedCases(t).map((c) => (
            <article key={c.slug} className="card">
              {/* Atajo con el ratón: el enlace accesible es «Ver caso de estudio». */}
              <Link to={to(`/proyectos/${c.slug}`)} tabIndex={-1} aria-hidden="true">
                {c.card ? (
                  // Decorativa: el nombre del caso ya está en el h3.
                  <picture>
                    <source srcSet={`${c.card}.webp`} type="image/webp" />
                    <img
                      className="card__cover"
                      src={`${c.card}.jpg`}
                      alt=""
                      width={800}
                      height={500}
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                ) : (
                  <Shot shot={c.cover} tint={c.tint} ratio="16 / 10" />
                )}
              </Link>
              <div className="card__body">
                <p className="mono card__meta">
                  <span>{c.tag}</span>
                  <span>{c.year}</span>
                </p>
                <h3>{c.name}</h3>
                <p className="card__summary">{c.summary}</p>
                <ul className="chips">
                  {c.chips.map((chip) => (
                    <li key={chip}>{chip}</li>
                  ))}
                </ul>
                <Link to={to(`/proyectos/${c.slug}`)} className="card__link">
                  {p.viewCase}
                  <span className="sr-only">: {c.name}</span>
                  <ArrowRight />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="cards-extra">
          <div className="soon">
            <p className="mono">{p.soonLabel}</p>
            <p className="soon__title">
              {p.soonName} <span>— {p.soonText}</span>
            </p>
          </div>
          <a href={site.github} className="more">
            <span>
              <span className="mono">github.com/ASCiiLex</span>
              <strong>{p.moreTitle}</strong>
            </span>
            <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  )
}
