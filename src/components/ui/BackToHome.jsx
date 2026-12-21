import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function BackToHome() {
  return (
    <Link to="/" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-accent">
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      Volver al inicio
    </Link>
  )
}
