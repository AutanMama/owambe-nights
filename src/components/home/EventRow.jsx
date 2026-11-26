import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Photo from '../ui/Photo'
import { dateParts, formatPrice, priceFrom } from '../../lib/format'

export default function EventRow({ event, onHover }) {
  const d = dateParts(event.date)
  const lowStock = event.tickets.some((t) => t.left > 0 && t.left < 20)

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="border-b border-line"
    >
      <Link
        to={`/events/${event.id}`}
        onMouseEnter={() => onHover(event)}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover(event)}
        onBlur={() => onHover(null)}
        className="group grid grid-cols-[64px_1fr_auto] items-center gap-4 py-6 sm:grid-cols-[88px_1fr_auto] md:grid-cols-[120px_1fr_200px_auto] md:gap-8 md:py-8"
      >
        <div className="text-center">
          <p className="display text-5xl tabular-nums md:text-6xl">{d.day}</p>
          <p className="eyebrow mt-1 text-muted">
            {d.weekday} · {d.month}
          </p>
        </div>

        <div className="min-w-0">
          <h3 className="display text-4xl transition-colors group-hover:text-gold-text md:text-6xl">{event.title}</h3>
          <p className="mt-2 truncate text-sm text-muted md:text-base">
            {event.venue}, {event.area} · Doors {d.time}
          </p>
        </div>

        <div className="hidden md:block">
          <p className="text-sm text-muted">From</p>
          <p className="text-lg font-semibold">{formatPrice(priceFrom(event))}</p>
          {lowStock && <p className="mt-1 text-xs font-semibold text-danger">Going fast</p>}
        </div>

        <div className="flex items-center gap-3">
          <Photo src={event.image} alt="" className="size-16 rounded-xl md:hidden" />
          <span className="hidden size-14 place-items-center rounded-full border border-line transition-all group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-on-gold md:grid">
            <ArrowUpRight className="size-5" aria-hidden />
          </span>
        </div>
      </Link>
    </motion.li>
  )
}
