import { Check, FileText } from 'lucide-react'
import type { Project } from '../../types'

// Ilustrações do funcionamento de cada projeto. São esquemas, não capturas de tela.
function MatchRH() {
  const layers = ['view', 'controller', 'service', 'repository', 'PostgreSQL']
  return (
    <ol className="w-full max-w-60 font-mono text-sm">
      {layers.map((layer, i) => (
        <li key={layer}>
          <div className={`rounded-lg border px-4 py-2 text-center ${i === layers.length - 1 ? 'border-accent text-accent' : 'border-line-strong bg-surface'}`}>
            {layer}
          </div>
          {i < layers.length - 1 && <div className="mx-auto h-3 w-px bg-line-strong" />}
        </li>
      ))}
    </ol>
  )
}

function MediStock() {
  const rows = [
    { label: 'Medicamento A', left: 18 },
    { label: 'Medicamento B', left: 9 },
    { label: 'Medicamento C', left: 3 },
  ]
  return (
    <div className="w-full max-w-72 space-y-5">
      {rows.map((row) => (
        <div key={row.label}>
          <div className="mb-2 flex justify-between text-sm">
            <span>{row.label}</span>
            <span className={row.left <= 3 ? 'text-accent' : 'text-muted'}>{row.left} dias</span>
          </div>
          <div className="grid grid-cols-[repeat(21,1fr)] gap-[3px]">
            {Array.from({ length: 21 }, (_, i) => (
              <span key={i} className={`h-4 rounded-sm ${i < row.left ? (row.left <= 3 ? 'bg-accent' : 'bg-line-strong') : 'border border-line'}`} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function Todo() {
  const tasks = [
    { text: 'Revisar listas ligadas', done: true },
    { text: 'Modelar o banco', done: false },
    { text: 'Estudar JavaScript', done: false },
  ]
  return (
    <div className="w-full max-w-72">
      <p className="mb-3 text-sm text-muted">2 tarefas pendentes</p>
      <ul className="space-y-2">
        {tasks.map((task) => (
          <li key={task.text} className="flex items-center gap-3 rounded-lg border border-line bg-surface px-3 py-2.5 text-sm">
            <span className={`grid size-5 place-items-center rounded-full border ${task.done ? 'border-accent bg-accent text-accent-ink' : 'border-line-strong'}`}>
              {task.done && <Check size={12} strokeWidth={3} />}
            </span>
            <span className={task.done ? 'text-muted line-through' : ''}>{task.text}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Sesmt() {
  return (
    <div className="w-full max-w-72 space-y-3 text-sm">
      <p className="ml-auto w-fit rounded-xl rounded-br-sm bg-accent px-4 py-2 text-accent-ink">Pergunta sobre uma NR</p>
      <div className="rounded-xl rounded-bl-sm border border-line bg-surface p-4">
        <p>Resposta baseada nos documentos</p>
        <p className="mt-3 flex items-center gap-2 border-t border-line pt-3 text-muted">
          <FileText size={15} />
          Fonte: documento e trecho
        </p>
      </div>
    </div>
  )
}

const visuals = { matchrh: MatchRH, medistock: MediStock, todo: Todo, sesmt: Sesmt }

export function ProjectVisual({ id }: { id: Project['id'] }) {
  const Visual = visuals[id]
  return (
    <div aria-hidden="true" className="grid min-h-72 place-items-center border-b border-line bg-bg p-8 lg:border-b-0 lg:border-r">
      <Visual />
    </div>
  )
}
