import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Reveal from '../ui/Reveal'
import Swatches from '../ui/Swatches'
import useCountdown from '../../hooks/useCountdown'
import { dateParts, formatPrice, priceFrom } from '../../lib/format'

function Unit({ value, label }) {
  const padded = String(value).padStart(2, '0')
  return (
    <div>
      <div className="display relative h-[1em] overflow-hidden text-6xl tabular-nums md:text-7xl">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={padded}
            className="block"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            {padded}
          </motion.span>
        </AnimatePresence>
      </div>
      <p className="eyebrow mt-2 text-muted">{label}</p>
    </div>
  )
}

export default function FeaturedEvent({ event }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])
  const time = useCountdown(event.date)
  const d = dateParts(event.date)

  return (
    <section ref={ref} className="mx-auto mt-28 grid max-w-7xl items-center gap-10 px-4 sm:px-8 md:mt-40 md:grid-cols-2 md:gap-16">
      <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
        <motion.img src="/images/look-agbada-olive.webp" alt="" className="absolute inset-0 h-[124%] w-full -translate-y-[12%] object-cover" style={{ y }} />
      </Reveal>

      <div>
        <Reveal>
          <p className="eyebrow text-gold-text">The big one · {d.weekday} {d.day} {d.month}</p>
          <h2 className="display mt-4 text-7xl md:text-8xl">{event.title}</h2>
          <p className="mt-6 max-w-md text-lg text-muted">{event.description}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 flex gap-8 md:gap-10" aria-label="Time until doors open">
          <Unit value={time.days} label="Days" />
          <Unit value={time.hours} label="Hours" />
          <Unit value={time.minutes} label="Mins" />
          <Unit value={time.seconds} label="Secs" />
        </Reveal>

        <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link
            to={`/events/${event.id}`}
            className="group inline-flex h-14 items-center gap-3 rounded-full bg-gold pr-3 pl-7 font-semibold text-on-gold"
          >
            Get tickets from {formatPrice(priceFrom(event))}
            <span className="grid size-9 place-items-center rounded-full bg-on-gold text-gold transition-transform group-hover:rotate-45">
              <ArrowUpRight className="size-4" aria-hidden />
            </span>
          </Link>
          <span className="flex items-center gap-3 text-sm text-muted">
            <Swatches colours={event.dressCode.swatches} />
            Dress code: {event.dressCode.name}
          </span>
        </Reveal>
      </div>
    </section>
  )
}
