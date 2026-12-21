import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useAsyncData } from '../hooks/useAsyncData'
import { getCities, getTeamCategories, getTeams } from '../lib/data'
import BackToHome from '../components/ui/BackToHome'
import TeamCard from '../components/ui/TeamCard'
import { LoadingState, EmptyState } from '../components/ui/StatusViews'

const selectClass =
  'glass w-full bg-transparent px-3 py-2 text-sm text-text focus:outline-none focus-visible:border-accent [&>option]:bg-ink-soft'

export default function TeamsPage() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const city = params.get('ciudad') ?? ''
  const category = params.get('categoria') ?? ''

  const { status, data } = useAsyncData(() => ({
    teams: getTeams(),
    cities: getCities(),
    categories: getTeamCategories(),
  }))

  const filtered = useMemo(() => {
    if (!data) return []
    const term = query.trim().toLowerCase()
    return data.teams.filter(
      (t) =>
        (!term || t.name.toLowerCase().includes(term)) &&
        (!city || t.city === city) &&
        (!category || t.category === category),
    )
  }, [data, query, city, category])

  const update = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  if (status === 'loading') return <LoadingState label="Cargando equipos" />
  if (status === 'error') return <EmptyState title="No pudimos cargar los equipos" />

  return (
    <div className="flex flex-col gap-8">
      <BackToHome />
      <header>
        <h1 className="heading text-4xl sm:text-5xl">Equipos</h1>
        <p className="mt-2 text-text-muted">Clubes del fútbol profesional colombiano.</p>
      </header>

      <form role="search" aria-label="Filtrar equipos" className="grid gap-3 sm:grid-cols-3" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label htmlFor="team-search" className="mb-1 block text-xs text-text-muted">Buscar por nombre</label>
          <input
            id="team-search"
            type="search"
            value={query}
            onChange={(e) => update('q', e.target.value)}
            placeholder="Ej. Millonarios"
            className={selectClass}
          />
        </div>
        <div>
          <label htmlFor="city-filter" className="mb-1 block text-xs text-text-muted">Ciudad</label>
          <select id="city-filter" value={city} onChange={(e) => update('ciudad', e.target.value)} className={selectClass}>
            <option value="">Todas las ciudades</option>
            {data.cities.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="category-filter" className="mb-1 block text-xs text-text-muted">Categoría</label>
          <select id="category-filter" value={category} onChange={(e) => update('categoria', e.target.value)} className={selectClass}>
            <option value="">Todas las categorías</option>
            {data.categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </form>

      <p aria-live="polite" className="text-sm text-text-muted">
        {filtered.length} {filtered.length === 1 ? 'equipo' : 'equipos'}
      </p>

      {filtered.length === 0 ? (
        <EmptyState
          title="No encontramos equipos con esos filtros"
          description="Prueba con otro nombre o quita algún filtro."
        />
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((team) => (
            <li key={team.id}>
              <TeamCard team={team} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
