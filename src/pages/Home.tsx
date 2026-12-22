import { useLang } from '../i18n'
import { About } from '../sections/About'
import { Contact } from '../sections/Contact'
import { Hero } from '../sections/Hero'
import { Need } from '../sections/Need'
import { Projects } from '../sections/Projects'
import { Timeline } from '../sections/Timeline'
import { personJsonLd, toJsonLd, useSeo } from '../seo'

export function Home() {
  const { t } = useLang()
  useSeo(t.seo.home)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(personJsonLd(t.seo.jobTitle)) }}
      />
      <Hero />
      <Projects />
      <About />
      <Timeline />
      <Need />
      <Contact />
    </>
  )
}
