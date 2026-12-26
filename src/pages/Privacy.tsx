import { Fragment } from 'react'
import { Link } from 'react-router'
import { site } from '../content/site'
import { useLang } from '../i18n'

// El email y la web de la AEPD salen como enlaces.
const LINKS: Record<string, string> = {
  [site.email]: `mailto:${site.email}`,
  'aepd.es': 'https://www.aepd.es',
}
const SPLIT = new RegExp(`(${Object.keys(LINKS).join('|').replace(/\./g, '\\.')})`)

const linked = (text: string) =>
  text.split(SPLIT).map((part, i) => {
    const href = LINKS[part]
    return href ? (
      <a key={i} href={href}>
        {part}
      </a>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  })

export function Privacy() {
  const { t, to } = useLang()
  const p = t.privacy

  return (
    <section className="container page">
      <h1 className="page__title">{p.title}</h1>
      <p className="page__updated mono">{p.updated}</p>
      {p.sections.map((s) => (
        <Fragment key={s.title}>
          <h2 className="page__heading">{s.title}</h2>
          {s.body.map((block, i) =>
            typeof block === 'string' ? (
              <p key={i} className="prose">
                {linked(block)}
              </p>
            ) : (
              <ul key={i} className="prose page__list">
                {block.map((item) => (
                  <li key={item}>{linked(item)}</li>
                ))}
              </ul>
            ),
          )}
        </Fragment>
      ))}
      <Link to={to('/')} className="btn btn--secondary">
        {p.back}
      </Link>
    </section>
  )
}
