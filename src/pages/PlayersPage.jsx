import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { BadgeCheck, ChevronLeft, ChevronRight, Dices, MapPin, MessageCircle, Play, Shield, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import BackToHome from '../components/ui/BackToHome'
import { publicUrl } from '../lib/publicUrl'
import { WHATSAPP_PHONE } from '../lib/contact'

const players = [
  {
    name: 'Bayron Alejandro López Virguez',
    role: 'Lateral izquierdo',
    age: 17,
    category: 'Jugador juvenil',
    band: 'Banda izquierda',
    description: 'Perfil de lateral por banda: ofrece amplitud en la izquierda, puede apoyar la salida del equipo y alternar la proyección ofensiva con la cobertura defensiva.',
    positionLabel: 'Lateral',
    bandLabel: 'Izquierda',
    photos: [
      { title: 'Foto principal', src: publicUrl('/jugadores/foto-principal.jpeg') },
      { title: 'Con el trofeo', src: publicUrl('/jugadores/bayron-alejandro-lopez-virguez-foto-2.png') },
      { title: 'En acción', src: publicUrl('/jugadores/bayron-alejandro-lopez-virguez-foto-3.png') },
    ],
    videos: [
      { title: 'Video 1', src: publicUrl('/jugadores/bayron-alejandro-lopez-virguez-video-1.mp4') },
      { title: 'Video 2', src: publicUrl('/jugadores/bayron-alejandro-lopez-virguez-video-2.mp4') },
    ],
    skills: [
      'Recorridos por la banda',
      'Apoyo en salida',
      'Cobertura defensiva',
      'Proyección al ataque',
      'Centros desde la izquierda',
      'Asociación en corto',
    ],
  },
  {
    name: 'Kevin Camberos',
    role: 'Extremo derecho',
    age: 17,
    category: 'Jugador juvenil',
    band: 'Banda derecha',
    description: 'Extremo derecho con velocidad y capacidad para desequilibrar por la banda derecha, generar opciones de ataque y asociarse con el equipo.',
    positionLabel: 'Extremo',
    bandLabel: 'Derecha',
    photos: [
      { title: 'Foto principal', src: publicUrl('/jugadores/kevin-camberos-foto-principal.jpeg') },
      { title: 'Foto 2', src: publicUrl('/jugadores/kevin-camberos-foto-2.jpeg') },
    ],
    videos: [
      { title: 'Video 1', src: publicUrl('/jugadores/kevin-camberos-video-1.mp4') },
      { title: 'Video 2', src: publicUrl('/jugadores/kevin-camberos-video-2.mp4') },
    ],
    skills: [
      'Desborde por banda',
      'Velocidad',
      'Centros',
      'Presión ofensiva',
      'Asociación en corto',
      'Desequilibrio individual',
    ],
  },
]

const media = players.flatMap((player) => [
  ...player.photos.map((photo, index) => ({ ...photo, type: 'photo', number: index + 1, player })),
  ...player.videos.map((video, index) => ({ ...video, type: 'video', number: index + 1, player })),
])

export default function PlayersPage() {
  const [activeMedia, setActiveMedia] = useState(0)
  const [direction, setDirection] = useState(1)
  const [spinning, setSpinning] = useState(false)
  const currentMedia = media[activeMedia]
  const player = currentMedia.player
  const playerInterestUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
    `Hola, me interesa fichar al jugador ${player.name}. Quisiera recibir más información.`,
  )}`
  const moreInformationUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
    'Hola, quiero recibir más información sobre el lobby de jugadores y el proceso de fichaje.',
  )}`

  const move = (step) => {
    setDirection(step)
    setActiveMedia((current) => (current + step + media.length) % media.length)
  }

  useEffect(() => {
    if (spinning) return undefined

    const photoIndexes = media
      .map((item, index) => item.type === 'photo' ? index : -1)
      .filter((index) => index >= 0)

    const timer = window.setInterval(() => {
      setDirection(1)
      setActiveMedia((current) => {
        const position = photoIndexes.indexOf(current)
        return position >= 0
          ? photoIndexes[(position + 1) % photoIndexes.length]
          : photoIndexes[0]
      })
    }, 3000)

    return () => window.clearInterval(timer)
  }, [spinning])

  useEffect(() => {
    if (!spinning) return undefined

    let remaining = media.length * 4 + 1 + Math.floor(Math.random() * (media.length - 1))
    const timer = window.setInterval(() => {
      remaining -= 1
      setDirection(1)
      setActiveMedia((current) => (current + 1) % media.length)
      if (remaining === 0) setSpinning(false)
    }, 75)

    return () => window.clearInterval(timer)
  }, [spinning])

  return (
    <div className="flex flex-col gap-6">
      <BackToHome />

      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-accent">
            <Sparkles className="h-4 w-4" /> Talento destacado
          </p>
          <h1 className="heading mt-2 text-4xl sm:text-5xl">Lobby de jugadores</h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-text-muted">
            Bienvenido. Aquí encontrarás futbolistas disponibles para fichar por tu club profesional. Si te interesa un jugador, continúa con el proceso de selección o contáctanos para conocer todos los detalles.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSpinning(true)}
          disabled={spinning}
          className="group flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-black uppercase tracking-wider text-ink shadow-[0_12px_35px_rgba(250,204,21,.24)] transition hover:scale-[1.03] disabled:cursor-wait disabled:opacity-70"
        >
          <Dices className={`h-5 w-5 ${spinning ? 'animate-spin' : 'group-hover:rotate-12'}`} />
          {spinning ? 'Girando...' : 'Girar ruleta'}
        </button>
      </header>

      <section aria-label="Acciones para clubes" className="grid gap-3 sm:grid-cols-3">
        <a
          href={playerInterestUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-24 items-center gap-3 rounded-2xl border border-accent/30 bg-accent/10 p-5 text-sm font-semibold text-white transition hover:border-accent hover:bg-accent/15"
        >
          <MessageCircle className="h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
          <span>
            <strong className="heading block text-lg">Fichar este jugador</strong>
            <span className="mt-1 block font-normal text-text-muted">Iniciar conversación por WhatsApp</span>
          </span>
        </a>
        <a
          href={moreInformationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-24 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm font-semibold text-white transition hover:border-accent/50 hover:bg-white/[0.06]"
        >
          <MessageCircle className="h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
          <span>
            <strong className="heading block text-lg">Solicitar información</strong>
            <span className="mt-1 block font-normal text-text-muted">Hablar con el equipo por WhatsApp</span>
          </span>
        </a>
        <Link
          to="/registro-club"
          className="flex min-h-24 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm font-semibold text-white transition hover:border-accent/50 hover:bg-white/[0.06]"
        >
          <Shield className="h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
          <span>
            <strong className="heading block text-lg">Registrar tu club</strong>
            <span className="mt-1 block font-normal text-text-muted">Completar el formulario oficial</span>
          </span>
        </Link>
      </section>

      <section className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#09101d] shadow-[0_30px_80px_rgba(0,0,0,.42)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(250,204,21,.16),transparent_28%),linear-gradient(135deg,rgba(37,99,235,.12),transparent_48%,rgba(220,38,38,.10))]" />

        <div className="relative grid min-h-[560px] lg:grid-cols-[1.05fr_.95fr]">
          <div className="relative min-h-[410px] overflow-hidden bg-black/30 lg:min-h-[560px]">
            <div className="absolute inset-y-0 right-0 z-20 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
            <div className="absolute left-5 top-5 z-20 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
              {currentMedia.type === 'video' ? 'Video' : 'Foto'} · {activeMedia + 1} / {media.length}
            </div>
            <motion.div
              key={currentMedia.src}
              initial={{ opacity: 0, x: direction * 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
            >
              {currentMedia.type === 'video' ? (
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={player.photos[0].src}
                  aria-label={`${currentMedia.title} de ${player.name}`}
                  className="h-full w-full object-contain"
                >
                      <source src={currentMedia.src} type="video/mp4" />
                  Tu navegador no puede reproducir este video.
                </video>
              ) : (
                <img
                  src={currentMedia.src}
                  alt={`${currentMedia.title} de ${player.name}`}
                  className="h-full w-full object-cover object-top"
                />
              )}
            </motion.div>
            <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#09101d]/80 via-transparent to-transparent" />
            {currentMedia.type === 'photo' && (
              <div className="absolute bottom-5 left-5 z-20 rounded-full border border-accent/50 bg-black/45 px-4 py-2 text-sm font-bold backdrop-blur-md">
                {currentMedia.title}
              </div>
            )}
            <button
              type="button"
              onClick={() => move(-1)}
              disabled={spinning}
              aria-label="Elemento anterior"
              className="absolute left-4 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur-md transition hover:border-accent hover:text-accent disabled:opacity-50"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              disabled={spinning}
              aria-label="Elemento siguiente"
              className="absolute right-4 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur-md transition hover:border-accent hover:text-accent disabled:opacity-50"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <motion.article
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="relative flex flex-col justify-center px-6 py-8 sm:px-10 lg:px-12"
          >
            <span className="mb-5 w-fit rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-bold uppercase tracking-widest text-text-muted">
              {player.category}
            </span>

            <h2 className="heading text-4xl sm:text-5xl">{player.name}</h2>
            <div className="mt-3 flex flex-wrap gap-3 text-sm text-text-muted">
              <span className="flex items-center gap-1.5">
                <BadgeCheck className="h-4 w-4 text-accent" />
                {player.age ? `${player.age} años` : 'Edad por confirmar'}
              </span>
              <span className="flex items-center gap-1.5">
                <Shield className="h-4 w-4 text-accent" />
                {player.role}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-accent" />
                {player.band}
              </span>
            </div>

            <p className="mt-6 max-w-xl leading-7 text-text-muted">
              {player.description}
            </p>

            <div className="mt-7 border-t border-white/10 pt-5">
              <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-text-muted">
                Habilidades del puesto
              </h3>
              <ul className="flex flex-wrap gap-2">
                {player.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-accent/20 bg-accent/10 px-3 py-2 text-xs font-semibold text-white"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
              {[
                [player.age ?? 'Por confirmar', 'Edad'],
                [player.positionLabel, 'Posición'],
                [player.bandLabel, 'Banda'],
              ].map(([value, label]) => (
                <div key={label} className="bg-[#0c1524] px-3 py-5 text-center">
                  <strong className="heading block text-xl text-white sm:text-2xl">{value}</strong>
                  <span className="mt-1 block text-[11px] font-bold uppercase tracking-wider text-text-muted">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </motion.article>
        </div>
      </section>

      <nav aria-label="Seleccionar foto o video" className="match-ticker flex gap-3 overflow-x-auto pb-3">
        {media.map((item, index) => (
          <button
            type="button"
            key={item.src}
            onClick={() => {
              if (!spinning) {
                setDirection(index > activeMedia ? 1 : -1)
                setActiveMedia(index)
              }
            }}
            disabled={spinning}
            aria-current={index === activeMedia}
            className={`group flex min-w-[190px] items-center gap-3 rounded-2xl border p-2 text-left transition ${
              index === activeMedia ? 'border-accent bg-accent/10' : 'border-white/10 bg-white/[0.03] hover:border-white/25'
            }`}
          >
            <span className="relative block shrink-0">
              <img
                src={item.type === 'video' ? item.player.photos[0].src : item.src}
                alt=""
                className="h-16 w-14 rounded-xl object-cover object-top"
              />
              {item.type === 'video' && (
                <span className="absolute inset-0 grid place-items-center rounded-xl bg-black/35 text-white">
                  <Play className="h-5 w-5 fill-current" />
                </span>
              )}
            </span>
            <span>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-accent">
                {item.type === 'video' ? 'Video' : 'Foto'} {item.number}
              </span>
              <span className="heading block text-base">{item.title}</span>
            </span>
          </button>
        ))}
      </nav>
    </div>
  )
}
