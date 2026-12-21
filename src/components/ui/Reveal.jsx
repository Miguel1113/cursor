import { motion } from 'motion/react'

// Entrada suave al entrar en pantalla. Respeta prefers-reduced-motion
// gracias a MotionConfig reducedMotion="user" en App.jsx.
export default function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
