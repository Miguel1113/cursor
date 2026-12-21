export function DemoBadge({ label = 'Datos demostrativos' }) {
  return (
    <span className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-medium text-text-muted">{label}</span>
  )
}

export function PendingBadge() {
  return (
    <span className="rounded-md bg-accent/15 px-2 py-0.5 text-[11px] font-medium text-accent">
      Pendiente de verificación
    </span>
  )
}
