import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import SplitText from '../ui/SplitText'
import { dateParts } from '../../lib/format'

export default function EventHero({ event }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1.2])
  const d = dateParts(event.date)

  return (
    <section ref={ref} className="dark relative h-[88svh] min-h-[560px] overflow-hidden bg-bg text-ink">
      <motion.img
        src={event.image}
        alt=""
        className="absolute inset-0 size-full object-cover object-[50%_30%]"
        style={{ y, scale }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-bg/20" />

      <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-12 sm:px-8 md:pb-16">
        <Link to="/#whats-on" className="mb-auto mt-24 inline-flex w-fit items-center gap-2 rounded-full bg-bg/60 px-4 py-2 text-sm font-medium backdrop-blur hover:bg-bg/80">
          <ArrowLeft className="size-4" aria-hidden /> All events
        </Link>
        <motion.p
          className="eyebrow text-gold-text"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {d.weekday} {d.day} {d.month} · {event.venue}
        </motion.p>
        <h1 className="display mt-4 text-[17vw] md:text-[9rem]">
          <SplitText text={event.title} delay={0.2} />
        </h1>
        <motion.p
          className="mt-4 max-w-xl text-lg text-muted md:text-xl"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {event.tagline}
        </motion.p>
      </div>
    </section>
  )
}
