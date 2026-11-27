import { profile } from '../../data/profile'

export function Footer() {
  return (
    <footer className="border-t border-line py-8 text-sm text-muted">
      <div className="container-page flex flex-wrap justify-between gap-4">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>
          Feito com React, TypeScript e Tailwind CSS.{' '}
          <a href={`${profile.github}/portfolio`} target="_blank" rel="noreferrer" className="link">
            Ver o código
          </a>
        </p>
        <a href="#inicio" className="link">
          Voltar ao topo
        </a>
      </div>
    </footer>
  )
}
