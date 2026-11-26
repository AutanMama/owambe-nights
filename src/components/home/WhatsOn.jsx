import { useMemo, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import CategoryTabs from './CategoryTabs'
import EventRow from './EventRow'
import HoverPreview from './HoverPreview'
import Reveal from '../ui/Reveal'
import { CATEGORIES } from '../../data/events'

export default function WhatsOn({ events }) {
  const [category, setCategory] = useState('all')
  const [hovered, setHovered] = useState(null)

  const counts = useMemo(() => {
    const c = { all: events.length }
    events.forEach((e) => {
      c[e.category] = (c[e.category] ?? 0) + 1
    })
    return c
  }, [events])

  const visible = category === 'all' ? events : events.filter((e) => e.category === category)

  return (
    <section id="whats-on" className="mx-auto mt-28 max-w-7xl scroll-mt-20 px-4 sm:px-8 md:mt-40">
      <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow text-gold-text">18 Dec – 1 Jan</p>
          <h2 className="display mt-3 text-7xl md:text-9xl">What’s on</h2>
        </div>
        <CategoryTabs categories={CATEGORIES.filter((c) => c.id === 'all' || counts[c.id])} active={category} counts={counts} onChange={setCategory} />
      </Reveal>

      <ul className="mt-10 border-t border-line">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((event) => (
            <EventRow key={event.id} event={event} onHover={setHovered} />
          ))}
        </AnimatePresence>
      </ul>

      <HoverPreview event={hovered} />
    </section>
  )
}
