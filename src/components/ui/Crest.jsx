// Escudo placeholder: monograma con los colores del club.
// Sustituir por el escudo oficial cuando exista permiso de uso.
export default function Crest({ team, size = 'md' }) {
  const sizes = { sm: 'h-8 w-8 text-[11px]', md: 'h-10 w-10 text-xs', lg: 'h-16 w-16 text-lg' }
  const [primary, secondary] = team.colors
  return (
    <div
      role="img"
      aria-label={`Escudo de ${team.name} (placeholder)`}
      className={`${sizes[size]} flex shrink-0 items-center justify-center rounded-full font-semibold ring-1 ring-white/30`}
      style={{ background: primary, color: secondary }}
    >
      {team.monogram}
    </div>
  )
}
