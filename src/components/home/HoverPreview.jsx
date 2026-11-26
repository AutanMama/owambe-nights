import { useEffect } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'

// A poster that trails the cursor while an event row is hovered (desktop only).
export default function HoverPreview({ event }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 26 })
  const sy = useSpring(y, { stiffness: 220, damping: 26 })

  useEffect(() => {
    function move(e) {
      x.set(e.clientX + 24)
      y.set(e.clientY - 160)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  return (
    <motion.div className="pointer-events-none fixed top-0 left-0 z-30 hidden md:block" style={{ x: sx, y: sy }} aria-hidden>
      <AnimatePresence>
        {event && (
          <motion.img
            key={event.id}
            src={event.image}
            alt=""
            className="h-80 w-64 max-w-none rounded-2xl object-cover shadow-2xl"
            initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            exit={{ opacity: 0, scale: 0.9, rotate: 4 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ position: 'absolute' }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  )
}
