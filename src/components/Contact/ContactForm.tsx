import { type FormEvent, useState } from 'react'
import { profile } from '../../data/profile'
import { buildMailto, type ContactData, type ContactErrors, validateContact } from '../../lib/contact'

const endpoint: string | undefined = import.meta.env.VITE_FORM_ENDPOINT || undefined
const empty: ContactData = { name: '', email: '', message: '' }
const fields = [
  { key: 'name', label: 'Nome', type: 'text', autoComplete: 'name' },
  { key: 'email', label: 'Seu e-mail', type: 'email', autoComplete: 'email' },
  { key: 'message', label: 'Mensagem', type: 'textarea', autoComplete: 'off' },
] as const

export function ContactForm() {
  const [data, setData] = useState(empty)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const found = validateContact(data)
    setErrors(found)
    setStatus('')
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    if (!endpoint) {
      window.location.href = buildMailto(profile.email, data)
      setStatus(`Mensagem preparada no seu programa de e-mail. Se nada abriu, escreva para ${profile.email}.`)
      return
    }

    setSending(true)
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error(String(response.status))
      setData(empty)
      setStatus('Mensagem enviada. Obrigado pelo contato!')
    } catch {
      setStatus(`A mensagem não foi enviada. Tente de novo ou escreva para ${profile.email}.`)
    } finally {
      setSending(false)
    }
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5 rounded-2xl border border-line bg-surface p-6 sm:p-8">
      {fields.map(({ key, label, type, autoComplete }) => {
        const props = {
          id: `contato-${key}`,
          name: key,
          autoComplete,
          required: true,
          value: data[key],
          className: 'field',
          'aria-invalid': Boolean(errors[key]),
          'aria-describedby': errors[key] ? `erro-${key}` : undefined,
          onChange: (e: { target: { value: string } }) => setData({ ...data, [key]: e.target.value }),
        }
        return (
          <div key={key}>
            <label htmlFor={props.id} className="mb-2 block text-sm font-medium">
              {label}
            </label>
            {type === 'textarea' ? <textarea rows={5} {...props} /> : <input type={type} {...props} />}
            {errors[key] && (
              <p id={`erro-${key}`} className="mt-1.5 text-sm text-[#e5786d]">
                {errors[key]}
              </p>
            )}
          </div>
        )
      })}
      <button type="submit" className="btn btn-primary w-full disabled:opacity-60" disabled={sending}>
        {sending ? 'Enviando...' : endpoint ? 'Enviar mensagem' : 'Abrir no meu e-mail'}
      </button>
      <p role="status" className="text-sm text-muted">
        {status}
      </p>
    </form>
  )
}
