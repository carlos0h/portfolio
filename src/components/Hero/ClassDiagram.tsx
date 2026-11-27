import { useState } from 'react'

// Classes reais do pacote br.com.ifba.usuario do MatchRH.
const classes = [
  {
    id: 'usuario',
    name: 'Usuario',
    fields: ['nome: String', 'email: String', 'autenticar()'],
    x: 105,
    y: 8,
    note: 'Classe base. Implementa a interface Autenticavel.',
  },
  {
    id: 'candidato',
    name: 'Candidato',
    fields: ['curriculo: Curriculo'],
    x: 8,
    y: 178,
    note: 'Herda de Usuario e guarda um currículo.',
  },
  {
    id: 'recrutador',
    name: 'Recrutador',
    fields: ['empresa: String'],
    x: 202,
    y: 178,
    note: 'Herda de Usuario e pertence a uma empresa.',
  },
  {
    id: 'curriculo',
    name: 'Curriculo',
    fields: ['resumo: String', 'status: Status'],
    x: 8,
    y: 316,
    note: 'Reúne o resumo, o status e as experiências.',
  },
  {
    id: 'experiencia',
    name: 'Experiencia',
    fields: ['cargo: String', 'empresa: String'],
    x: 202,
    y: 316,
    note: 'Cada experiência tem um cargo e uma empresa.',
  },
]

const W = 170
const defaultNote = 'Parte do modelo de classes do MatchRH, meu projeto em Java.'

export function ClassDiagram() {
  const [selected, setSelected] = useState<string | null>(null)
  const note = classes.find((c) => c.id === selected)?.note ?? defaultNote

  return (
    <figure className="m-0">
      <svg viewBox="0 0 380 412" className="h-auto w-full font-mono" role="group" aria-label="Diagrama de classes do MatchRH">
        <g fill="none" stroke="var(--line-strong)" strokeWidth="1.25">
          {/* herança */}
          <path className="uml-edge" pathLength={1} d="M93 178V150H190V124" />
          <path className="uml-edge" pathLength={1} d="M287 178V150H190V124" />
          {/* composição e associação */}
          <path className="uml-edge" pathLength={1} d="M93 241V316" />
          <path className="uml-edge" pathLength={1} d="M178 356H202" />
        </g>
        <path d="M190 109l8 15h-16z" fill="var(--bg)" stroke="var(--line-strong)" strokeWidth="1.25" />
        <path d="M93 241l5 8-5 8-5-8z" fill="var(--line-strong)" />
        <path d="M178 356l8-5 8 5-8 5z" fill="var(--line-strong)" />

        {classes.map((c) => {
          const height = 34 + c.fields.length * 19 + 10
          const isOn = selected === c.id
          return (
            <g
              key={c.id}
              tabIndex={0}
              role="button"
              aria-label={`${c.name}. ${c.note}`}
              className="cursor-pointer outline-offset-4"
              onMouseEnter={() => setSelected(c.id)}
              onMouseLeave={() => setSelected(null)}
              onFocus={() => setSelected(c.id)}
              onBlur={() => setSelected(null)}
              onClick={() => setSelected(c.id)}
            >
              <rect
                x={c.x}
                y={c.y}
                width={W}
                height={height}
                rx="8"
                fill="var(--surface)"
                stroke={isOn ? 'var(--accent)' : 'var(--line)'}
                strokeWidth="1.25"
                style={{ transition: 'stroke .18s' }}
              />
              <path d={`M${c.x} ${c.y + 30}h${W}`} stroke="var(--line)" />
              <text x={c.x + W / 2} y={c.y + 20} textAnchor="middle" fontSize="13" fontWeight="600" fill={isOn ? 'var(--accent)' : 'var(--ink)'}>
                {c.name}
              </text>
              {c.fields.map((field, i) => (
                <text key={field} x={c.x + 12} y={c.y + 50 + i * 19} fontSize="11" fill="var(--muted)">
                  {field}
                </text>
              ))}
            </g>
          )
        })}
      </svg>
      <figcaption className="mt-4 min-h-12 text-center text-sm text-muted" aria-live="polite">
        {note}
      </figcaption>
    </figure>
  )
}
