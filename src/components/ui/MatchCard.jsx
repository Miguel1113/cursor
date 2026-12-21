import { useState } from 'react'
import { getTeamById } from '../../lib/data'
import { formatShortDate, formatTime } from '../../lib/format'
import Crest from './Crest'
import GlassCard from './GlassCard'
import { DemoBadge } from './DemoBadge'

const tickerTimeFormatter = new Intl.DateTimeFormat('en-US', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: true,
  timeZone: 'America/Bogota',
})

const tickerCodes = {
  'america-de-cali': 'AME',
  'atletico-nacional': 'NAL',
  'atletico-bucaramanga': 'BUC',
  'deportes-tolima': 'TOL',
  junior: 'JUN',
  millonarios: 'MIL',
  'once-caldas': 'ONC',
  'santa-fe': 'SFE',
}

function getTeamCode(team) {
  return tickerCodes[team.id] ?? team.shortName.slice(0, 3).toUpperCase()
}

function makeFallbackTeam(name, id) {
  if (!name) return null
  const monogram = name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase()
  return { id, name, shortName: name, monogram, colors: ['#1e293b', '#f8fafc'] }
}

function TickerTeam({ team, logo }) {
  const [imageError, setImageError] = useState(false)

  return (
    <div className="flex min-w-0 flex-col items-center gap-1">
      {logo && !imageError ? (
        <img
          src={logo}
          alt=""
          loading="lazy"
          onError={() => setImageError(true)}
          className="h-8 w-8 object-contain"
        />
      ) : (
        <Crest team={team} size="sm" />
      )}
      <span className="max-w-full truncate text-[10px] font-bold text-text">{getTeamCode(team)}</span>
    </div>
  )
}

function statusLabel(match) {
  if (match.status === 'live') return (
    <span className="flex items-center gap-2 font-medium text-mint">
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-70" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
      </span>
      EN VIVO {match.minute ? `· ${match.minute}'` : ''}
    </span>
  )
  if (match.status === 'finished') return <span className="text-text-muted">Finalizado</span>
  return <span className="whitespace-nowrap text-text-muted">{formatShortDate(match.date)} · {formatTime(match.date)}</span>
}

export default function MatchCard({ match, compact = false }) {
  const home = getTeamById(match.home) ?? makeFallbackTeam(match.homeName, match.home)
  const away = getTeamById(match.away) ?? makeFallbackTeam(match.awayName, match.away)
  const showScore = match.status === 'live' || match.status === 'finished'
  if (!home || !away) return null
  const competition = match.round ? match.round : match.competition === 'copa-betplay' ? 'Copa BetPlay' : 'Liga BetPlay'

  if (compact) {
    const time = tickerTimeFormatter.format(new Date(match.date)).replace(/\s/g, '').replace('AM', 'a.m.').replace('PM', 'p.m.')
    const competitionName = match.competition === 'copa-betplay' ? 'COPA BETPLAY' : 'LIGA BETPLAY DIMAYOR'

    return (
      <article
        className="min-w-[205px] shrink-0 rounded-lg border border-slate-700/70 bg-slate-900/55 p-3"
        aria-label={`${home.name} contra ${away.name}, ${formatShortDate(match.date)}`}
      >
        <p className="mb-2 truncate text-center font-mono text-[9px] font-bold tracking-[.12em] text-cyan-300">
          {competitionName}
        </p>
        <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-1">
          <TickerTeam team={home} logo={match.homeLogo} />
          <div className="min-w-[84px] pb-1 text-center">
            <p className="text-[9px] font-semibold uppercase tracking-wide text-text-muted">
              {formatShortDate(match.date)}
            </p>
            <p className="mt-1 whitespace-nowrap font-display text-base font-bold leading-none text-text">
              {showScore ? `${match.homeScore} – ${match.awayScore}` : time}
            </p>
            {match.status === 'live' && (
              <p className="mt-1 text-[8px] font-bold uppercase tracking-wide text-mint">
                En vivo{match.minute ? ` · ${match.minute}'` : ''}
              </p>
            )}
          </div>
          <TickerTeam team={away} logo={match.awayLogo} />
        </div>
      </article>
    )
  }

  return (
    <GlassCard as="article" interactive className="min-w-[250px] p-5 sm:min-w-[290px]" aria-label={`${home.name} contra ${away.name}`}>
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[.12em] text-text-muted">{competition}</p>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs">
        {statusLabel(match)}
        {match.demo && <DemoBadge label="Demo" />}
      </div>
      {[home, away].map((team, index) => (
        <div key={team.id} className="flex items-center justify-between gap-3 border-t border-white/10 py-3 first:border-t-0">
          <div className="flex min-w-0 items-center gap-3">
            <Crest team={team} size="md" />
            <span className="truncate text-sm font-medium">{team.shortName}</span>
          </div>
          <span className="heading text-3xl sm:text-4xl">
            {showScore ? (index === 0 ? match.homeScore : match.awayScore) : '—'}
          </span>
        </div>
      ))}
      {match.penalties && (
        <div className="mt-2 rounded-lg bg-white/[.05] px-3 py-2 text-center text-xs text-text-muted">
          <span className="font-semibold text-accent">Penales:</span> {match.penalties.home}-{match.penalties.away}
        </div>
      )}
    </GlassCard>
  )
}
