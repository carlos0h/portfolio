import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { profile } from '../../data/profile'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useTheme } from '../../hooks/useTheme'

const links = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre mim' },
  { id: 'tecnologias', label: 'Tecnologias' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'formacao', label: 'Formação' },
  { id: 'contato', label: 'Contato' },
]
const ids = links.map((l) => l.id)

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { theme, toggle } = useTheme()
  const active = useActiveSection(ids)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const items = links.map((link) => (
    <li key={link.id}>
      <a
        href={`#${link.id}`}
        onClick={() => setOpen(false)}
        aria-current={active === link.id ? 'location' : undefined}
        className="block rounded-lg px-3 py-3 text-sm text-muted transition-colors hover:text-ink aria-[current]:text-ink lg:py-2 lg:aria-[current]:bg-surface-2"
      >
        {link.label}
      </a>
    </li>
  ))

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <nav aria-label="Principal" className="container-page flex h-16 items-center justify-between gap-4">
        <a href="#inicio" className="font-semibold tracking-tight" onClick={() => setOpen(false)}>
          {profile.name}
        </a>
        <ul className="hidden items-center gap-1 lg:flex">{items}</ul>
        <div className="flex items-center">
          <button
            type="button"
            className="icon-btn"
            onClick={toggle}
            aria-label={theme === 'dark' ? 'Usar tema claro' : 'Usar tema escuro'}
          >
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <button
            type="button"
            className="icon-btn lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>
      {open && (
        <ul id="menu-mobile" className="enter container-page border-t border-line py-2 lg:hidden">
          {items}
        </ul>
      )}
    </header>
  )
}
