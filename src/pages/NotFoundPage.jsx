import BackToHome from '../components/ui/BackToHome'
import GlassCard from '../components/ui/GlassCard'

export default function NotFoundPage() {
  return (
    <div className="flex flex-col gap-6">
      <BackToHome />
      <GlassCard className="flex flex-col gap-3 p-8">
        <p className="text-sm text-accent">Error 404</p>
        <h1 className="heading text-4xl">Página no encontrada</h1>
        <p className="text-text-muted">La página que buscas no existe o se movió. Puedes volver al inicio o conocer el proyecto.</p>
      </GlassCard>
    </div>
  )
}
