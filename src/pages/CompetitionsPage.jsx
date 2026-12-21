import { Link } from 'react-router-dom'
import { useAsyncData } from '../hooks/useAsyncData'
import { getCompetitions } from '../lib/data'
import BackToHome from '../components/ui/BackToHome'
import GlassCard from '../components/ui/GlassCard'
import { DemoBadge } from '../components/ui/DemoBadge'
import { LoadingState, EmptyState } from '../components/ui/StatusViews'

export default function CompetitionsPage() {
  const { status, data } = useAsyncData(() => getCompetitions())

  if (status === 'loading') return <LoadingState label="Cargando competiciones" />
  if (status === 'error') return <EmptyState title="No pudimos cargar las competiciones" />

  return (
    <div className="flex flex-col gap-8">
      <BackToHome />
      <header>
        <h1 className="heading text-4xl sm:text-5xl">Competiciones</h1>
        <p className="mt-2 text-text-muted">Torneos organizados por DIMAYOR.</p>
      </header>
      {data.length === 0 ? (
        <EmptyState title="Aún no hay competiciones publicadas" />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {data.map((c) => (
            <li key={c.id}>
              <Link to={`/competiciones/${c.slug}`} className="block h-full">
                <GlassCard interactive className="flex h-full flex-col gap-2">
                  <h2 className="heading text-2xl">{c.name}</h2>
                  <p className="text-sm text-text-muted">{c.description}</p>
                  <div className="mt-auto pt-2">{c.demo && <DemoBadge />}</div>
                </GlassCard>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
