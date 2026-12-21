// Fondo de tribuna nocturna (variante B aprobada). Es ilustrativo:
// no usa fotografías, así que no requiere licencias. Se puede sustituir por una imagen licenciada.
export default function TribuneBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 12% 8%, rgba(250,204,21,.35), transparent 40%), radial-gradient(circle at 92% 30%, rgba(37,99,235,.35), transparent 45%), radial-gradient(circle at 40% 95%, rgba(220,38,38,.3), transparent 45%)',
        }}
      />
      <span className="stripe motion-safe:animate-drift absolute -left-[10%] right-[-10%] top-[6%] h-24 -rotate-12 bg-accent opacity-60 blur-3xl" />
      <span className="stripe motion-safe:animate-drift absolute -left-[10%] right-[-10%] top-[48%] h-24 rotate-6 bg-glow-blue opacity-60 blur-3xl" />
      <span className="stripe motion-safe:animate-drift absolute -left-[10%] right-[-10%] bottom-[4%] h-24 -rotate-6 bg-glow-red opacity-60 blur-3xl" />
    </div>
  )
}
