import { es } from './content/es'
import type { NeedId } from './content/types'

export interface CaseForm {
  need: NeedId
  name: string
  email: string
  company: string
  // Índice en `timelines`, para que no dependa del idioma.
  timeline: number
  message: string
  consent: boolean
  // Honeypot: un humano no lo ve ni lo rellena.
  gotcha: string
}

export type FieldError = 'name' | 'email' | 'message' | 'consent'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validate(form: CaseForm): FieldError[] {
  const errors: FieldError[] = []
  if (!form.name.trim()) errors.push('name')
  if (!EMAIL.test(form.email.trim())) errors.push('email')
  if (!form.message.trim()) errors.push('message')
  if (!form.consent) errors.push('consent')
  return errors
}

// Empleo y clientes llegan a buzones distintos.
export function endpointFor(need: NeedId): string | undefined {
  const env = import.meta.env
  return need === 'equipo' ? env.VITE_FORM_ENDPOINT_EMPLEO : env.VITE_FORM_ENDPOINT_PROYECTOS
}

export async function sendCase(form: CaseForm): Promise<void> {
  if (form.gotcha) return
  const endpoint = endpointFor(form.need)
  if (!endpoint) throw new Error('Falta el endpoint del formulario')

  // Asunto siempre en español para filtrar en el buzón.
  const needTitle = es.need.form.needs[form.need].title
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({
      _subject: `[Portfolio] ${needTitle} · ${form.name.trim()}`,
      need: needTitle,
      name: form.name.trim(),
      email: form.email.trim(),
      company: form.company.trim(),
      timeline: es.need.form.timelines[form.timeline] ?? '',
      message: form.message.trim(),
    }),
  })
  if (!res.ok) throw new Error(`Envío rechazado: ${res.status}`)
}
