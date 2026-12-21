import { useParams } from 'react-router-dom'
import { useAsyncData } from '../hooks/useAsyncData'
import { getMatchesByTeam, getStandings, getTeamById, getCompetitions } from '../lib/data'
import { sortStandings } from '../components/ui/StandingsTable'
import BackToHome from '../components/ui/BackToHome'
import Crest from '../components/ui/Crest'
import GlassCard from '../components/ui/GlassCard'
import SectionTitle from '../components/ui/SectionTitle'
import MatchCard from '../components/ui/MatchCard'
import { DemoBadge, PendingBadge } from '../components/ui/DemoBadge'
import { LoadingState, EmptyState } from '../components/ui/StatusViews'
import NotFoundPage from './NotFoundPage'

export default function TeamPage() {
  const { id } = useParams()
  const { status, data } = useAsyncData(() => {
    const team = getTeamById(id)
    if (!team) return null
    const competitions = getCompetitions().filter((c) => team.competitions.includes(c.id))
    const standings = competitions.map((c) => {
      const rows = sortStandings(getStandings(c.id))
      const index = rows.findIndex((r) => r.team === team.id)
      return { competition: c, position: index >= 0 ? index + 1 : null }
    })
    return { team, competitions, standings, matches: getMatchesByTeam(team.id) }
  }, [id])

  if (status === 'loading') return <LoadingState label="Cargando equipo" />
  if (status === 'error') return <EmptyState title="No pudimos cargar este equipo" />
  if (!data) return <NotFoundPage />

  const { team, competitions, standings, matches } = data
  const finished = matches.filter((m) => m.status === 'finished')
  const upcoming = matches.filter((m) => m.status !== 'finished')

  return (
    <article className="flex flex-col gap-10">
      <BackToHome />

      <header className="glass flex flex-col gap-5 p-6 sm:flex-row sm:items-center">
        <Crest team={team} size="lg" />
        <div className="flex flex-col gap-2">
          <h1 className="heading text-4xl sm:text-5xl">{team.name}</h1>
          <p className="text-text-muted">
            {team.city}, {team.department}
          </p>
          <div className="flex flex-wrap gap-2">
            {team.pendingVerification && <PendingBadge />}
            <DemoBadge label="Datos de ejemplo en partidos" />
          </div>
        </div>
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        <GlassCard>
          <p className="text-xs text-text-muted">Estadio</p>
          <p className="font-medium">{team.stadium}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-text-muted">Año de fundación</p>
          <p className="font-medium">{team.founded}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-text-muted">Colores institucionales</p>
          <div className="mt-1 flex gap-2">
            {team.colors.map((c) => (
              <span key={c} className="h-5 w-5 rounded-full ring-1 ring-white/40" style={{ background: c }} aria-label={`Color ${c}`} />
            ))}
          </div>
        </GlassCard>
      </div>

      <section aria-labelledby="history-title">
        <SectionTitle>
          <span id="history-title">Historia</span>
        </SectionTitle>
        <GlassCard>
          <p className="text-text-muted">{team.description}</p>
          <p className="mt-3 text-sm text-text-muted">{team.history}</p>
        </GlassCard>
      </section>

      <section aria-labelledby="titles-title">
        <SectionTitle>
          <span id="titles-title">Títulos y logros</span>
        </SectionTitle>
        <GlassCard>
          <p className="text-sm text-text-muted">{team.titles}</p>
        </GlassCard>
      </section>

      <section aria-labelledby="competitions-title">
        <SectionTitle>
          <span id="competitions-title">Participaciones y posición</span>
        </SectionTitle>
        {standings.length === 0 ? (
          <EmptyState title="Sin participaciones registradas" />
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {standings.map(({ competition, position }) => (
              <GlassCard as="li" key={competition.id}>
                <p className="font-medium">{competition.name}</p>
                <p className="text-sm text-text-muted">
                  {position ? `Posición ${position}` : 'Sin posición disponible'}
                </p>
              </GlassCard>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="last-title">
        <SectionTitle>
          <span id="last-title">Últimos resultados</span>
        </SectionTitle>
        {finished.length === 0 ? (
          <EmptyState title="Sin resultados recientes" />
        ) : (
          <div className="scroll-fade flex gap-3 overflow-x-auto pb-2">
            {finished.map((m) => <MatchCard key={m.id} match={m} />)}
          </div>
        )}
      </section>

      <section aria-labelledby="next-title">
        <SectionTitle>
          <span id="next-title">Próximos partidos</span>
        </SectionTitle>
        {upcoming.length === 0 ? (
          <EmptyState title="No hay próximos partidos programados" />
        ) : (
          <div className="scroll-fade flex gap-3 overflow-x-auto pb-2">
            {upcoming.map((m) => <MatchCard key={m.id} match={m} />)}
          </div>
        )}
      </section>

      {competitions.length === 0 && <p className="text-sm text-text-muted">Sin competiciones asociadas.</p>}
    </article>
  )
}
