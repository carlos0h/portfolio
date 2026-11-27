import { Check, Copy, Mail } from 'lucide-react'
import { useState } from 'react'
import { profile } from '../../data/profile'
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons'
import { Section } from '../ui/Section'
import { ContactForm } from './ContactForm'

const row = 'flex items-center gap-4 py-4'

export function Contact() {
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Sem acesso à área de transferência: o endereço continua visível para copiar.
    }
  }

  return (
    <Section
      id="contato"
      title="Contato"
      lead="Tem uma oportunidade de estágio, um projeto ou quer trocar uma ideia sobre estudos? Me escreva."
    >
      <div className="grid gap-12 lg:grid-cols-2">
        <ul className="h-fit divide-y divide-line border-y border-line">
          <li className={row}>
            <Mail size={20} className="text-accent" aria-hidden="true" />
            <a href={`mailto:${profile.email}`} className="link min-w-0 break-all">
              {profile.email}
            </a>
            <button type="button" className="icon-btn ml-auto shrink-0" onClick={copyEmail} aria-label={copied ? 'E-mail copiado' : 'Copiar e-mail'}>
              {copied ? <Check size={18} className="text-accent" /> : <Copy size={18} />}
            </button>
          </li>
          <li className={row}>
            <span className="text-accent">
              <GitHubIcon />
            </span>
            <a href={profile.github} target="_blank" rel="noreferrer" className="link">
              github.com/carlos0h
            </a>
          </li>
          {profile.linkedin && (
            <li className={row}>
              <span className="text-accent">
                <LinkedInIcon />
              </span>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link">
                LinkedIn
              </a>
            </li>
          )}
        </ul>
        <ContactForm />
      </div>
    </Section>
  )
}
