import { ExternalLink } from 'lucide-react'
import { useReveal } from '../../hooks/useReveal'
import type { Project, ProjectStatus } from '../../types'
import { GitHubIcon } from '../ui/BrandIcons'
import { ProjectVisual } from './ProjectVisual'

const statusDot: Record<ProjectStatus, string> = {
  'Em desenvolvimento': 'bg-amber-400',
  Funcional: 'bg-emerald-400',
  'Ideia em estudo': 'border border-muted',
}

export function ProjectCard({ project }: { project: Project }) {
  const ref = useReveal<HTMLElement>()

  return (
    <article
      ref={ref}
      className="reveal grid overflow-hidden rounded-2xl border border-line bg-surface hover:border-line-strong lg:grid-cols-[22rem_1fr]"
    >
      <ProjectVisual id={project.id} />
      <div className="p-6 sm:p-9">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-2xl font-semibold tracking-tight">{project.name}</h3>
          <p className="flex items-center gap-2 text-sm text-muted">
            <span className={`size-2 rounded-full ${statusDot[project.status]}`} aria-hidden="true" />
            {project.status}
          </p>
        </div>
        <p className="mt-3">{project.summary}</p>
        <p className="mt-3 text-muted">
          <strong className="font-medium text-ink">Problema:</strong> {project.problem}
        </p>

        <h4 className="mt-6 text-sm font-medium">{project.featuresLabel}</h4>
        <ul className="mt-2 grid gap-x-8 gap-y-1 text-sm text-muted md:grid-cols-2">
          {project.features.map((feature) => (
            <li key={feature} className="relative pl-4 before:absolute before:left-0 before:top-[0.65em] before:size-1.5 before:rounded-full before:bg-accent">
              {feature}
            </li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tecnologias">
          {project.stack.map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))}
        </ul>

        {project.note && <p className="mt-5 border-l-2 border-line-strong pl-3 text-sm text-muted">{project.note}</p>}

        {(project.repoUrl || project.demoUrl) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn btn-ghost" aria-label={`Ver código de ${project.name} no GitHub`}>
                <GitHubIcon size={17} />
                Ver código
              </a>
            )}
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">
                <ExternalLink size={17} aria-hidden="true" />
                Ver demonstração
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
