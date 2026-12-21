import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { getCompetitions, getTeams } from '../../lib/data'

// Búsqueda global sobre equipos y competiciones. Navega a la página del resultado.
export default function GlobalSearch({ onNavigate }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return []
    const teams = getTeams()
      .filter((t) => t.name.toLowerCase().includes(term) || t.city.toLowerCase().includes(term))
      .map((t) => ({ key: `t-${t.id}`, label: t.name, sub: t.city, to: `/equipos/${t.id}` }))
    const competitions = getCompetitions()
      .filter((c) => c.name.toLowerCase().includes(term))
      .map((c) => ({ key: `c-${c.id}`, label: c.name, sub: 'Competición', to: `/competiciones/${c.slug}` }))
    return [...teams, ...competitions].slice(0, 6)
  }, [query])

  const handleSubmit = (event) => {
    event.preventDefault()
    if (results[0]) {
      navigate(results[0].to)
      setQuery('')
      onNavigate?.()
    }
  }

  return (
    <div className="relative w-full max-w-xs">
      <form onSubmit={handleSubmit} role="search">
        <label htmlFor="global-search" className="sr-only">
          Buscar equipos y competiciones
        </label>
        <div className="glass flex items-center gap-2 px-3 py-2">
          <Search className="h-4 w-4 text-text-muted" aria-hidden="true" />
          <input
            id="global-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar equipos o torneos"
            className="w-full bg-transparent text-sm placeholder:text-text-muted focus:outline-none"
            autoComplete="off"
          />
        </div>
      </form>
      {results.length > 0 && (
        <ul className="glass absolute left-0 right-0 top-full z-20 mt-2 max-h-72 overflow-y-auto p-2 text-sm">
          {results.map((r) => (
            <li key={r.key}>
              <Link
                to={r.to}
                onClick={() => {
                  setQuery('')
                  onNavigate?.()
                }}
                className="block rounded-lg px-3 py-2 hover:bg-white/10 focus-visible:bg-white/10"
              >
                <span className="block font-medium">{r.label}</span>
                <span className="block text-xs text-text-muted">{r.sub}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
