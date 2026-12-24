import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { publicUrl } from '../../lib/publicUrl'

const NAV_ITEMS = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/proyecto', label: 'El proyecto' },
  { to: '/futbolistas', label: 'Futbolistas' },
  { to: '/registro-club', label: 'Registrar club' },
  { to: '/noticias', label: 'Noticias' },
]

const linkClass = ({ isActive }) =>
  `border-b-2 pb-1 transition-colors ${isActive ? 'border-accent text-accent' : 'border-transparent text-text-muted hover:text-accent'}`

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="Inicio de la Liga Nacional de Futbolistas Colombianos">
          <img
            src={publicUrl('/liga-nacional-futbolistas.jpeg')}
            alt=""
            className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-accent/50"
          />
          <span className="heading max-w-48 text-sm leading-tight sm:max-w-none sm:text-base">Liga Nacional de Futbolistas Colombianos</span>
        </Link>

        <nav aria-label="Navegación principal" className="hidden gap-6 text-sm lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          className="glass flex h-10 w-10 items-center justify-center lg:hidden"
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-white/10 bg-ink/95 px-4 pb-6 pt-4 lg:hidden">
          <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={close}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-3 text-base ${isActive ? 'bg-accent/15 text-accent' : 'text-text-muted hover:bg-white/5'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
