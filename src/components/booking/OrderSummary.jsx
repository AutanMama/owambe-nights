import Photo from '../ui/Photo'
import { dateParts, formatPrice } from '../../lib/format'

export default function OrderSummary({ event, lines, total, children }) {
  const d = dateParts(event.date)
  return (
    <aside className="overflow-hidden rounded-[1.5rem] border border-line bg-surface lg:sticky lg:top-24">
      <div className="relative">
        <Photo src={event.image} alt="" className="aspect-[16/9]" />
        <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6">
          <p className="eyebrow text-gold-text">
            {d.weekday} {d.day} {d.month} · {d.time}
          </p>
          <p className="display mt-2 text-5xl">{event.title}</p>
          <p className="text-sm text-muted">
            {event.venue}, {event.area}
          </p>
        </div>
      </div>
      <div className="p-6">
        <ul className="space-y-3">
          {lines.map((l) => (
            <li key={l.key} className="flex justify-between gap-4 text-sm">
              <span>
                {l.quantity > 1 && <span className="text-muted tabular-nums">{l.quantity} × </span>}
                {l.label}
              </span>
              <span className="tabular-nums">{formatPrice(l.unit * l.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex items-baseline justify-between border-t border-line pt-5">
          <span className="text-muted">Total</span>
          <span className="display text-4xl tabular-nums">{formatPrice(total)}</span>
        </div>
        {children}
      </div>
    </aside>
  )
}
