import { dateParts } from '../../lib/format'

export default function DateTicker({ events }) {
  const items = events.map((e) => {
    const d = dateParts(e.date)
    return `${d.weekday} ${d.day} ${d.month} · ${e.title}`
  })
  // Rendered twice so the loop is seamless.
  const row = [...items, ...items]

  return (
    <div className="overflow-hidden border-y border-line py-5" aria-label="Upcoming dates">
      <div className="marquee flex w-max gap-10">
        {row.map((text, i) => (
          <span key={i} className="display flex items-center gap-10 text-4xl whitespace-nowrap md:text-5xl" aria-hidden={i >= items.length}>
            {text}
            <span className="text-gold-text">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
