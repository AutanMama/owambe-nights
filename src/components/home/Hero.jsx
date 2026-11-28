import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import SplitText from '../ui/SplitText'

const EASE = [0.16, 1, 0.3, 1]

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const photoScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2])
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} className="dark relative min-h-[100svh] overflow-hidden bg-bg text-ink">
      <motion.div
        className="absolute inset-y-0 right-0 w-full md:w-[52%]"
        initial={{ clipPath: 'inset(100% 0 0 0)' }}
        animate={{ clipPath: 'inset(0% 0 0 0)' }}
        transition={{ duration: 1.4, ease: EASE }}
      >
        <motion.img
          src="/images/gele-ball.webp"
          alt="Guest at an owambe in a red gele and coral beads"
          className="size-full object-cover object-[50%_20%]"
          style={{ y: photoY, scale: photoScale }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-transparent md:bg-gradient-to-r md:from-bg md:via-bg/10" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-bg/80 to-transparent" />
      </motion.div>

      <motion.div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-4 pt-28 pb-12 sm:px-8 md:pb-16" style={{ y: titleY, opacity: fade }}>
        <motion.p
          className="eyebrow text-gold-text"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}
        >
          Lagos · 18 December – 1 January
        </motion.p>
        <h1 className="display mt-4 text-[26vw] md:text-[15vw] xl:text-[13.5rem]">
          <SplitText text="Owambe" delay={0.35} className="block" />
          <SplitText text="Nights" delay={0.5} className="block text-gold-text" />
        </h1>
        <motion.div
          className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.9 }}
        >
          <p className="max-w-md text-lg text-muted">
            Nine nights of gele, jollof and live bands. Pick your party, choose your table, and dress the part.
          </p>
          <Link to="/#whats-on" className="group inline-flex items-center gap-3 text-sm font-semibold">
            <span className="grid size-12 place-items-center rounded-full bg-gold text-on-gold transition-transform group-hover:translate-y-1">
              <ArrowDown className="size-5" aria-hidden />
            </span>
            See what’s on
          </Link>
        </motion.div>
      </motion.div>
    </section>
  )
}
