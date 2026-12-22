import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { Eyebrow } from '../components/Eyebrow'
import { site } from '../content/site'
import type { NeedId } from '../content/types'
import { sendCase, validate, type CaseForm, type FieldError } from '../form'
import { useLang } from '../i18n'

const NEEDS: NeedId[] = ['equipo', 'proyecto', 'proceso']

const EMPTY: CaseForm = {
  need: 'equipo',
  name: '',
  email: '',
  company: '',
  timeline: 0,
  message: '',
  consent: false,
  gotcha: '',
}

type Status = 'idle' | 'sending' | 'sent' | 'error'

export function Need() {
  const { t, to } = useLang()
  const n = t.need
  const f = n.form
  const [form, setForm] = useState<CaseForm>(EMPTY)
  const [submitted, setSubmitted] = useState(false)
  const [status, setStatus] = useState<Status>('idle')

  // Los errores se muestran tras el primer intento y se recalculan al escribir.
  const errors = submitted ? validate(form) : []
  const has = (field: FieldError) => errors.includes(field)

  const set = <K extends keyof CaseForm>(key: K, value: CaseForm[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }))

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    const found = validate(form)
    if (found.length > 0) {
      document.getElementById(`f-${found[0]}`)?.focus()
      return
    }
    setStatus('sending')
    try {
      await sendCase(form)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const reset = () => {
    setForm(EMPTY)
    setSubmitted(false)
    setStatus('idle')
  }

  const errorText = (field: FieldError) =>
    has(field) && (
      <span id={`e-${field}`} className="field__error">
        {f.errors[field]}
      </span>
    )

  const aria = (field: FieldError) => ({
    'aria-invalid': has(field),
    'aria-describedby': has(field) ? `e-${field}` : undefined,
  })

  return (
    <section id="que-necesitas" className="section" aria-labelledby="h-qn">
      <div className="container need">
        <div className="need__intro">
          <Eyebrow n={4}>{t.ui.sections['que-necesitas']}</Eyebrow>
          <h2 id="h-qn">{n.title}</h2>
          <p className="prose">{n.intro}</p>
          <ol className="steps">
            {n.steps.map((s, i) => (
              <li key={s.title}>
                <span className="steps__n mono">{i + 1}</span>
                <span>
                  <strong>{s.title}</strong>
                  <span>{s.desc}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="form-card">
          {status === 'sent' ? (
            <div className="form-done" role="status" tabIndex={-1} ref={(el) => el?.focus()}>
              <p className="form-done__title">{f.successTitle}</p>
              <p>{f.successText}</p>
              <button type="button" className="btn btn--secondary" onClick={reset}>
                {f.again}
              </button>
            </div>
          ) : (
            <form aria-label={f.label} className="form" noValidate onSubmit={onSubmit}>
              <fieldset className="needs">
                <legend>{f.needLegend}</legend>
                <div className="needs__grid">
                  {NEEDS.map((id) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={form.need === id}
                      onClick={() => set('need', id)}
                    >
                      <strong>{f.needs[id].title}</strong>
                      <span>{f.needs[id].desc}</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="form__grid">
                <label className="field">
                  <span>
                    {f.name} <span aria-hidden="true">*</span>
                  </span>
                  <input
                    id="f-name"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={(e) => set('name', e.target.value)}
                    {...aria('name')}
                  />
                  {errorText('name')}
                </label>
                <label className="field">
                  <span>
                    {f.email} <span aria-hidden="true">*</span>
                  </span>
                  <input
                    id="f-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={(e) => set('email', e.target.value)}
                    {...aria('email')}
                  />
                  {errorText('email')}
                </label>
                <label className="field">
                  <span>
                    {f.company} <span className="field__optional">{f.optional}</span>
                  </span>
                  <input
                    type="text"
                    autoComplete="organization"
                    value={form.company}
                    onChange={(e) => set('company', e.target.value)}
                  />
                </label>
                <label className="field">
                  <span>{f.timeline}</span>
                  <select
                    value={form.timeline}
                    onChange={(e) => set('timeline', Number(e.target.value))}
                  >
                    {f.timelines.map((label, i) => (
                      <option key={label} value={i}>
                        {label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="field">
                <span>
                  {f.message} <span aria-hidden="true">*</span>
                </span>
                <textarea
                  id="f-message"
                  rows={5}
                  required
                  placeholder={f.messagePlaceholder}
                  value={form.message}
                  onChange={(e) => set('message', e.target.value)}
                  {...aria('message')}
                />
                {errorText('message')}
              </label>

              <div className="hp" aria-hidden="true">
                <label>
                  Website
                  <input
                    name="_gotcha"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.gotcha}
                    onChange={(e) => set('gotcha', e.target.value)}
                  />
                </label>
              </div>

              <div className="consent">
                <input
                  id="f-consent"
                  type="checkbox"
                  required
                  checked={form.consent}
                  onChange={(e) => set('consent', e.target.checked)}
                  {...aria('consent')}
                />
                <label htmlFor="f-consent">
                  {f.consentBefore}
                  <Link to={to('/privacidad')}>{f.consentLink}</Link>
                  {f.consentAfter}
                </label>
                {errorText('consent')}
              </div>

              {status === 'error' && (
                <p className="form__failure" role="alert">
                  <strong>{f.failureTitle}</strong> {f.failureText}{' '}
                  <a href={`mailto:${site.email}`}>{site.email}</a>.
                </p>
              )}

              <button
                type="submit"
                className="btn btn--primary form__submit"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? f.sending : f.submit}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
