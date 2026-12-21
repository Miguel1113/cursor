import { Link } from 'react-router-dom'
import Crest from './Crest'
import GlassCard from './GlassCard'

export default function TeamCard({ team }) {
  return (
    <Link to={`/equipos/${team.id}`} className="block focus-visible:rounded-[14px]">
      <GlassCard interactive className="flex items-center gap-3 h-full">
        <Crest team={team} />
        <div className="min-w-0">
          <p className="truncate font-medium">{team.name}</p>
          <p className="truncate text-xs text-text-muted">
            {team.city} · {team.stadium}
          </p>
        </div>
      </GlassCard>
    </Link>
  )
}
