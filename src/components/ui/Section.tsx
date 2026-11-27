import type { ReactNode } from 'react'

interface Props {
  id: string
  title: string
  lead?: string
  children: ReactNode
}

export function Section({ id, title, lead, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="border-t border-line py-20 sm:py-28">
      <div className="container-page">
        <header className="mb-12 max-w-2xl">
          <h2 id={`${id}-titulo`} className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h2>
          {lead && <p className="mt-4 text-muted">{lead}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}
