import { useMemo, useState } from 'react'
import { useAsyncData } from '../hooks/useAsyncData'
import { getNews } from '../lib/data'
import BackToHome from '../components/ui/BackToHome'
import NewsCard from '../components/ui/NewsCard'
import { LoadingState, EmptyState } from '../components/ui/StatusViews'

export default function NewsPage() {
  const { status, data } = useAsyncData(() => getNews())
  const [category, setCategory] = useState('todas')

  const categories = useMemo(() => {
    if (!data) return []
    const map = new Map(data.map((n) => [n.category, n.categoryLabel]))
    return [['todas', 'Todas'], ...map.entries()]
  }, [data])

  const visible = useMemo(
    () => (data ?? []).filter((n) => category === 'todas' || n.category === category),
    [data, category],
  )

  if (status === 'loading') return <LoadingState label="Cargando noticias" />
  if (status === 'error') return <EmptyState title="No pudimos cargar las noticias" />

  return (
    <div className="flex flex-col gap-8">
      <BackToHome />
      <header className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[.18em] text-accent">Comunicados e iniciativa</p>
        <h1 className="heading text-4xl sm:text-5xl">Noticias</h1>
        <p className="max-w-2xl text-text-muted">
          Conoce la propuesta, sus objetivos y las oportunidades que busca impulsar en las regiones.
        </p>
      </header>

      <p className="rounded-xl border border-white/10 bg-white/[.03] p-4 text-sm leading-6 text-text-muted">
        El contenido de esta sección se basa en la información compartida para el proyecto. Las metas, cifras y fechas mencionadas son proyecciones y no resultados garantizados.
      </p>

      <div role="group" aria-label="Filtrar por categoría" className="flex flex-wrap gap-2">
        {categories.map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={category === key}
            onClick={() => setCategory(key)}
            className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
              category === key ? 'bg-accent text-ink' : 'glass text-text-muted hover:text-text'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <EmptyState title="No hay noticias en esta categoría" />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {visible.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  )
}
