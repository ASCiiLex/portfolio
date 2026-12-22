import { Eyebrow } from '../components/Eyebrow'
import { Download } from '../components/icons'
import { site } from '../content/site'
import { useLang } from '../i18n'

export function Contact() {
  const { t } = useLang()

  return (
    <section id="contacto" className="contact" aria-labelledby="h-contacto">
      <div className="container contact__main">
        <div>
          <Eyebrow n={5}>{t.ui.sections.contacto}</Eyebrow>
          <h2 id="h-contacto">{t.contact.title}</h2>
          <a href={`mailto:${site.email}`} className="contact__email">
            {site.email}
          </a>
        </div>
        <div className="actions">
          <a href={site.linkedin} className="btn btn--dark">
            LinkedIn
          </a>
          <a href={site.github} className="btn btn--dark">
            GitHub
          </a>
          <a href={site.cv} className="btn btn--light" download>
            <Download />
            {t.ui.downloadCv}
          </a>
        </div>
      </div>
      <footer className="container contact__footer">
        <span>{t.contact.copyright}</span>
        <span className="mono">{t.contact.builtWith}</span>
      </footer>
    </section>
  )
}
