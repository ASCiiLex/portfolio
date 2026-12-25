import { Eyebrow } from '../components/Eyebrow'
import { site } from '../content/site'
import { useLang } from '../i18n'

export function About() {
  const { t } = useLang()
  const a = t.about

  return (
    <section id="sobre-mi" className="section section--alt" aria-labelledby="h-sobre">
      <div className="container about">
        <div className="about__text">
          <div className="about__head">
            <img
              className="about__photo"
              src={site.photo}
              alt={a.photoAlt}
              width="132"
              height="164"
              loading="lazy"
              decoding="async"
            />
            <div>
              <Eyebrow n={1}>{t.ui.sections['sobre-mi']}</Eyebrow>
              <h2 id="h-sobre">{a.title}</h2>
            </div>
          </div>
          {a.paragraphs.map((text) => (
            <p key={text} className="prose">
              {text}
            </p>
          ))}
          <p className="prose about__cta">
            {a.cta.before}
            <a href="#proyectos">{a.cta.projects}</a>
            {a.cta.middle}
            <a href="#que-necesitas">{a.cta.need}</a>
            {a.cta.after}
          </p>
        </div>

        <div className="about__side">
          <div>
            <h3 className="mono-title">{a.beforeTitle}</h3>
            <ul className="before">
              {a.before.map((b) => (
                <li key={b.title}>
                  <strong>{b.title}</strong>
                  <span>{b.desc}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mono-title">{a.stackTitle}</h3>
            <dl className="stack">
              {a.stack.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
