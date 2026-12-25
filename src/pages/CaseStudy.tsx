import { Link, useParams } from 'react-router'
import { ArrowLeft } from '../components/icons'
import { Gallery } from '../components/Gallery'
import { Shot } from '../components/Shot'
import { Video } from '../components/Video'
import type { CaseStudy as Case } from '../content/types'
import { useLang } from '../i18n'
import { filled } from '../pending'
import { publishedCases } from '../routes'
import { NotFound } from './NotFound'

function Heading({ n, children }: { n: number; children: string }) {
  return (
    <h2 className="case__h2">
      <span className="mono">{String(n).padStart(2, '0')}</span>
      {children}
    </h2>
  )
}

export function CaseStudy() {
  const { slug } = useParams()
  const { t } = useLang()
  const cases = publishedCases(t)
  const index = cases.findIndex((c) => c.slug === slug)
  const current = cases[index]
  if (!current) return <NotFound />
  // El último caso enlaza con el primero.
  const next = cases[(index + 1) % cases.length] as Case
  return <CaseView c={current} n={index + 1} next={next} />
}

function CaseView({ c, n, next }: { c: Case; n: number; next: Case }) {
  const { t, to } = useLang()
  const cs = t.caseStudy

  // Lo pendiente no se pinta: sin contenido, el apartado no aparece y los demás se renumeran.
  const role = filled(c.role)
  const context = filled(c.context)
  const problem = filled(c.problem)
  const constraints = filled(c.constraints)
  const result = filled(c.result)
  const nextSteps = filled(c.next)
  // Solo capturas reales; sin ninguna, no hay galería.
  const shots = c.shots
    .filter((s) => s.image)
    .map((s) => ({ ...s, caption: filled(s.caption) || undefined }))

  let h = 0
  const heading = (title: string) => <Heading n={++h}>{title}</Heading>
  const sections = [
    (problem || constraints) && (
      <div className="container case__two">
        {problem && (
          <div>
            {heading(cs.sections.problem)}
            <p className="prose">{problem}</p>
          </div>
        )}
        {constraints && (
          <div>
            {heading(cs.sections.constraints)}
            <p className="prose">{constraints}</p>
          </div>
        )}
      </div>
    ),
    c.decisions.length > 0 && (
      <div className="container">
        {heading(cs.sections.decisions)}
        <div className="decisions">
          {c.decisions.map((d) => {
            const why = filled(d.why)
            const cost = filled(d.cost)
            return (
              <article key={d.choice} className="decision">
                <div>
                  <p className="mono-label mono-label--accent">{cs.decision.choice}</p>
                  <p className="decision__choice">{d.choice}</p>
                </div>
                {why && (
                  <div>
                    <p className="mono-label">{cs.decision.why}</p>
                    <p>{why}</p>
                  </div>
                )}
                {cost && (
                  <div>
                    <p className="mono-label">{cs.decision.cost}</p>
                    <p>{cost}</p>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    ),
    shots.length > 0 && (
      <div className="container">
        {heading(cs.sections.shots)}
        <Gallery shots={shots} />
      </div>
    ),
    (result || c.metrics.length > 0) && (
      <div className="container case__result">
        <div>
          {heading(cs.sections.result)}
          {result && <p className="prose">{result}</p>}
        </div>
        {c.metrics.length > 0 && (
          <ul className="metrics">
            {c.metrics.map((m) => (
              <li key={m.label}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    ),
    nextSteps && (
      <div className="container">
        {heading(cs.sections.next)}
        <p className="prose case__next">{nextSteps}</p>
      </div>
    ),
  ].filter(Boolean)

  return (
    <>
      <section className="container case__intro">
        <p className="eyebrow">
          {cs.kicker} · {String(n).padStart(2, '0')}
        </p>
        <h1 className="case__title">{c.name}</h1>
        {filled(c.tagline) && <p className="case__tagline">{filled(c.tagline)}</p>}

        <dl className="case__meta">
          {role && (
            <div>
              <dt>{cs.meta.role}</dt>
              <dd>{role}</dd>
            </div>
          )}
          {context && (
            <div>
              <dt>{cs.meta.context}</dt>
              <dd>{context}</dd>
            </div>
          )}
          <div>
            <dt>{cs.meta.stack}</dt>
            <dd>{c.stack.join(' · ')}</dd>
          </div>
          {c.links.length > 0 && (
            <div>
              <dt>{cs.meta.links}</dt>
              <dd className="case__links">
                {c.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    className={l.primary ? 'btn btn--primary' : undefined}
                  >
                    {l.label} ↗
                  </a>
                ))}
                {c.links
                  .filter((l) => l.note)
                  .map((l) => (
                    <p key={l.href} className="case__links-note">
                      {l.note}
                    </p>
                  ))}
              </dd>
            </div>
          )}
        </dl>
      </section>

      {/* El vídeo, si lo hay, es el elemento principal del caso; si no, la captura de portada. */}
      <div className="container case__cover">
        {c.video ? (
          <>
            <Video video={c.video} />
            <p className="video__note">{cs.videoNote}</p>
          </>
        ) : (
          <Shot shot={c.cover} tint={c.tint} ratio="16 / 8" eager />
        )}
      </div>

      {/* El fondo alterna según las secciones que quedan, empezando por el alternativo. */}
      {sections.map((body, i) => (
        <section key={i} className={`section section--case${i % 2 === 0 ? ' section--alt' : ''}`}>
          {body}
        </section>
      ))}

      <nav aria-label={cs.navLabel} className="case-nav">
        <div className="container case-nav__bar">
          <Link to={to('/#proyectos')} className="case-nav__back">
            <ArrowLeft />
            {cs.back}
          </Link>
          <Link to={to(`/proyectos/${next.slug}`)} className="case-nav__next">
            <span className="mono">{cs.nextCase}</span>
            <span>{next.name} →</span>
          </Link>
        </div>
      </nav>
    </>
  )
}
