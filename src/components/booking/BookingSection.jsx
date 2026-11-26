import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import FloorPlan from './FloorPlan'
import TablePanel, { Legend, TierFilter } from './TablePanel'
import TicketList from './TicketList'
import Reveal from '../ui/Reveal'
import { useBooking } from '../../context/BookingContext'

export default function BookingSection({ event }) {
  const booking = useBooking()
  const [tab, setTab] = useState(event.hasTables ? 'tables' : 'tickets')
  const [tierFilter, setTierFilter] = useState('all')

  const mine = booking.isFor(event.id)
  const quantities = mine ? booking.tickets : {}
  const selectedTable = mine && booking.table ? event.tables.find((t) => t.id === booking.table.id) : null

  const tabs = event.hasTables ? ['tables', 'tickets'] : ['tickets']

  return (
    <section id="book" className="mx-auto mt-28 max-w-7xl scroll-mt-20 px-4 sm:px-8">
      <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow text-gold-text">Book</p>
          <h2 className="display mt-3 text-7xl md:text-8xl">{tab === 'tables' ? 'Get a table' : 'Get tickets'}</h2>
        </div>
        {tabs.length > 1 && (
          <div className="flex rounded-full border border-line p-1" role="tablist" aria-label="Booking type">
            {tabs.map((id) => (
              <button
                key={id}
                role="tab"
                aria-selected={tab === id}
                onClick={() => setTab(id)}
                className={`relative h-11 rounded-full px-6 text-sm font-semibold ${tab === id ? 'text-on-gold' : 'text-muted hover:text-ink'}`}
              >
                {tab === id && <motion.span layoutId="booking-tab" className="absolute inset-0 rounded-full bg-gold" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                <span className="relative">{id === 'tables' ? 'Tables' : 'Single tickets'}</span>
              </button>
            ))}
          </div>
        )}
      </Reveal>

      <AnimatePresence mode="wait">
        {tab === 'tables' ? (
          <motion.div key="tables" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }} className="mt-10">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <TierFilter tables={event.tables} active={tierFilter} onChange={setTierFilter} />
              <Legend />
            </div>
            <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
              <FloorPlan className="min-w-0" tables={event.tables} selectedId={selectedTable?.id} tierFilter={tierFilter} onSelect={(t) => booking.toggleTable(event, t)} />
              <div className="lg:sticky lg:top-24">
                <TablePanel table={selectedTable} onClear={() => selectedTable && booking.toggleTable(event, selectedTable)} />
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div key="tickets" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }} className="mt-10 max-w-3xl">
            <TicketList tickets={event.tickets} quantities={quantities} onChange={(id, n) => booking.setTickets(event, id, n)} />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
