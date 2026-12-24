import { Link, useParams } from 'react-router'
import { ArrowLeft } from '../components/icons'
import { Shot } from '../components/Shot'
import { Video } from '../components/Video'
import type { CaseStudy as Case } from '../content/types'
import { useLang } from '../i18n'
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
  // El vídeo, si lo hay, es la sección 01 y desplaza la numeración del resto.
  const k = c.video ? 1 : 0

  return (
    <>
      <section className="container case__intro">
        <p className="eyebrow">
          {cs.kicker} · {String(n).padStart(2, '0')}
        </p>
        <h1 className="case__title">{c.name}</h1>
        <p className="case__tagline">{c.tagline}</p>

        <dl className="case__meta">
          <div>
            <dt>{cs.meta.role}</dt>
            <dd>{c.role}</dd>
          </div>
          <div>
            <dt>{cs.meta.context}</dt>
            <dd>{c.context}</dd>
          </div>
          <div>
            <dt>{cs.meta.stack}</dt>
            <dd>{c.stack.join(' · ')}</dd>
          </div>
          <div>
            <dt>{cs.meta.links}</dt>
            <dd className="case__links">
              {c.links.map((l) => (
                <a key={l.href} href={l.href}>
                  {l.label} ↗
                </a>
              ))}
            </dd>
          </div>
        </dl>
      </section>

      <figure className="container case__cover">
        <Shot shot={c.cover} tint={c.tint} ratio="16 / 8" eager />
        {c.cover.caption && <figcaption>{c.cover.caption}</figcaption>}
      </figure>

      {c.video && (
        <section className="section section--case">
          <div className="container">
            <Heading n={1}>{cs.sections.video}</Heading>
            <Video video={c.video} />
            <p className="video__note">{cs.videoNote}</p>
          </div>
        </section>
      )}

      <section className="section section--alt section--case">
        <div className="container case__two">
          <div>
            <Heading n={1 + k}>{cs.sections.problem}</Heading>
            <p className="prose">{c.problem}</p>
          </div>
          <div>
            <Heading n={2 + k}>{cs.sections.constraints}</Heading>
            <p className="prose">{c.constraints}</p>
          </div>
        </div>
      </section>

      <section className="section section--case">
        <div className="container">
          <Heading n={3 + k}>{cs.sections.decisions}</Heading>
          <div className="decisions">
            {c.decisions.map((d) => (
              <article key={d.choice} className="decision">
                <div>
                  <p className="mono-label mono-label--accent">{cs.decision.choice}</p>
                  <p className="decision__choice">{d.choice}</p>
                </div>
                <div>
                  <p className="mono-label">{cs.decision.why}</p>
                  <p>{d.why}</p>
                </div>
                <div>
                  <p className="mono-label">{cs.decision.cost}</p>
                  <p>{d.cost}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt section--case">
        <div className="container">
          <Heading n={4 + k}>{cs.sections.shots}</Heading>
          <div className="shots">
            {c.shots.map((s) => (
              <figure key={s.alt} className={s.image ? 'shots__full' : undefined}>
                <Shot shot={s} tint="neutral" ratio="4 / 3" />
                {s.caption && <figcaption>{s.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--case">
        <div className="container case__result">
          <div>
            <Heading n={5 + k}>{cs.sections.result}</Heading>
            <p className="prose">{c.result}</p>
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
      </section>

      <section className="section section--alt section--case">
        <div className="container">
          <Heading n={6 + k}>{cs.sections.next}</Heading>
          <p className="prose case__next">{c.next}</p>
        </div>
      </section>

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
