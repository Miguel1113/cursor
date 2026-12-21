import { useParams } from 'react-router-dom'
import { useAsyncData } from '../hooks/useAsyncData'
import { getNewsBySlug } from '../lib/data'
import { formatDate } from '../lib/format'
import BackToHome from '../components/ui/BackToHome'
import { LoadingState, EmptyState } from '../components/ui/StatusViews'
import NotFoundPage from './NotFoundPage'

export default function NewsArticlePage() {
  const { slug } = useParams()
  const { status, data } = useAsyncData(() => getNewsBySlug(slug) ?? null, [slug])

  if (status === 'loading') return <LoadingState label="Cargando noticia" />
  if (status === 'error') return <EmptyState title="No pudimos cargar esta noticia" />
  if (!data) return <NotFoundPage />

  return (
    <article className="mx-auto flex max-w-2xl flex-col gap-6">
      <BackToHome />
      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-medium text-mint">{data.categoryLabel}</span>
          {data.date && <time dateTime={data.date} className="text-text-muted">{formatDate(data.date)}</time>}
        </div>
        <h1 className="heading text-4xl leading-tight sm:text-5xl">{data.title}</h1>
        <p className="text-lg text-text-muted">{data.summary}</p>
      </header>
      <div className="flex flex-col gap-4 text-base leading-relaxed">
        {data.body.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
      <p className="border-t border-white/10 pt-4 text-xs leading-5 text-text-muted">
        La información de este comunicado refleja proyecciones compartidas para el proyecto y está sujeta a confirmación oficial.
      </p>
    </article>
  )
}
