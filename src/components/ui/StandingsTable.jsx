import { getTeamById } from '../../lib/data'
import { Link } from 'react-router-dom'
import GlassCard from './GlassCard'

const COLUMNS = [
  { key: 'position', label: '#' },
  { key: 'team', label: 'Club' },
  { key: 'played', label: 'PJ' },
  { key: 'goalDiff', label: 'DG' },
  { key: 'points', label: 'Pts' },
]

// Ordena por puntos y, en empate, por diferencia de goles.
export function sortStandings(rows) {
  return [...rows]
    .map((row) => ({ ...row, goalDiff: row.goalsFor - row.goalsAgainst }))
    .sort((a, b) => b.points - a.points || b.goalDiff - a.goalDiff)
}

export default function StandingsTable({ rows, compact = false }) {
  const sorted = sortStandings(rows)
  return (
    <GlassCard className="overflow-x-auto">
      <table className="w-full min-w-[300px] border-collapse text-sm">
        <caption className="sr-only">Tabla de clasificación</caption>
        <thead>
          <tr className="text-left text-xs text-text-muted">
            {COLUMNS.map((col) => (
              <th key={col.key} scope="col" className="py-2 font-medium">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row, index) => {
            const team = getTeamById(row.team)
            return (
              <tr key={row.team} className="table-row hover:bg-white/5">
                <td className="py-2 text-mint">{index + 1}</td>
                <td className="py-2">
                  <Link to={`/equipos/${team.id}`} className="hover:text-accent focus-visible:text-accent">
                    {compact ? team.shortName : team.name}
                  </Link>
                </td>
                <td className="py-2">{row.played}</td>
                <td className="py-2">{row.goalDiff > 0 ? `+${row.goalDiff}` : row.goalDiff}</td>
                <td className="py-2 font-semibold">{row.points}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </GlassCard>
  )
}
