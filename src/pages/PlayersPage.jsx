import { useState } from 'react'
import { ArrowUpRight, Dices } from 'lucide-react'
import { Link } from 'react-router-dom'
import BackToHome from '../components/ui/BackToHome'
import PlayerGallery from '../components/ui/PlayerGallery'
import PlayerProfile from '../components/ui/PlayerProfile'
import { players } from '../data/players'

const gallery = players.flatMap((player) => player.media.map((item) => ({ player, item })))

export default function PlayersPage() {
  const [index, setIndex] = useState(0)
  const { player, item } = gallery[index]

  function selectMedia(entry) {
    setIndex(gallery.findIndex((slide) => slide.item === entry))
  }

  function move(step) {
    setIndex((current) => (current + step + gallery.length) % gallery.length)
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-2">
        <BackToHome />
        <Link to="/registro-club" className="inline-flex items-center gap-1 text-sm text-text-muted hover:text-accent">
          Registrar tu club <ArrowUpRight aria-hidden="true" size={16} />
        </Link>
      </div>

      <header className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-4 lg:grid-cols-[1fr_auto_auto]">
        <h1 className="heading text-[clamp(1.65rem,6.5vw,2.75rem)] leading-none">
          Lobby de jugadores
        </h1>
        <nav aria-label="Elegir futbolista" className="order-last col-span-2 flex gap-1.5 rounded-2xl border border-white/10 bg-ink/70 p-1.5 lg:order-none lg:col-span-1">
          {players.map((option) => (
            <button
              key={option.name}
              type="button"
              aria-pressed={player === option}
              onClick={() => selectMedia(option.media[0])}
              className="flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-transparent p-1.5 text-xs font-semibold text-text-muted hover:text-white aria-pressed:border-accent/60 aria-pressed:bg-accent/10 aria-pressed:text-accent sm:gap-2 sm:px-3 sm:text-sm"
            >
              <span className="relative size-7 shrink-0 overflow-hidden rounded-full sm:size-8">
                <img src={option.media[0].thumbnail} alt="" className="absolute -left-[54%] top-0 w-[240%] max-w-none" />
              </span>
              {option.shortName}
            </button>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => move(1 + Math.floor(Math.random() * (gallery.length - 1)))}
          className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/20 bg-ink/60 px-3 text-sm font-semibold hover:border-accent/60 sm:min-h-12 sm:px-5"
        >
          <Dices aria-hidden="true" className="size-5 text-accent" />
          <span className="max-sm:sr-only">Girar ruleta</span>
        </button>
      </header>

      <section aria-label="Ficha del futbolista" className="grid min-w-0 overflow-hidden rounded-3xl border border-white/15 bg-[#0c111c] shadow-2xl shadow-black/40 lg:grid-cols-[46%_54%]">
        <PlayerGallery player={player} item={item} onSelect={selectMedia} onMove={move} />
        <PlayerProfile player={player} />
      </section>
    </div>
  )
}
