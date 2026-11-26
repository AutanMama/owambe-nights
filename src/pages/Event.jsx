import { Link, useParams } from 'react-router-dom'
import PageTransition from '../components/layout/PageTransition'
import EventHero from '../components/event/EventHero'
import EventFacts from '../components/event/EventFacts'
import Lineup from '../components/event/Lineup'
import BookingSection from '../components/booking/BookingSection'
import BookingBar from '../components/booking/BookingBar'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import useAsync from '../hooks/useAsync'
import { getEvent } from '../lib/api'

export default function Event() {
  const { id } = useParams()
  const { status, data: event } = useAsync(() => getEvent(id), [id])

  if (status === 'error') {
    return (
      <PageTransition>
        <div className="mx-auto max-w-7xl px-4 pt-40 sm:px-8">
          <h1 className="display text-7xl">No such night</h1>
          <p className="mt-4 text-muted">That event doesn’t exist, or it has already happened.</p>
          <Button as={Link} to="/#whats-on" className="mt-8">
            See what’s on
          </Button>
        </div>
      </PageTransition>
    )
  }

  if (status === 'loading') {
    return <div className="h-[88svh] animate-pulse bg-sunk" aria-busy="true" aria-label="Loading event" />
  }

  return (
    <PageTransition>
      <EventHero event={event} />

      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <EventFacts event={event} />

        <div className="mt-20 grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow text-gold-text">The night</p>
            <p className="mt-4 text-2xl leading-relaxed md:text-3xl">{event.description}</p>
          </Reveal>
          <div>
            <Reveal>
              <p className="eyebrow mb-6 text-gold-text">Lineup</p>
            </Reveal>
            <Lineup people={event.lineup} />
          </div>
        </div>
      </div>

      <BookingSection event={event} />
      <BookingBar eventId={event.id} />
      <div className="h-24" aria-hidden />
    </PageTransition>
  )
}
