export interface ContactData {
  name: string
  email: string
  message: string
}

export type ContactErrors = Partial<Record<keyof ContactData, string>>

export function validateContact({ name, email, message }: ContactData): ContactErrors {
  const errors: ContactErrors = {}
  if (!name.trim()) errors.name = 'Informe seu nome.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Informe um e-mail válido.'
  if (!message.trim()) errors.message = 'Escreva sua mensagem.'
  return errors
}

export function buildMailto(to: string, { name, email, message }: ContactData): string {
  const subject = encodeURIComponent(`Contato pelo portfólio: ${name.trim()}`)
  const body = encodeURIComponent(`${message.trim()}\n\n${name.trim()} (${email.trim()})`)
  return `mailto:${to}?subject=${subject}&body=${body}`
}
