import { Link } from 'react-router'
import { useLang } from '../i18n'
import { useSeo } from '../seo'

export function NotFound() {
  const { t } = useLang()
  const nf = t.notFound
  useSeo(t.seo.notFound)

  return (
    <section className="container page">
      <p className="eyebrow">{nf.kicker}</p>
      <h1 className="page__title">{nf.title}</h1>
      <p className="prose">{nf.text}</p>
      <Link to="/" className="btn btn--primary">
        {nf.cta}
      </Link>
    </section>
  )
}
