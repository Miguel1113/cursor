export default function GlassCard({ as: Tag = 'div', interactive = false, className = '', children, ...props }) {
  const interactiveClass = interactive ? 'glass-interactive cursor-pointer' : ''
  return (
    <Tag className={`glass p-4 ${interactiveClass} ${className}`} {...props}>
      {children}
    </Tag>
  )
}
