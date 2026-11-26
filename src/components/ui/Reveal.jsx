import { motion } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1]

// Fades and lifts its children the first time they scroll into view.
export default function Reveal({ as = 'div', delay = 0, y = 32, className = '', children }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </Tag>
  )
}
