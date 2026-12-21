import { useParams, Link } from 'react-router-dom'
import { useAsyncData } from '../hooks/useAsyncData'
import {
  getCompetitionBySlug,
  getMatches,
  getStandings,
  getTeamById,
} from '../lib/data'
import BackToHome from '../components/ui/BackToHome'
import GlassCard from '../components/ui/GlassCard'
import SectionTitle from '../components/ui/SectionTitle'
import StandingsTable from '../components/ui/StandingsTable'
import MatchCard from '../components/ui/MatchCard'
import Crest from '../components/ui/Crest'
import { DemoBadge } from '../components/ui/DemoBadge'
import { LoadingState, EmptyState } from '../components/ui/StatusViews'
import NotFoundPage from './NotFoundPage'

export default function CompetitionPage() {
  const { slug } = useParams()
  const { status, data } = useAsyncData(() => {
    const competition = getCompetitionBySlug(slug)
    if (!competition) return null
    const standings = getStandings(competition.id)
    const teamIds = [...new Set(standings.map((s) => s.team))]
    return {
      competition,
      standings,
      matches: getMatches().filter((m) => m.competition === competition.id),
      teams: teamIds.map(getTeamById).filter(Boolean),
    }
  }, [slug])

  if (status === 'loading') return <LoadingState label="Cargando competición" />
  if (status === 'error') return <EmptyState title="No pudimos cargar esta competición" />
  if (!data) return <NotFoundPage />

  const { competition, standings, matches, teams } = data

  return (
    <article className="flex flex-col gap-10">
      <BackToHome />

      <header className="flex flex-col gap-3">
        <h1 className="heading text-4xl sm:text-5xl">{competition.name}</h1>
        <p className="max-w-2xl text-lg text-text-muted">{competition.description}</p>
        <div className="flex gap-2"><DemoBadge /></div>
      </header>

      <div className="grid gap-6 lg:grid-cols-3">
        <GlassCard as="section" aria-labelledby="format-title">
          <h2 id="format-title" className="heading mb-2 text-xl">Formato</h2>
          <p className="text-sm text-text-muted">{competition.format}</p>
        </GlassCard>
        <GlassCard as="section" aria-labelledby="history-title" className="lg:col-span-2">
          <h2 id="history-title" className="heading mb-2 text-xl">Información histórica</h2>
          <p className="text-sm text-text-muted">{competition.history}</p>
        </GlassCard>
      </div>

      <section aria-labelledby="standings-title">
        <SectionTitle>
          <span id="standings-title">Clasificación</span>
        </SectionTitle>
        {standings.length === 0 ? (
          <EmptyState title="Sin clasificación disponible" />
        ) : (
          <StandingsTable rows={standings} />
        )}
      </section>

      <section aria-labelledby="matches-title">
        <SectionTitle>
          <span id="matches-title">Calendario y resultados</span>
        </SectionTitle>
        {matches.length === 0 ? (
          <EmptyState title="Sin partidos programados" />
        ) : (
          <div className="scroll-fade flex gap-3 overflow-x-auto pb-2">
            {matches.map((m) => (
              <MatchCard key={m.id} match={m} />
            ))}
          </div>
        )}
      </section>

      <section aria-labelledby="teams-title">
        <SectionTitle>
          <span id="teams-title">Equipos participantes</span>
        </SectionTitle>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {teams.map((team) => (
            <li key={team.id}>
              <Link to={`/equipos/${team.id}`} className="glass glass-interactive flex items-center gap-3 p-3">
                <Crest team={team} size="sm" />
                <span>{team.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}
