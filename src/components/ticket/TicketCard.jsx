import { motion } from 'framer-motion'
import { QRCodeSVG } from 'qrcode.react'
import Photo from '../ui/Photo'
import { dateParts, formatPrice } from '../../lib/format'

function Row({ label, children }) {
  return (
    <div>
      <p className="eyebrow text-[10px] text-muted">{label}</p>
      <p className="mt-1 font-semibold">{children}</p>
    </div>
  )
}

export default function TicketCard({ booking }) {
  const { event, guest, lines, total, id } = booking
  const d = dateParts(event.date)

  return (
    <motion.article
      className="relative mx-auto w-full max-w-md overflow-hidden rounded-[1.75rem] bg-surface shadow-2xl ring-1 ring-line"
      initial={{ y: 120, rotate: -8, opacity: 0 }}
      animate={{ y: 0, rotate: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 120, damping: 16, delay: 0.15 }}
      aria-label={`Ticket for ${event.title}`}
    >
      <div className="relative">
        <Photo src={event.image} alt="" className="aspect-[16/10]" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-4">
          <p className="eyebrow text-gold-text">Owambe Nights · Admit</p>
          <h2 className="display mt-1 text-5xl">{event.title}</h2>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5 px-6 py-5">
        <Row label="Date">
          {d.weekday} {d.day} {d.month}
        </Row>
        <Row label="Doors">{d.time}</Row>
        <Row label="Venue">{event.venue}</Row>
        <Row label="Guest">{guest.name}</Row>
        <div className="col-span-2">
          <p className="eyebrow text-[10px] text-muted">Booking</p>
          <ul className="mt-1 space-y-0.5 text-sm font-semibold">
            {lines.map((l) => (
              <li key={l.key}>
                {l.quantity > 1 ? `${l.quantity} × ` : ''}
                {l.label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Perforation with punched notches on both edges */}
      <div className="relative h-6">
        <span className="absolute top-1/2 -left-3 size-6 -translate-y-1/2 rounded-full bg-bg" />
        <span className="absolute top-1/2 -right-3 size-6 -translate-y-1/2 rounded-full bg-bg" />
        <span className="absolute inset-x-6 top-1/2 border-t-2 border-dashed border-line" />
      </div>

      <div className="flex items-center justify-between gap-6 px-6 pt-3 pb-6">
        <div>
          <p className="eyebrow text-[10px] text-muted">Ref</p>
          <p className="font-mono text-lg font-semibold tracking-wider">{id}</p>
          <p className="mt-2 text-sm text-muted">Paid {formatPrice(total)}</p>
        </div>
        <div className="rounded-xl bg-white p-2.5">
          <QRCodeSVG value={`OWAMBE:${id}:${event.id}`} size={104} bgColor="#FFFFFF" fgColor="#12110F" level="M" title={`Ticket code ${id}`} />
        </div>
      </div>
    </motion.article>
  )
}
