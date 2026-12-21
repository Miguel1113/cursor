import { MapPin, ShieldQuestion } from 'lucide-react'
import BackToHome from '../components/ui/BackToHome'

export default function PlayersPage() {
  return (
    <div className="flex flex-col gap-8">
      <BackToHome />
      <header className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[.18em] text-accent">Planteles de la Liga</p>
        <h1 className="heading mt-2 text-4xl sm:text-5xl">Futbolistas</h1>
        <p className="mt-3 text-lg leading-7 text-text-muted">
          Aquí publicaremos los jugadores confirmados, su selección y el club donde juegan actualmente cuando la organización anuncie oficialmente los planteles.
        </p>
      </header>

      <section aria-labelledby="roster-status" className="glass max-w-3xl p-6 sm:p-8">
        <ShieldQuestion className="h-8 w-8 text-accent" aria-hidden="true" />
        <h2 id="roster-status" className="heading mt-4 text-2xl">Plantillas aún no anunciadas</h2>
        <p className="mt-3 leading-7 text-text-muted">
          La inauguración de la Liga está proyectada para el 3 de marzo de 2027 y la información compartida no incluye nombres de futbolistas, selecciones confirmadas ni clubes actuales. Para evitar publicar datos incorrectos, todavía no presentamos una lista de jugadores.
        </p>
        <p className="mt-4 flex items-start gap-2 text-sm leading-6 text-text-muted">
          <MapPin className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          Cuando se anuncien, cada ficha indicará el nombre del jugador, la selección a la que pertenece y su club actual, con la fecha de verificación.
        </p>
      </section>
    </div>
  )
}
