import { ChevronLeft, ChevronRight, Image as ImageIcon, Play } from 'lucide-react'

export default function PlayerGallery({ player, item, onSelect, onMove }) {
  const arrowStyle = 'grid h-11 w-9 shrink-0 place-items-center rounded-lg text-white hover:bg-white/10 hover:text-accent sm:w-11'

  return (
    <div className="flex min-w-0 flex-col bg-[#060911] lg:border-r lg:border-white/10">
      <figure className="flex flex-1 flex-col">
        <div className="relative mx-auto aspect-[11/12] max-h-[70svh] w-full flex-1 basis-auto overflow-hidden lg:max-h-none">
          {/* Un fondo suave rellena los márgenes de las fotos con otra proporción. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-center opacity-30 blur-xl"
            style={{ backgroundImage: `url("${item.thumbnail}")` }}
          />
          {item.video ? (
            <video
              key={item.file}
              src={item.video}
              poster={item.image}
              aria-label={`${item.title} de ${player.name}`}
              controls
              playsInline
              preload="metadata"
              className="absolute inset-0 h-full w-full object-contain"
            >
              Tu navegador no puede reproducir este video.
            </video>
          ) : (
            <img
              key={item.file}
              src={item.image}
              alt={`${item.title} de ${player.name}`}
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-contain"
            />
          )}
        </div>
        <figcaption aria-live="polite" aria-atomic="true" className="flex items-center justify-between gap-2 px-4 pt-3 text-sm font-medium sm:px-6">
          <span className="flex items-center gap-2">
            {item.video ? <Play size={15} aria-hidden="true" className="text-accent" /> : <ImageIcon size={16} aria-hidden="true" className="text-accent" />}
            {item.video ? 'Video de juego' : item.title}
          </span>
          <span className="text-xs tabular-nums text-text-muted">
            {item.type} {item.number} de {item.total}
          </span>
        </figcaption>
      </figure>

      <nav aria-label={`Galería de ${player.name}`} className="flex items-center gap-1 px-1 pb-4 pt-3 sm:gap-3 sm:px-3">
        <button type="button" aria-label="Elemento anterior" onClick={() => onMove(-1)} className={arrowStyle}>
          <ChevronLeft aria-hidden="true" size={22} />
        </button>
        <div className="flex min-w-0 flex-1 justify-center gap-1.5 sm:gap-2.5">
          {player.media.map((entry) => (
            <button
              type="button"
              key={entry.file}
              onClick={() => onSelect(entry)}
              aria-label={`${entry.title} de ${player.name}`}
              aria-current={entry === item ? 'true' : undefined}
              className="relative h-12 min-w-0 max-w-20 flex-1 overflow-hidden rounded-lg border-2 border-transparent opacity-70 hover:opacity-100 aria-current:border-accent aria-current:opacity-100 sm:h-14"
            >
              <img src={entry.thumbnail} alt="" className="h-full w-full object-cover object-[center_32%]" />
              {entry.video && (
                <span className="absolute inset-0 grid place-items-center bg-black/30">
                  <Play aria-hidden="true" className="size-4 fill-white drop-shadow-md" />
                </span>
              )}
            </button>
          ))}
        </div>
        <button type="button" aria-label="Elemento siguiente" onClick={() => onMove(1)} className={arrowStyle}>
          <ChevronRight aria-hidden="true" size={22} />
        </button>
      </nav>
    </div>
  )
}
