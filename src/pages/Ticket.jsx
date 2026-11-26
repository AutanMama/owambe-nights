import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CalendarPlus, Printer } from 'lucide-react'
import PageTransition from '../components/layout/PageTransition'
import Confetti from '../components/ticket/Confetti'
import TicketCard from '../components/ticket/TicketCard'
import Button from '../components/ui/Button'
import { findBooking } from '../lib/api'
import { downloadCalendarFile } from '../lib/calendar'

export default function Ticket() {
  const { id } = useParams()
  const booking = useMemo(() => findBooking(id), [id])

  if (!booking) {
    return (
      <PageTransition>
        <div className="mx-auto max-w-7xl px-4 pt-40 sm:px-8">
          <h1 className="display text-7xl">Ticket not found</h1>
          <p className="mt-4 text-muted">We couldn’t find that ticket on this device.</p>
          <Button as={Link} to="/" className="mt-8">
            Back home
          </Button>
        </div>
      </PageTransition>
    )
  }

  return (
    <PageTransition>
      <section className="relative mx-auto max-w-7xl px-4 pt-28 sm:px-8">
        <Confetti />
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <motion.p className="eyebrow text-gold-text" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
              Booking confirmed
            </motion.p>
            <motion.h1
              className="display mt-3 text-7xl md:text-9xl"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
            >
              You’re on the list, {booking.guest.name.split(' ')[0]}.
            </motion.h1>
            <motion.p className="mt-6 max-w-md text-lg text-muted" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
              Show this QR code at the door. We’ve also “sent” a copy to {booking.guest.email}.
            </motion.p>
            <motion.div className="mt-8 flex flex-wrap gap-3" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
              <Button onClick={() => downloadCalendarFile(booking)}>
                <CalendarPlus className="size-4" aria-hidden /> Add to calendar
              </Button>
              <Button variant="outline" onClick={() => window.print()}>
                <Printer className="size-4" aria-hidden /> Print
              </Button>
              <Button as={Link} to="/#whats-on" variant="ghost">
                Find another night
              </Button>
            </motion.div>
          </div>
          <div className="order-1 lg:order-2">
            <TicketCard booking={booking} />
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
