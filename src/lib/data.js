// Capa de datos: los componentes consumen estas funciones, nunca los JSON directamente.
// Al integrar una API, solo cambia este archivo.
import teams from '../data/teams.json'
import competitions from '../data/competitions.json'
import matches from '../data/matches.json'
import standings from '../data/standings.json'
import news from '../data/news.json'
import dimayor from '../data/dimayor.json'

export const getTeams = () => teams
export const getTeamById = (id) => teams.find((team) => team.id === id)
export const getCompetitions = () => competitions
export const getCompetitionBySlug = (slug) => competitions.find((c) => c.slug === slug)
export const getMatches = () => matches
export const getMatchesByTeam = (teamId) =>
  matches.filter((m) => m.home === teamId || m.away === teamId)
export const getStandings = (competitionId) => standings[competitionId] ?? []
export const getNews = () => news
export const getNewsBySlug = (slug) => news.find((n) => n.slug === slug)
export const getDimayor = () => dimayor

export const getCities = () => [...new Set(teams.map((t) => t.city))].sort()
export const getTeamCategories = () => [...new Set(teams.map((t) => t.category))].sort()
