export default function SectionTitle({ children, action }) {
  return (
    <div className="mb-3 flex items-baseline justify-between gap-4">
      <h2 className="heading text-2xl">{children}</h2>
      {action}
    </div>
  )
}
