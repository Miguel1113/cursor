import { useState } from 'react'
import { ArrowDown, ArrowRight, BriefcaseBusiness, CalendarDays, MapPinned, Wallet } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAsyncData } from '../hooks/useAsyncData'
import { getNews } from '../lib/data'
import NewsCard from '../components/ui/NewsCard'
import MatchCard from '../components/ui/MatchCard'
import { LoadingState, EmptyState } from '../components/ui/StatusViews'
import { useLiveMatches } from '../hooks/useLiveMatches'
import { publicUrl } from '../lib/publicUrl'

const highlights = [
  { icon: CalendarDays, value: '3 de marzo de 2027', label: 'Inauguración proyectada' },
  { icon: Wallet, value: '$1.000 millones', label: 'Capital de apertura proyectado' },
  { icon: MapPinned, value: 'Más de 20', label: 'Selecciones en proyección' },
  { icon: BriefcaseBusiness, value: 'Más de 300', label: 'Empleos directos e indirectos proyectados' },
]

const playerSlides = [
  { src: publicUrl('/jugadores/foto-principal.jpeg'), alt: 'Futbolista destacado de la Liga Nacional' },
]

const pillars = [
  {
    number: '01',
    image: publicUrl('/images/liga-nacional/formacion.jpg'),
    alt: 'Jugadores disputan un torneo juvenil en una cancha colombiana',
    title: 'Formación',
    description: 'Entrenadores especializados, preparación física y acompañamiento deportivo organizado.',
  },
  {
    number: '02',
    image: publicUrl('/images/liga-nacional/competencia.jpg'),
    alt: 'Un partido de fútbol reúne a jugadores y espectadores',
    title: 'Competencia',
    description: 'Encuentros regionales y nacionales dentro de una estructura organizada de selecciones.',
  },
  {
    number: '03',
    image: publicUrl('/images/liga-nacional/visibilidad.jpg'),
    alt: 'Equipo de análisis deportivo conecta clubes y futbolistas',
    title: 'Visibilidad',
    description: 'Procesos de evaluación y canales de posicionamiento para que los jugadores sean vistos.',
  },
]

