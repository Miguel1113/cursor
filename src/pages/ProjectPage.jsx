import { ArrowRight, BriefcaseBusiness, Building2, CalendarDays, CircleDollarSign, MapPinned, Trophy } from 'lucide-react'
import { Link } from 'react-router-dom'
import BackToHome from '../components/ui/BackToHome'

const opportunities = [
  'Directores técnicos, asistentes y preparadores físicos',
  'Coordinación administrativa, logística y operación deportiva',
  'Comunicadores, diseñadores y productores audiovisuales',
  'Mercadeo, posicionamiento digital y servicios profesionales',
  'Transporte, alojamiento, comercio local y emprendimientos',
]

const localEconomy = [
  'Hoteles y establecimientos de alojamiento',
  'Restaurantes, comercios y supermercados',
  'Transporte local e intermunicipal',
  'Emprendimientos, logística y producción de eventos',
  'Turismo, recreación y servicios deportivos',
]

export default function ProjectPage() {
  return (
    <article className="flex flex-col gap-12 sm:gap-16">
      <BackToHome />
      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[.18em] text-accent">Una nueva oportunidad para el fútbol</p>
        <h1 className="heading mt-3 text-5xl leading-tight sm:text-6xl">Una nueva oportunidad para Colombia.</h1>
        <p className="mt-5 text-lg leading-8 text-text-muted">
          La Liga Nacional de Futbolistas Colombianos plantea crear una plataforma nacional para identificar, formar, acompañar y proyectar futbolistas de los municipios y regiones del país.
        </p>
      </header>

      <section id="oportunidades" aria-labelledby="mission-heading" className="scroll-mt-24 grid gap-6 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-accent">La misión</p>
          <h2 id="mission-heading" className="heading mt-2 text-3xl">El talento no debería depender del lugar de nacimiento.</h2>
        </div>
        <div className="glass p-6 leading-7 text-text-muted">
          <p>
            En Colombia hay jóvenes con talento, disciplina y pasión que no siempre han tenido acceso a formación profesional, entrenadores especializados, acompañamiento deportivo o escenarios para demostrar sus capacidades.
          </p>
          <p className="mt-4">
            La propuesta busca conectar ese talento con procesos organizados de entrenamiento, competencia, evaluación y proyección, creando espacios donde antes había barreras.
          </p>
        </div>
      </section>

      <section aria-labelledby="launch-heading" className="grid gap-3 sm:grid-cols-2">
        <div className="glass p-6">
          <CalendarDays className="h-6 w-6 text-accent" aria-hidden="true" />
          <p className="mt-4 text-sm text-text-muted">Inauguración oficial proyectada</p>
          <h2 id="launch-heading" className="heading mt-1 text-3xl">3 de marzo de 2027</h2>
        </div>
        <div className="glass p-6">
          <CircleDollarSign className="h-6 w-6 text-accent" aria-hidden="true" />
          <p className="mt-4 text-sm text-text-muted">Capital de apertura informado por el proyecto</p>
          <h2 className="heading mt-1 text-3xl">$1.000.000.000 COP</h2>
        </div>
        <div className="glass p-6">
          <MapPinned className="h-6 w-6 text-accent" aria-hidden="true" />
          <p className="mt-4 text-sm text-text-muted">Objetivo inicial</p>
          <h2 className="heading mt-1 text-3xl">Más de 20 selecciones</h2>
          <p className="mt-2 text-sm leading-6 text-text-muted">Fundación y consolidación proyectada en pueblos y municipios del país.</p>
        </div>
        <div className="glass p-6">
          <BriefcaseBusiness className="h-6 w-6 text-accent" aria-hidden="true" />
          <p className="mt-4 text-sm text-text-muted">Impacto laboral proyectado</p>
          <h2 className="heading mt-1 text-3xl">Más de 300 empleos</h2>
          <p className="mt-2 text-sm leading-6 text-text-muted">Oportunidades directas e indirectas relacionadas con las actividades deportivas y regionales.</p>
        </div>
      </section>

      <section aria-labelledby="affiliation-heading" className="rounded-3xl border border-accent/25 bg-accent/[.06] p-6 sm:p-9">
        <div className="flex items-start gap-4">
          <Trophy className="mt-1 h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-accent">Vinculación institucional</p>
            <h2 id="affiliation-heading" className="heading mt-2 text-3xl">Selecciones y clubes</h2>
            <p className="mt-3 max-w-3xl leading-7 text-text-muted">
              La información compartida por el proyecto establece un valor de inscripción de <strong className="text-text">$50.000.000 COP</strong> por selección o club. También plantea acompañamiento para la gestión de recursos, el posicionamiento digital, el fortalecimiento de imagen y la estructuración de cada equipo vinculado.
            </p>
            <p className="mt-3 text-sm leading-6 text-text-muted">
              El valor, los requisitos, los servicios incluidos y las condiciones deben confirmarse directamente con la organización antes de cualquier pago o decisión de vinculación.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="economy-heading" className="grid gap-6 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-accent">Deporte y territorio</p>
          <h2 id="economy-heading" className="heading mt-2 text-3xl">El fútbol también conecta economías.</h2>
          <p className="mt-4 leading-7 text-text-muted">
            La iniciativa propone que los encuentros deportivos ayuden a conectar municipios y activen la economía local al recibir jugadores, delegaciones y visitantes.
          </p>
        </div>
        <ul className="grid gap-2 sm:grid-cols-2">
          {localEconomy.map((item) => (
            <li key={item} className="glass flex items-start gap-3 p-4 text-sm leading-6 text-text-muted">
              <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />{item}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="jobs-heading" className="glass p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <BriefcaseBusiness className="h-5 w-5 text-accent" aria-hidden="true" />
          <h2 id="jobs-heading" className="heading text-2xl">Oportunidades laborales contempladas</h2>
        </div>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {opportunities.map((item) => <li key={item} className="border-l-2 border-accent/60 pl-3 text-sm leading-6 text-text-muted">{item}</li>)}
        </ul>
      </section>

      <section aria-labelledby="promise-heading" className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[.18em] text-accent">El compromiso</p>
        <h2 id="promise-heading" className="heading mt-2 text-3xl">No prometemos un contrato profesional. Sí creemos en la oportunidad de intentarlo.</h2>
        <p className="mt-4 leading-7 text-text-muted">
          La meta es generar mejores condiciones para que los jugadores sean observados, acompañados y evaluados dentro de una estructura deportiva. La proyección de la Liga es nacional: conectar comunidades, fortalecer el fútbol regional y abrir caminos para nuevas generaciones.
        </p>
        <Link to="/futbolistas" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
          Consulta el estado de los planteles <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>

      <p className="border-t border-white/10 pt-5 text-xs leading-5 text-text-muted">
        Las cifras, fechas, metas y condiciones de esta página reflejan información compartida para la propuesta de la Liga. Son proyecciones y no deben interpretarse como resultados ya alcanzados, empleos garantizados o condiciones contractuales verificadas.
      </p>
    </article>
  )
}
