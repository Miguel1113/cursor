import { useEffect, useState } from 'react'
import { getMatches } from '../lib/data'

const refreshMilliseconds = 120_000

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

export function useLiveMatches() {
  const [matches, setMatches] = useState(() => getMatches())
  const [source, setSource] = useState('demo')
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    async function refresh() {
      try {
        if (!import.meta.env.DEV) {
          setMatches(getMatches())
          setSource('demo')
          setError(null)
          return
        }

        const response = await fetch('/api/live-matches', { headers: { Accept: 'application/json' } })
        if (!response.ok) throw new Error(`Error ${response.status} al consultar partidos`)
        const payload = await response.json()
        const liveMatches = normalizeApiMatches(payload)
        if (cancelled) return
        if (!liveMatches) {
          setMatches(getMatches())
          setSource('demo')
          setError(new Error('La respuesta de la API no tiene un formato de partidos reconocido'))
          return
        }
        setMatches(liveMatches)
        setSource('live')
        setError(null)
      } catch (requestError) {
        if (cancelled) return
        setMatches(getMatches())
        setSource('demo')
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
