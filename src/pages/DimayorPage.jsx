import { useAsyncData } from '../hooks/useAsyncData'
import { getDimayor } from '../lib/data'
import BackToHome from '../components/ui/BackToHome'
import GlassCard from '../components/ui/GlassCard'
import SectionTitle from '../components/ui/SectionTitle'
import { PendingBadge } from '../components/ui/DemoBadge'
import { LoadingState, ErrorState } from '../components/ui/StatusViews'

export default function DimayorPage() {
  const { status, data } = useAsyncData(() => getDimayor())

  if (status === 'loading') return <LoadingState label="Cargando DIMAYOR" />
  if (status === 'error') return <ErrorState />

  return (
    <article className="flex flex-col gap-10">
      <BackToHome />

      <header className="flex flex-col gap-3">
        <h1 className="heading text-4xl sm:text-5xl">DIMAYOR</h1>
        <p className="max-w-2xl text-lg text-text-muted">{data.intro}</p>
        {data.pendingVerification && <PendingBadge />}
      </header>

      <section aria-labelledby="functions-title">
        <SectionTitle>
          <span id="functions-title">Su función</span>
        </SectionTitle>
        <ul className="grid gap-3 sm:grid-cols-3">
          {data.functions.map((f) => (
            <GlassCard as="li" key={f} className="text-sm">
              {f}
            </GlassCard>
          ))}
        </ul>
      </section>

      <section aria-labelledby="timeline-title">
        <SectionTitle>
          <span id="timeline-title">Cronología</span>
        </SectionTitle>
        <ol className="flex flex-col gap-3 border-l-2 border-accent/60 pl-5">
          {data.timeline.map((item, index) => (
            <li key={index} className="relative">
              <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full bg-accent" aria-hidden="true" />
              <p className="font-medium text-accent">{item.year}</p>
              <p className="text-text-muted">{item.event}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="structure-title">
        <SectionTitle>
          <span id="structure-title">Estructura organizacional</span>
        </SectionTitle>
        <ul className="grid gap-3 sm:grid-cols-3">
          {data.structure.map((item) => (
            <GlassCard as="li" key={item.role}>
              <p className="font-medium">{item.role}</p>
              <p className="mt-1 text-sm text-text-muted">{item.description}</p>
            </GlassCard>
          ))}
        </ul>
      </section>
    </article>
  )
}
