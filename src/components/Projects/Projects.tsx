import { academicProjects, projects } from '../../data/projects'
import { Section } from '../ui/Section'
import { ProjectCard } from './ProjectCard'

export function Projects() {
  return (
    <Section
      id="projetos"
      title="Projetos"
      lead="O que estou construindo, em que ponto cada um está e o que ainda falta."
    >
      <div className="space-y-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <h3 className="mt-20 text-xl font-semibold">Estudos e trabalhos acadêmicos</h3>
      <p className="mt-2 max-w-2xl text-muted">Menores em escopo, importantes para fixar os fundamentos.</p>
      <ul className="mt-8 grid gap-x-12 md:grid-cols-2">
        {academicProjects.map((item) => (
          <li key={item.name} className="border-t border-line py-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="font-medium">
                {item.url ? (
                  <a href={item.url} target="_blank" rel="noreferrer" className="link">
                    {item.name}
                  </a>
                ) : (
                  item.name
                )}
              </h4>
              <span className="text-sm text-accent">{item.stack}</span>
            </div>
            <p className="mt-2 text-sm text-muted">{item.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
