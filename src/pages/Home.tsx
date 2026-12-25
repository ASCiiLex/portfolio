import { useLang } from '../i18n'
import { About } from '../sections/About'
import { Contact } from '../sections/Contact'
import { Hero } from '../sections/Hero'
import { Need } from '../sections/Need'
import { Projects } from '../sections/Projects'
import { Timeline } from '../sections/Timeline'
import { personJsonLd, toJsonLd } from '../seo'

export function Home() {
  const { t } = useLang()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(personJsonLd(t.seo.jobTitle)) }}
      />
      <Hero />
      <About />
      <Projects />
      <Timeline />
      <Need />
      <Contact />
    </>
  )
}
