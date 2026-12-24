import { Link } from 'react-router-dom'

const LINKS = [
  { to: '/proyecto', label: 'El proyecto' },
  { to: '/futbolistas', label: 'Futbolistas' },
  { to: '/registro-club', label: 'Registrar tu club' },
  { to: '/noticias', label: 'Noticias' },
]

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-black/40">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="heading text-lg">Liga Nacional de Futbolistas Colombianos</p>
          <p className="mt-2 text-sm text-text-muted">
            Conectamos el talento colombiano con clubes que buscan construir el futuro.
          </p>
        </div>
        <nav aria-label="Enlaces del pie de página" className="flex flex-col gap-2 text-sm">
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} className="text-text-muted hover:text-accent">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="text-sm leading-6 text-text-muted">
          Las fechas, cifras y metas publicadas son proyecciones compartidas para el proyecto y están sujetas a confirmación oficial.
        </div>
      </div>
    </footer>
  )
}
