import { motion } from 'framer-motion'

export default function CategoryTabs({ categories, active, counts, onChange }) {
  return (
    <div className="-mx-4 overflow-x-auto px-4 no-scrollbar sm:mx-0 sm:px-0" role="group" aria-label="Filter by type">
      <ul className="flex gap-2">
        {categories.map((c) => {
          const isActive = c.id === active
          return (
            <li key={c.id}>
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => onChange(c.id)}
                className={`relative h-11 rounded-full px-5 text-sm font-semibold whitespace-nowrap transition-colors ${
                  isActive ? 'text-on-gold' : 'text-muted hover:text-ink'
                }`}
              >
                {isActive && (
                  <motion.span layoutId="category-pill" className="absolute inset-0 rounded-full bg-gold" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                {!isActive && <span className="absolute inset-0 rounded-full border border-line" aria-hidden />}
                <span className="relative">
                  {c.label} <span className="tabular-nums opacity-60">{counts[c.id] ?? 0}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
