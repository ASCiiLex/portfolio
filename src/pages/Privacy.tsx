import { Link } from 'react-router'
import { useLang } from '../i18n'
import { filled } from '../pending'

export function Privacy() {
  const { t, to } = useLang()

  return (
    <section className="container page">
      <h1 className="page__title">{t.privacy.title}</h1>
      {t.privacy.body
        .map(filled)
        .filter(Boolean)
        .map((text) => (
          <p key={text} className="prose">
            {text}
          </p>
        ))}
      <Link to={to('/')} className="btn btn--secondary">
        {t.privacy.back}
      </Link>
    </section>
  )
}
