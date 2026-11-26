import { CalendarDays, MapPin, Shirt, Ticket } from 'lucide-react'
import Reveal from '../ui/Reveal'
import Swatches from '../ui/Swatches'
import { dateParts, formatPrice, priceFrom } from '../../lib/format'

function Fact({ icon: Icon, label, children, delay }) {
  return (
    <Reveal delay={delay} className="border-t border-line pt-5">
      <p className="eyebrow flex items-center gap-2 text-muted">
        <Icon className="size-4" aria-hidden /> {label}
      </p>
      <div className="mt-3 text-lg font-medium">{children}</div>
    </Reveal>
  )
}

export default function EventFacts({ event }) {
  const d = dateParts(event.date)
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      <Fact icon={CalendarDays} label="When" delay={0}>
        {d.long}
        <p className="text-sm font-normal text-muted">Doors open {d.time}</p>
      </Fact>
      <Fact icon={MapPin} label="Where" delay={0.06}>
        {event.venue}
        <p className="text-sm font-normal text-muted">{event.area}, Lagos</p>
      </Fact>
      <Fact icon={Shirt} label="Dress code" delay={0.12}>
        <span className="flex items-center gap-3">
          <Swatches colours={event.dressCode.swatches} size="size-6" />
          {event.dressCode.name}
        </span>
      </Fact>
      <Fact icon={Ticket} label="Tickets" delay={0.18}>
        From {formatPrice(priceFrom(event))}
        {event.hasTables && <p className="text-sm font-normal text-muted">Tables for 6–10 guests available</p>}
      </Fact>
    </div>
  )
}
