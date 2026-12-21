import { Loader2, SearchX, TriangleAlert } from 'lucide-react'

export function LoadingState({ label = 'Cargando contenido' }) {
  return (
    <div role="status" className="glass flex items-center justify-center gap-3 p-8 text-text-muted">
      <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
      <span>{label}…</span>
    </div>
  )
}

export function EmptyState({ title, description }) {
  return (
    <div className="glass flex flex-col items-center gap-2 p-8 text-center">
      <SearchX className="h-8 w-8 text-accent" aria-hidden="true" />
      <p className="font-medium">{title}</p>
      {description && <p className="text-sm text-text-muted">{description}</p>}
    </div>
  )
}

export function ErrorState({ message = 'No pudimos cargar este contenido. Intenta de nuevo más tarde.' }) {
  return (
    <div role="alert" className="glass flex flex-col items-center gap-2 p-8 text-center">
      <TriangleAlert className="h-8 w-8 text-glow-red" aria-hidden="true" />
      <p>{message}</p>
    </div>
  )
}