export default function HomePage() {
  const { status, data } = useAsyncData(() => getNews())
  const { matches, source, error: matchesError } = useLiveMatches()
  const [activePlayer, setActivePlayer] = useState(0)


  if (status === 'loading') return <LoadingState label="Cargando portada" />
  if (status === 'error') return <EmptyState title="No pudimos cargar la información" />

  const tickerMatches = matches
    .filter((match) => match.competition !== 'copa-betplay')
    .sort((first, second) => Date.parse(first.date) - Date.parse(second.date))
    .slice(0, 8)

  return (
    <div className="flex flex-col gap-14 sm:gap-20">
      <section className="min-w-0">
        <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.16em] text-text-muted">
              <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${source === 'live' ? 'bg-mint' : 'bg-rose-500'}`} />
              Fútbol colombiano · {source === 'live' ? 'datos de ESPN' : 'calendario'}
            </p>
          </div>
          <p className="text-[10px] font-semibold uppercase tracking-[.12em] text-text-muted">
            {source === 'live' ? 'Actualizado automáticamente' : 'Calendario de demostración'}
          </p>
        </div>
        {matchesError && (
          <p role="status" className="mb-3 rounded-lg border border-amber-300/20 bg-amber-300/[.06] px-4 py-2 text-sm text-text-muted">
            No se pudo actualizar la API; se muestran partidos de ejemplo.
          </p>
        )}
        {tickerMatches.length > 0 ? (
          <div className="match-ticker scroll-fade flex gap-2 overflow-x-auto pb-2">
            {tickerMatches.map((match) => <MatchCard key={match.id} match={match} compact />)}
          </div>
        ) : (
          <p className="rounded-lg border border-white/10 bg-white/[.03] px-4 py-3 text-sm text-text-muted">
            No hay partidos disponibles por ahora.
          </p>
        )}
      </section>

      <section
        aria-labelledby="hero-title"
        className="relative isolate overflow-hidden rounded-3xl border border-white/10 bg-[#090a0d] shadow-2xl shadow-black/40"
      >
        <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-32 -z-10 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 left-1/4 -z-10 h-96 w-96 rounded-full bg-amber-700/15 blur-3xl" />
        <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.2fr_.8fr] lg:gap-12 lg:p-14">
          <div className="flex flex-col items-start">
            <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[.16em] text-accent">
              Una nueva oportunidad para Colombia
            </span>
            <h1 id="hero-title" className="heading mt-5 text-5xl leading-[.94] sm:text-6xl lg:text-7xl">
              El talento <span className="text-accent">tiene un lugar.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-text-muted">
              Una plataforma nacional para identificar, formar y proyectar futbolistas colombianos, conectando el talento de nuestros territorios con nuevas oportunidades.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/registro-club" className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 font-semibold text-ink transition-colors hover:bg-accent-strong">
                ¿Interesado en registrar tu club? <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/noticias" className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 font-medium transition-colors hover:border-accent/60 hover:bg-white/10">
                Ver noticias
              </Link>
            </div>
            <a href="#proyecciones" className="mt-7 inline-flex items-center gap-2 text-sm text-text-muted hover:text-accent">
              Explorar la iniciativa <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <div className="mx-auto w-full max-w-sm">
            <Link
              to="/futbolistas"
              aria-label="Ver perfil y videos del futbolista"
              className="group relative block overflow-hidden rounded-3xl border border-accent/20 bg-black/30 shadow-[0_24px_60px_rgba(0,0,0,.38)]"
            >
              {playerSlides.map((slide, index) => (
                <img
                  key={slide.src}
                  src={slide.src}
                  alt={slide.alt}
                  className={`h-auto max-h-[520px] w-full object-contain transition-all duration-700 ${index === activePlayer ? 'opacity-100' : 'absolute inset-0 opacity-0'}`}
                />
              ))}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/75 to-transparent px-5 pb-5 pt-20">
                <p className="text-xs font-semibold uppercase tracking-[.18em] text-accent">Talento colombiano</p>
                <p className="heading mt-1 text-2xl text-white">Conoce a los futbolistas</p>
              </div>
            </Link>
            <div className="mt-3 flex justify-center gap-1.5" aria-label="Seleccionar imagen de futbolista">
              {playerSlides.map((slide, index) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setActivePlayer(index)}
                  aria-label={`Mostrar futbolista ${index + 1}`}
                  aria-current={index === activePlayer}
                  className={`h-1.5 rounded-full transition-all ${index === activePlayer ? 'w-7 bg-accent' : 'w-1.5 bg-white/25 hover:bg-white/50'}`}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 bg-white/[.03] px-6 py-4 text-center text-sm text-text-muted sm:px-10">
          Inauguración oficial proyectada para el <strong className="text-text">3 de marzo de 2027</strong>
        </div>
      </section>

      <section id="proyecciones" aria-labelledby="projections-title" className="scroll-mt-24">
        <div className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-accent">La iniciativa en cifras</p>
          <h2 id="projections-title" className="heading mt-2 text-3xl sm:text-4xl">Una visión nacional, paso a paso</h2>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({ icon: Icon, value, label }) => (
            <li key={label} className="glass p-5">
              <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
              <p className="heading mt-4 text-2xl">{value}</p>
              <p className="mt-1 text-sm leading-6 text-text-muted">{label}</p>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs leading-5 text-text-muted">
          Cifras y fechas corresponden a proyecciones compartidas para el proyecto; no representan resultados alcanzados ni garantizados.
        </p>
      </section>

      <section aria-labelledby="mission-title" className="grid gap-6 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-accent">Nuestra razón de ser</p>
          <h2 id="mission-title" className="heading mt-2 text-3xl sm:text-4xl">Que la oportunidad no dependa de dónde naciste.</h2>
        </div>
        <div className="glass p-6 sm:p-8">
          <p className="leading-7 text-text-muted">
            En pueblos y municipios de Colombia hay jóvenes con talento, disciplina y pasión que no siempre han tenido acceso a formación, acompañamiento o escenarios para mostrar lo que pueden hacer. La Liga busca construir una red deportiva para identificar, formar, acompañar y proyectar ese talento.
          </p>
          <Link to="/proyecto#oportunidades" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
            Lee nuestra misión <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section aria-labelledby="pillars-title">
        <div className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-accent">Una estructura para crecer</p>
          <h2 id="pillars-title" className="heading mt-2 text-3xl sm:text-4xl">Formación, competencia y visibilidad</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar) => (
            <article key={pillar.number} className="glass overflow-hidden p-4 sm:p-5">
              <span className="font-display text-sm font-bold tracking-widest text-accent">{pillar.number}</span>
              <img
                src={pillar.image}
                alt={pillar.alt}
                loading="lazy"
                className="mt-4 aspect-[16/9] w-full rounded-lg border border-white/10 object-cover"
              />
              <h3 className="heading mt-4 text-2xl">{pillar.title}</h3>
              <p className="mt-2 text-base leading-7 text-text-muted">{pillar.description}</p>
            </article>
          ))}
        </div>
      </section>

      {source !== 'live' && (
        <section aria-labelledby="live-matches-title">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.18em] text-accent">Resultados y marcadores</p>
              <h2 id="live-matches-title" className="heading mt-2 text-3xl sm:text-4xl">Partidos de Colombia</h2>
            </div>
            <span className="text-xs text-text-muted">Vista de demostración</span>
          </div>
          {matchesError && (
            <p role="status" className="mb-3 rounded-lg border border-amber-300/20 bg-amber-300/[.06] px-4 py-2 text-sm text-text-muted">
              No se pudo actualizar el marcador en vivo. Mostrando los datos de demostración.
            </p>
          )}
          <div className="scroll-fade flex gap-3 overflow-x-auto pb-3">
            {matches.slice(0, 6).map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="news-title">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-accent">Comunicados e iniciativa</p>
            <h2 id="news-title" className="heading mt-2 text-3xl sm:text-4xl">Noticias</h2>
          </div>
          <Link to="/noticias" className="shrink-0 text-sm font-medium text-accent hover:underline">Todas las noticias</Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {data.slice(0, 3).map((article) => <NewsCard key={article.id} article={article} />)}
        </div>
      </section>

      <section aria-labelledby="players-title" className="rounded-3xl border border-accent/20 bg-accent/[.06] p-6 sm:p-9">
        <p className="text-xs font-semibold uppercase tracking-[.18em] text-accent">Planteles</p>
        <div className="mt-2 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 id="players-title" className="heading text-3xl">Los futbolistas serán el corazón de esta historia.</h2>
            <p className="mt-3 leading-7 text-text-muted">
              Los nombres, equipos y clubes actuales de los jugadores se publicarán cuando la organización confirme oficialmente sus planteles. Por ahora, no hay una nómina oficial anunciada.
            </p>
          </div>
          <Link to="/futbolistas" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-accent hover:underline">
            Estado de los planteles <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}
