import { motion } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1]

// Slides each word up from behind a mask, one after another.
export default function SplitText({ text, className = '', delay = 0, stagger = 0.08 }) {
  const words = text.split(' ')
  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden>
          <motion.span
            className="inline-block"
            initial={{ y: '105%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: delay + i * stagger }}
          >
            {word}
            {i < words.length - 1 && ' '}
          </motion.span>
        </span>
      ))}
    </span>
  )
}
