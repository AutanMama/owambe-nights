import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Photo from '../ui/Photo'
import { LOOKS } from '../../data/events'

// Vertical scroll drives a horizontal strip of outfits.
export default function Lookbook() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-62%'])

  return (
    <section id="lookbook" ref={ref} className="relative mt-28 h-[260vh] scroll-mt-0 md:mt-40">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-8">
          <p className="eyebrow text-gold-text">Dress the part</p>
          <h2 className="display mt-3 max-w-3xl text-6xl md:text-8xl">Every night has a dress code</h2>
        </div>
        <motion.ul className="mt-10 flex gap-5 pl-4 sm:pl-8 md:gap-8 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]" style={{ x }}>
          {LOOKS.map((look, i) => (
            <li key={look.image + look.name} className="w-[68vw] shrink-0 sm:w-[40vw] lg:w-[24rem]">
              <Photo src={look.image} alt={look.name} className={`aspect-[3/4] rounded-[1.5rem] ${i % 2 ? 'md:mt-16' : ''}`} />
              <p className="mt-4 font-semibold">{look.name}</p>
              <p className="text-sm text-muted">{look.note}</p>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
