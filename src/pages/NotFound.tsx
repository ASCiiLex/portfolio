import { Link } from 'react-router'
import { contents, LANGS, localize } from '../routes'

// Bilingüe a la vez: Cloudflare sirve el mismo 404.html en cualquier URL que no exista, sea del idioma que sea.
export function NotFound() {
  return (
    <section className="container page">
      <p className="eyebrow">{contents.es.notFound.kicker}</p>
      <h1 className="page__title">
        {LANGS.map((l) => (
          <span key={l} lang={l} className="page__line">
            {contents[l].notFound.title}
          </span>
        ))}
      </h1>
      {LANGS.map((l) => (
        <p key={l} lang={l} className="prose">
          {contents[l].notFound.text}
        </p>
      ))}
      <div className="page__actions">
        {LANGS.map((l, i) => (
          <Link
            key={l}
            to={localize('/', l)}
            lang={l}
            className={`btn ${i === 0 ? 'btn--primary' : 'btn--secondary'}`}
          >
            {contents[l].notFound.cta}
          </Link>
        ))}
      </div>
    </section>
  )
}
