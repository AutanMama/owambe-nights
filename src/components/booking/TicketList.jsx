import Stepper from '../ui/Stepper'
import { formatPrice } from '../../lib/format'

export default function TicketList({ tickets, quantities, onChange }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {tickets.map((ticket) => {
        const soldOut = ticket.left === 0
        const qty = quantities[ticket.id] ?? 0
        return (
          <li key={ticket.id} className={`flex flex-wrap items-center gap-x-6 gap-y-3 py-6 ${soldOut ? 'opacity-50' : ''}`}>
            <div className="min-w-0 flex-1">
              <p className="display text-3xl">{ticket.name}</p>
              <p className="text-sm text-muted">{ticket.perks}</p>
              {!soldOut && ticket.left < 20 && <p className="mt-1 text-xs font-semibold text-danger">Only {ticket.left} left</p>}
            </div>
            <p className="text-lg font-semibold tabular-nums">{formatPrice(ticket.price)}</p>
            {soldOut ? (
              <span className="eyebrow rounded-full border border-line px-4 py-3 text-muted">Sold out</span>
            ) : (
              <Stepper value={qty} max={Math.min(10, ticket.left)} label={`${ticket.name} tickets`} onChange={(n) => onChange(ticket.id, n)} />
            )}
          </li>
        )
      })}
    </ul>
  )
}
