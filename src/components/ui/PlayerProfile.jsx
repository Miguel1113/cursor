import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, CalendarDays, Check, ChevronDown, Flag, MessageCircle, Shirt } from 'lucide-react'
import { WHATSAPP_PHONE } from '../../lib/contact'

gsap.registerPlugin(ScrollTrigger)

function PlayerShield() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 28" className="w-5" fill="none">
      <path d="M12 1.5 22 5v8c0 6-4.8 10.7-10 13.5C6.8 23.7 2 19 2 13V5Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="m12 5 1.7 3.6 4 .6-2.9 2.8.7 3.9-3.5-1.8-3.5 1.8.7-3.9-2.9-2.8 4-.6Z" fill="currentColor" />
      <path d="M7 18h10l-2 2H9Z" fill="#facc15" />
      <path d="M9 20h6l-1.5 1.4h-3Z" fill="#4884ff" />
      <path d="M10.5 21.4h3L12 23Z" fill="#ff565e" />
    </svg>
  )
}

function PositionMap({ band }) {
  const left = band === 'Izquierda'
  return (
    <svg viewBox="0 0 84 116" aria-hidden="true" className="hidden w-[76px] shrink-0 self-center sm:block xl:w-[84px]">
      <rect x="2" y="2" width="80" height="112" rx="4" fill="#ffffff06" />
      <rect x={left ? 3 : 63} y={left ? 59 : 3} width="18" height="54" rx="2" fill="#facc1526" />
      <g fill="none" stroke="#ffffff52" strokeWidth="1.25">
        <rect x="2" y="2" width="80" height="112" rx="4" />
        <path d="M2 58H82M19 2v17h46V2M19 114V97h46v17M31 2v6h22V2M31 114v-6h22v6M34 19q8 9 16 0M34 97q8-9 16 0" />
        <circle cx="42" cy="58" r="11" />
        <circle cx="42" cy="58" r="1" />
      </g>
      <g fill="var(--color-accent)" transform={left ? 'translate(12 84)' : 'translate(72 32)'}>
        <circle r="10" opacity=".22" />
        <circle r="5.5" stroke="#151515" strokeWidth="1.5" />
      </g>
    </svg>
  )
}

function SkillRatings({ player }) {
  return (
    <section aria-labelledby="skills-title" data-ratings>
      <div className="mb-2 flex items-center justify-between gap-2">
        <h3 id="skills-title" className="heading text-xl">Habilidades</h3>
        <span className="text-xs font-medium text-slate-400">Puntaje sobre 100</span>
      </div>
      <dl className="grid grid-cols-2 gap-x-5 gap-y-2.5 sm:gap-x-8">
        {Object.entries(player.ratings).map(([label, score]) => (
          <div key={label} className="relative">
            <dt className="pr-6 text-sm font-medium text-text-muted">{label}</dt>
            <dd>
              <span className="absolute right-0 top-0 font-display text-lg font-semibold leading-5 tabular-nums">{score}</span>
              <svg aria-hidden="true" viewBox="0 0 100 3" preserveAspectRatio="none" className="mt-1 h-1.5 w-full overflow-hidden rounded-sm">
                <rect width="100" height="3" fill="#ffffff1c" />
                <rect data-bar width={score} height="3" fill="var(--color-accent)" />
              </svg>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function contactUrl(message) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`
}

export default function PlayerProfile({ player }) {
  const profile = useRef(null)

  useLayoutEffect(() => {
    const animations = gsap.matchMedia(profile.current)
    animations.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-player-intro]', {
        opacity: 0, y: 8, duration: 0.36, stagger: 0.06, ease: 'power2.out',
        clearProps: 'transform,opacity',
      })
      const ratings = profile.current.querySelector('[data-ratings]')
      gsap.timeline({
        scrollTrigger: { trigger: ratings, start: 'top 94%', once: true },
        defaults: { ease: 'power2.out' },
      })
        .from(ratings, { opacity: 0, y: 8, duration: 0.32, clearProps: 'transform,opacity' })
        .from('[data-bar]', { scaleX: 0, transformOrigin: 'left center', duration: 0.5, stagger: 0.035 }, 0.05)
    })
    return () => animations.revert()
  }, [player])

  return (
    <article ref={profile} aria-labelledby="player-name" className="flex min-w-0 flex-col justify-center gap-4 bg-[radial-gradient(ellipse_at_top_right,#27324755,transparent_65%)] p-5 sm:px-10 sm:py-7 lg:px-8 xl:px-10">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.17em] text-accent">
            <PlayerShield />
            {player.category}
          </p>
          <h2 id="player-name" aria-live="polite" aria-atomic="true" data-player-intro className="heading text-[clamp(1.8rem,8.7vw,3.3rem)] leading-[.98] tracking-[.01em] lg:text-[clamp(2.4rem,4.2vw,3.35rem)]">
            {player.givenNames} <span className="block text-accent">{player.surnames}</span>
          </h2>
        </div>
        <PositionMap band={player.band} />
      </div>

      <dl data-player-intro className="grid grid-cols-[.85fr_1.55fr_1fr] divide-x divide-white/15 border-y border-white/15 py-3">
        {[
          [CalendarDays, 'Edad', player.age ? `${player.age} años` : 'Por confirmar'],
          [Shirt, 'Posición', player.role],
          [Flag, 'Banda', player.band],
        ].map(([Icon, label, value]) => (
          <div key={label} className="pl-2 first:pl-0 sm:pl-5">
            <dt className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-text-muted sm:text-xs">
              <Icon aria-hidden="true" className="size-3.5 text-accent sm:size-4" />{label}
            </dt>
            <dd className="mt-1 font-display text-lg font-semibold leading-tight sm:text-2xl">{value}</dd>
          </div>
        ))}
      </dl>

      <p className="text-[15px] leading-6 text-text-muted">{player.description}</p>
      <SkillRatings player={player} />

      <details className="group border-y border-white/10">
        <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-sm font-medium text-text-muted hover:text-white [&::-webkit-details-marker]:hidden">
          Habilidades del puesto
          <ChevronDown aria-hidden="true" size={17} className="text-accent group-open:rotate-180" />
        </summary>
        <ul className="grid gap-2 pb-4 text-sm sm:grid-cols-2">
          {player.skills.map((skill) => (
            <li key={skill} className="flex items-center gap-1.5">
              <Check aria-hidden="true" className="size-4 shrink-0 text-accent" />{skill}
            </li>
          ))}
        </ul>
      </details>

      <div className="flex flex-wrap items-center gap-3">
        <a href={contactUrl(`Hola, me interesa fichar al jugador ${player.name}. Quisiera recibir más información.`)}
          target="_blank" rel="noopener noreferrer"
          className="flex min-h-12 flex-auto items-center justify-center gap-2 rounded-xl bg-accent px-4 font-semibold text-ink hover:bg-yellow-300">
          <MessageCircle aria-hidden="true" size={19} />
          Fichar este jugador
        </a>
        <a href={contactUrl('Hola, quiero recibir más información sobre el lobby de jugadores y el proceso de fichaje.')}
          target="_blank" rel="noopener noreferrer"
          className="flex min-h-12 flex-auto items-center justify-center gap-2 rounded-xl border border-white/20 px-4 text-sm font-semibold hover:border-accent/60">
          Solicitar información <ArrowUpRight aria-hidden="true" size={17} />
        </a>
      </div>
    </article>
  )
}
