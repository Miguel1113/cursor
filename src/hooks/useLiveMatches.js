import { useEffect, useState } from 'react'
import { getMatches } from '../lib/data'

const refreshMilliseconds = 120_000
const espnScoreboardUrl = 'https://site.api.espn.com/apis/site/v2/sports/soccer/col.1/scoreboard?limit=100'

function normalizeStatus(status) {
  if (typeof status === 'string') {
    const value = status.toLowerCase().trim()
    if (['live', '1h', '2h', 'ht', 'et', 'bt', 'p', 'first half', 'second half', 'in progress'].includes(value)) return 'live'
    if (['finished', 'ft', 'aet', 'pen', 'match finished', 'full time'].includes(value)) return 'finished'
  }
  return 'upcoming'
}

function normalizeApiMatches(payload) {
  if (!payload) return null
  const rows = Array.isArray(payload) ? payload : payload.matches ?? payload.response ?? null
  if (!Array.isArray(rows)) return null

  const normalized = rows.map((row, index) => {
    const fixture = row.fixture ?? row
    const teams = row.teams ?? {}
    const goals = row.goals ?? {}
    const score = row.score ?? {}
    const homeName = teams.home?.name ?? row.homeName ?? row.home
    const awayName = teams.away?.name ?? row.awayName ?? row.away
    const date = fixture.date ?? row.date
    if (
      typeof homeName !== 'string'
      || typeof awayName !== 'string'
      || typeof date !== 'string'
      || Number.isNaN(Date.parse(date))
    ) return null

    const aliasMap = {
      'independiente-santa-fe': 'santa-fe',
      'santa-fe': 'santa-fe',
      'atletico-bucaramanga': 'atletico-bucaramanga',
      'bucaramanga': 'atletico-bucaramanga',
    }
    const slugify = (name) => name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    const homeId = row.homeId ?? aliasMap[slugify(homeName)] ?? slugify(homeName)
    const awayId = row.awayId ?? aliasMap[slugify(awayName)] ?? slugify(awayName)

    const status = row.status ?? fixture.status?.long ?? fixture.status?.short
    const penalties = score.penalty?.home != null
      ? { home: score.penalty.home, away: score.penalty.away }
      : row.penalties
    const competition = typeof row.competition === 'string'
      ? row.competition
      : row.competition?.name ?? row.league?.name

    return {
      id: String(fixture.id ?? row.id ?? `live-${index}`),
      competition: row.competitionId ?? competition ?? 'liga-betplay',
      home: homeId,
      away: awayId,
      homeName,
      awayName,
      homeLogo: teams.home?.logo ?? row.homeLogo ?? null,
      awayLogo: teams.away?.logo ?? row.awayLogo ?? null,
      date,
      status: normalizeStatus(status),
      homeScore: goals.home ?? row.homeScore ?? 0,
      awayScore: goals.away ?? row.awayScore ?? 0,
      minute: fixture.status?.elapsed ?? row.minute,
      penalties,
      round: row.round ?? fixture.round,
      demo: false,
    }
  })

  if (rows.length > 0 && normalized.every((match) => match === null)) return null
  return normalized.filter(Boolean)
}

function normalizeEspnPayload(payload) {
  if (!Array.isArray(payload?.events)) return null

  const rows = payload.events.map((event) => {
    const competition = event.competitions?.[0]
    const competitors = competition?.competitors ?? []
    const home = competitors.find((competitor) => competitor.homeAway === 'home')
    const away = competitors.find((competitor) => competitor.homeAway === 'away')
    const date = competition?.date ?? event.date
    if (!event.id || !home?.team?.displayName || !away?.team?.displayName || !date || Number.isNaN(Date.parse(date))) {
      return null
    }

    const state = competition.status?.type?.state ?? event.status?.type?.state
    return {
      id: `espn-${event.id}`,
      competitionId: 'liga-betplay',
      homeName: home.team.displayName,
      awayName: away.team.displayName,
      homeLogo: home.team.logo ?? null,
      awayLogo: away.team.logo ?? null,
      date,
      status: state === 'in' ? 'live' : state === 'post' ? 'finished' : 'upcoming',
      homeScore: home.score,
      awayScore: away.score,
      minute: competition.status?.displayClock?.replace(/[’']$/, '') ?? null,
      penalties: home.shootoutScore != null && away.shootoutScore != null
        ? { home: home.shootoutScore, away: away.shootoutScore }
        : null,
    }
  })

  if (payload.events.length > 0 && rows.every((match) => match === null)) return null

  const now = Date.now()
  const earliest = now - 48 * 60 * 60 * 1000
  const latest = now + 30 * 24 * 60 * 60 * 1000
  const matches = normalizeApiMatches({ matches: rows.filter(Boolean) })
  return matches?.filter((match) => {
    const date = Date.parse(match.date)
    return match.status === 'live' || (date >= earliest && date <= latest)
  }) ?? null
}

export function useLiveMatches() {
  const [matches, setMatches] = useState(() => import.meta.env.DEV ? getMatches() : [])
  const [source, setSource] = useState(() => import.meta.env.DEV ? 'demo' : 'loading')
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    async function refresh() {
      try {
        const url = import.meta.env.DEV ? '/api/live-matches' : espnScoreboardUrl
        const response = await fetch(url, { headers: { Accept: 'application/json' } })
        if (!response.ok) throw new Error(`Error ${response.status} al consultar partidos`)
        const payload = await response.json()
        const liveMatches = import.meta.env.DEV ? normalizeApiMatches(payload) : normalizeEspnPayload(payload)
        if (cancelled) return
        if (!liveMatches) {
          if (import.meta.env.DEV) setMatches(getMatches())
          else setMatches([])
          setSource(import.meta.env.DEV ? 'demo' : 'error')
          setError(new Error('La respuesta de la API no tiene un formato de partidos reconocido'))
          return
        }
        setMatches(liveMatches)
        setSource('live')
        setError(null)
      } catch (requestError) {
        if (cancelled) return
        if (import.meta.env.DEV) setMatches(getMatches())
        else setMatches([])
        setSource(import.meta.env.DEV ? 'demo' : 'error')
        setError(requestError instanceof Error ? requestError : new Error('No se pudo consultar la API de partidos'))
      }
    }

    refresh()
    const interval = window.setInterval(refresh, refreshMilliseconds)
    return () => {
      cancelled = true
      window.clearInterval(interval)
    }
  }, [])

  return { matches, source, error }
}
