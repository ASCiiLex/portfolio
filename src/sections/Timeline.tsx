import { Eyebrow } from '../components/Eyebrow'
import { useLang } from '../i18n'

export function Timeline() {
  const { t } = useLang()
  const tl = t.timeline

  return (
    <section id="trayectoria" className="section section--alt" aria-labelledby="h-tray">
      <div className="container">
        <Eyebrow n={3}>{t.ui.sections.trayectoria}</Eyebrow>
        <h2 id="h-tray" className="section__title">
          {tl.title}
        </h2>
        <ol className="timeline">
          {tl.items.map((item) => (
            <li key={`${item.when}-${item.title}`}>
              <span className="mono timeline__when">{item.when}</span>
              <span className="timeline__kind">
                <span className={`tag tag--${item.kind}`}>{tl.kinds[item.kind]}</span>
              </span>
              <span className="timeline__body">
                <strong>{item.title}</strong>
                <span className="timeline__place">{item.place}</span>
                <span className="timeline__desc">{item.desc}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="timeline__langs">{tl.languages}</p>
      </div>
    </section>
  )
}
