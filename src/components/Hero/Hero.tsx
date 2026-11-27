import { Download } from 'lucide-react'
import { profile } from '../../data/profile'
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons'
import { ClassDiagram } from './ClassDiagram'

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="inicio-titulo">
      <div className="container-page grid items-center gap-16 py-16 sm:py-24 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.25fr_1fr]">
        <div className="enter">
          {profile.openToOpportunities && (
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-sm">
              <span className="size-2 rounded-full bg-emerald-400" aria-hidden="true" />
              Disponível para oportunidades
            </p>
          )}
          <h1 id="inicio-titulo">
            <span className="block text-[clamp(3rem,10vw,6rem)] font-bold leading-[0.98] tracking-[-0.045em]">
              {profile.name}
            </span>
            <span className="mt-5 block text-xl font-medium text-accent sm:text-2xl">{profile.role}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">{profile.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projetos" className="btn btn-primary">
              Conheça meus projetos
            </a>
            <a href="#contato" className="btn btn-ghost">
              Entre em contato
            </a>
            {profile.resumeFile && (
              <a href={`${import.meta.env.BASE_URL}${profile.resumeFile}`} download className="btn btn-ghost">
                <Download size={17} aria-hidden="true" />
                Baixar currículo
              </a>
            )}
          </div>
          <ul className="mt-8 flex flex-wrap items-center gap-6 text-sm">
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 py-2 text-muted transition-colors hover:text-ink">
                <GitHubIcon size={18} />
                GitHub
              </a>
            </li>
            {profile.linkedin && (
              <li>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 py-2 text-muted transition-colors hover:text-ink">
                  <LinkedInIcon size={18} />
                  LinkedIn
                </a>
              </li>
            )}
          </ul>
        </div>
        <div className="mx-auto w-full max-w-md">
          <ClassDiagram />
        </div>
      </div>
    </section>
  )
}
