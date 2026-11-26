import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'

export default function Stepper({ value, onChange, min = 0, max = 10, label }) {
  return (
    <div className="inline-flex h-11 items-center rounded-full border border-line">
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label={`Fewer ${label}`}
        className="grid h-full w-11 place-items-center rounded-l-full hover:bg-sunk disabled:opacity-30"
      >
        <Minus className="size-4" />
      </button>
      <span className="relative w-8 overflow-hidden text-center font-semibold tabular-nums" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            className="block"
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label={`More ${label}`}
        className="grid h-full w-11 place-items-center rounded-r-full hover:bg-sunk disabled:opacity-30"
      >
        <Plus className="size-4" />
      </button>
    </div>
  )
}
