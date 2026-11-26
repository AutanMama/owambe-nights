import { motion } from 'framer-motion'

// One short burst of gold paper when the ticket arrives.
const PIECES = Array.from({ length: 28 }, (_, i) => {
  const angle = (i / 28) * Math.PI * 2
  const distance = 160 + ((i * 37) % 120)
  return {
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance - 80,
    rotate: (i * 47) % 360,
    delay: (i % 5) * 0.03,
    wide: i % 3 === 0,
  }
})

export default function Confetti() {
  return (
    <div className="pointer-events-none absolute top-1/3 left-1/2 z-10" aria-hidden>
      {PIECES.map((p, i) => (
        <motion.span
          key={i}
          className={`absolute block rounded-[1px] ${p.wide ? 'h-2 w-3.5' : 'h-3.5 w-1.5'} ${i % 4 === 0 ? 'bg-ink' : 'bg-gold'}`}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 0.6 }}
          animate={{ x: p.x, y: [0, p.y, p.y + 220], opacity: [1, 1, 0], rotate: p.rotate + 360, scale: 1 }}
          transition={{ duration: 1.8, ease: 'easeOut', delay: 0.5 + p.delay, times: [0, 0.4, 1] }}
        />
      ))}
    </div>
  )
}
