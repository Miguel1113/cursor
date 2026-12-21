import { Link } from 'react-router-dom'
import { formatDate } from '../../lib/format'
import GlassCard from './GlassCard'

export default function NewsCard({ article }) {
  return (
    <Link to={`/noticias/${article.slug}`} className="block">
      <GlassCard interactive className="flex h-full flex-col gap-2">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-medium text-mint">{article.categoryLabel}</span>
        </div>
        <h3 className="font-medium leading-snug">{article.title}</h3>
        <p className="text-sm text-text-muted">{article.summary}</p>
        {article.date && (
          <time dateTime={article.date} className="mt-auto pt-2 text-xs text-text-muted">
            {formatDate(article.date)}
          </time>
        )}
      </GlassCard>
    </Link>
  )
}
