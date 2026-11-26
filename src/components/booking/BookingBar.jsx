import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useBooking } from '../../context/BookingContext'
import { formatPrice } from '../../lib/format'

// Slides up once something is chosen for this event.
export default function BookingBar({ eventId }) {
  const { isFor, lines, total } = useBooking()
  const navigate = useNavigate()
  const visible = isFor(eventId) && lines.length > 0
  const summary = lines.map((l) => (l.quantity > 1 ? `${l.quantity} × ${l.label}` : l.label)).join(' + ')

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-30 p-3 sm:p-5"
          initial={{ y: 120 }}
          animate={{ y: 0 }}
          exit={{ y: 120 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          <div className="mx-auto flex max-w-3xl items-center gap-4 rounded-full border border-line bg-surface/95 py-2 pr-2 pl-6 shadow-2xl backdrop-blur">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-muted">{summary}</p>
              <motion.p key={total} initial={{ y: 6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-lg font-semibold tabular-nums">
                {formatPrice(total)}
              </motion.p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/checkout')}
              className="group flex h-13 items-center gap-2 rounded-full bg-gold px-6 font-semibold text-on-gold"
            >
              Continue
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
