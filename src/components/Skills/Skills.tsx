import { Binary, Code, Compass, Database, Layers, Terminal } from 'lucide-react'
import { skillGroups } from '../../data/skills'
import { Section } from '../ui/Section'

const icons = [Code, Layers, Database, Terminal, Binary, Compass]
const used = 'border-solid border-line-strong bg-surface text-ink'
const learning = 'border-dashed border-line-strong text-muted'

export function Skills() {
  return (
    <Section
      id="tecnologias"
      title="Tecnologias e conhecimentos"
      lead="Sem notas ou porcentagens. A única distinção é entre o que já usei na prática e o que ainda estou estudando."
    >
      <ul className="mb-8 flex flex-wrap gap-4 text-sm text-muted" aria-label="Legenda">
        <li className={`rounded-md border px-3 py-1 ${used}`}>Já usei em projeto ou disciplina</li>
        <li className={`rounded-md border px-3 py-1 ${learning}`}>Estou estudando</li>
      </ul>
      <div className="divide-y divide-line border-y border-line">
        {skillGroups.map((group, i) => {
          const Icon = icons[i % icons.length]
          return (
            <div key={group.title} className="grid gap-4 py-7 md:grid-cols-[16rem_1fr]">
              <h3 className="flex items-center gap-3 font-medium">
                <Icon size={18} className="text-accent" aria-hidden="true" />
                {group.title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className={`rounded-lg border px-3 py-1.5 text-sm transition-colors hover:border-accent ${skill.learning ? learning : used}`}
                  >
                    {skill.name}
                    {skill.learning && <span className="sr-only"> (estudando)</span>}
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
