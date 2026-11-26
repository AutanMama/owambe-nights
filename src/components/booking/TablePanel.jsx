import { AnimatePresence, motion } from 'framer-motion'
import { Check, MousePointerClick, Users } from 'lucide-react'
import { TIERS } from '../../lib/floorPlan'
import { formatPrice } from '../../lib/format'

export function TierFilter({ tables, active, onChange }) {
  const options = ['all', ...Object.keys(TIERS)]
  const free = (tier) => tables.filter((t) => !t.sold && (tier === 'all' || t.tier === tier)).length
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Show tables by tier">
      {options.map((id) => {
        const isActive = id === active
        return (
          <button
            key={id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(id)}
            className={`h-10 rounded-full border px-4 text-sm font-semibold transition-colors ${
              isActive ? 'border-ink bg-ink text-bg' : 'border-line text-muted hover:text-ink'
            }`}
          >
            {id === 'all' ? 'All tables' : TIERS[id].name} <span className="opacity-60 tabular-nums">{free(id)}</span>
          </button>
        )
      })}
    </div>
  )
}

export function Legend() {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
      <li className="flex items-center gap-2">
        <span className="size-4 rounded-full border-[3px] border-gold bg-surface" /> Royale
      </li>
      <li className="flex items-center gap-2">
        <span className="size-4 rounded-full border-2 border-gold bg-surface" /> VIP
      </li>
      <li className="flex items-center gap-2">
        <span className="size-4 rounded-full border-2 border-muted bg-surface" /> Classic
      </li>
      <li className="flex items-center gap-2">
        <span className="size-4 rounded-full bg-gold" /> Your table
      </li>
      <li className="flex items-center gap-2">
        <span className="size-4 rounded-full border-2 border-line bg-sunk" /> Taken
      </li>
    </ul>
  )
}

export default function TablePanel({ table, onClear }) {
  const tier = table ? TIERS[table.tier] : null
  return (
    <div className="rounded-[1.5rem] border border-line bg-surface p-6" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        {table ? (
          <motion.div key={table.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
            <p className="eyebrow text-gold-text">{tier.name} tier</p>
            <p className="display mt-2 text-6xl">Table {table.number}</p>
            <p className="mt-3 flex items-center gap-2 text-muted">
              <Users className="size-4" aria-hidden /> Seats {tier.seats} guests
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              {tier.perks.split(', ').map((perk) => (
                <li key={perk} className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-gold-text" aria-hidden />
                  <span className="first-letter:uppercase">{perk}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-end justify-between border-t border-line pt-5">
              <div>
                <p className="text-sm text-muted">Table price</p>
                <p className="text-2xl font-semibold tabular-nums">{formatPrice(tier.price)}</p>
              </div>
              <button type="button" onClick={onClear} className="text-sm text-muted underline underline-offset-4 hover:text-ink">
                Remove
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-start gap-3 py-6">
            <MousePointerClick className="size-7 text-muted" aria-hidden />
            <p className="display text-4xl">Pick a table</p>
            <p className="text-sm text-muted">Tap any open table on the plan to see its seats, perks and price. Grey tables are already taken.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
