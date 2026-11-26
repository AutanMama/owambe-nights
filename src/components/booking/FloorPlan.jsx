import { useState } from 'react'
import { motion } from 'framer-motion'
import { HALL, TIERS } from '../../lib/floorPlan'
import { formatPrice } from '../../lib/format'

const RADIUS = { royale: 28, vip: 24, classic: 20 }

function Chairs({ x, y, r, seats, className }) {
  return Array.from({ length: seats }, (_, i) => {
    const a = (i / seats) * Math.PI * 2 - Math.PI / 2
    return <circle key={i} cx={x + Math.cos(a) * (r + 7)} cy={y + Math.sin(a) * (r + 7)} r="3.6" className={className} />
  })
}

function Table({ table, selected, dimmed, onSelect, onHover }) {
  const tier = TIERS[table.tier]
  const r = RADIUS[table.tier]
  const label = `${tier.name} table ${table.number}, ${tier.seats} seats, ${formatPrice(tier.price)}${table.sold ? ', sold' : ''}`

  const fill = table.sold ? 'fill-sunk' : selected ? 'fill-gold' : 'fill-surface'
  const stroke = table.sold ? 'stroke-line' : table.tier === 'classic' ? 'stroke-muted' : 'stroke-gold'
  const chairs = table.sold ? 'fill-line' : selected ? 'fill-gold' : 'fill-muted/50'

  function activate() {
    if (!table.sold) onSelect(table)
  }

  return (
    <motion.g
      role="button"
      tabIndex={table.sold ? -1 : 0}
      aria-label={label}
      aria-pressed={selected}
      aria-disabled={table.sold}
      onClick={activate}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          activate()
        }
      }}
      onPointerEnter={() => onHover(table)}
      onPointerLeave={() => onHover(null)}
      onFocus={() => onHover(table)}
      onBlur={() => onHover(null)}
      className={`outline-none ${table.sold ? 'cursor-not-allowed' : 'cursor-pointer'} focus-visible:[&>circle:first-of-type]:stroke-ink`}
      style={{ transformOrigin: `${table.x}px ${table.y}px`, transformBox: 'view-box' }}
      initial={false}
      animate={{ scale: selected ? 1.12 : 1, opacity: dimmed ? 0.2 : table.sold ? 0.45 : 1 }}
      whileHover={table.sold ? undefined : { scale: selected ? 1.14 : 1.08 }}
      whileTap={table.sold ? undefined : { scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
    >
      <circle cx={table.x} cy={table.y} r={r} className={`${fill} ${stroke}`} strokeWidth={table.tier === 'royale' ? 3 : 2} />
      <Chairs x={table.x} y={table.y} r={r} seats={tier.seats} className={chairs} />
      <text
        x={table.x}
        y={table.y + 5}
        textAnchor="middle"
        className={`pointer-events-none text-[14px] font-semibold ${table.sold ? 'fill-muted' : selected ? 'fill-on-gold' : 'fill-ink'}`}
      >
        {table.sold ? '×' : table.number}
      </text>
    </motion.g>
  )
}

export default function FloorPlan({ tables, selectedId, tierFilter, onSelect, className = '' }) {
  const [hovered, setHovered] = useState(null)
  const { stage, floor, entrance } = HALL

  return (
    <div className={`relative ${className}`}>
      <div className="overflow-x-auto rounded-[1.5rem] border border-line bg-bg no-scrollbar">
        <svg viewBox={`0 0 ${HALL.width} ${HALL.height}`} className="block w-full min-w-[640px]" role="group" aria-label="Hall floor plan. Choose a table.">
          <rect x={stage.x} y={stage.y} width={stage.w} height={stage.h} rx="10" className="fill-ink" />
          <text x={HALL.width / 2} y={stage.y + stage.h / 2 + 7} textAnchor="middle" className="fill-bg font-display text-[22px] font-extrabold tracking-[0.3em]">
            STAGE
          </text>
          <ellipse cx={floor.cx} cy={floor.cy} rx={floor.rx} ry={floor.ry} className="fill-gold/10 stroke-gold/50" strokeWidth="1.5" strokeDasharray="6 6" />
          <text x={floor.cx} y={floor.cy + 6} textAnchor="middle" className="fill-gold-text font-display text-[18px] font-extrabold tracking-[0.25em]">
            DANCE FLOOR
          </text>

          <text x={entrance.x} y={entrance.y} textAnchor="middle" className="fill-muted text-[12px] font-semibold tracking-[0.3em]">
            ▲ ENTRANCE
          </text>

          {tables.map((t) => (
            <Table
              key={t.id}
              table={t}
              selected={t.id === selectedId}
              dimmed={tierFilter !== 'all' && t.tier !== tierFilter}
              onSelect={onSelect}
              onHover={setHovered}
            />
          ))}

          {hovered && !hovered.sold && (
            <g className="pointer-events-none">
              <rect x={Math.min(hovered.x + 34, HALL.width - 190)} y={hovered.y - 54} width="180" height="52" rx="10" className="fill-ink" />
              <text x={Math.min(hovered.x + 34, HALL.width - 190) + 14} y={hovered.y - 32} className="fill-bg text-[14px] font-semibold">
                {TIERS[hovered.tier].name} · Table {hovered.number}
              </text>
              <text x={Math.min(hovered.x + 34, HALL.width - 190) + 14} y={hovered.y - 13} className="fill-bg/70 text-[13px]">
                {TIERS[hovered.tier].seats} seats · {formatPrice(TIERS[hovered.tier].price)}
              </text>
            </g>
          )}
        </svg>
      </div>
      <p className="mt-2 text-xs text-muted sm:hidden">Swipe sideways to see the whole hall.</p>
    </div>
  )
}
