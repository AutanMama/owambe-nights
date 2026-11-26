import { Link } from 'react-router-dom'

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="Owambe Nights home">
      <svg viewBox="0 0 32 32" className="size-7" aria-hidden>
        <circle cx="16" cy="16" r="12" fill="none" className="stroke-gold" strokeWidth="3.5" />
        <circle cx="16" cy="16" r="3.2" className="fill-gold" />
      </svg>
      <span className="display text-2xl leading-none">Owambe Nights</span>
    </Link>
  )
}
