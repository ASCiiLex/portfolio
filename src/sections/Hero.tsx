import { ArrowDown, GitHub } from '../components/icons'
import { site } from '../content/site'
import type { CodeValue } from '../content/types'
import { useLang } from '../i18n'

function CodeValueView({ value }: { value: CodeValue }) {
  if (typeof value === 'number') return <span className="code-num">{value}</span>
  if (typeof value === 'string') return <span className="code-str">"{value}"</span>
  return (
    <>
      [
      {value.map((v, i) => (
        <span key={v}>
          {i > 0 && ', '}
          <span className="code-str">"{v}"</span>
        </span>
      ))}
      ]
    </>
  )
}

export function Hero() {
  const { t } = useLang()
  const h = t.hero

  return (
    <section id="inicio" className="container hero">
      <div className="hero__text">
        <p className="mono hero__kicker">{h.kicker}</p>
        <h1 className="hero__title">
          {h.titleBefore}
          <span className="accent">{h.titleAccent}</span>
          {h.titleAfter}
        </h1>
        <p className="hero__lead">{h.lead}</p>
        <div className="actions">
          <a href="#proyectos" className="btn btn--primary">
            {h.ctaProjects}
            <ArrowDown />
          </a>
          <a href={site.cv} className="btn btn--secondary" download>
            {t.ui.downloadCv}
          </a>
          <a href={site.github} className="btn btn--ghost">
            <GitHub />
            GitHub
          </a>
        </div>
      </div>

      <div className="code-card" role="img" aria-label={h.codeLabel}>
        <div className="code-card__dots">
          <span />
          <span />
          <span />
        </div>
        <div>
          <span className="code-name">{h.codeName}</span> = {'{'}
        </div>
        {h.code.map((row, i) => (
          <div key={row.key} className="code-row">
            <span className="code-key">{row.key}:</span> <CodeValueView value={row.value} />
            {i < h.code.length - 1 && ','}
          </div>
        ))}
        <div>{'}'}</div>
      </div>
    </section>
  )
}
