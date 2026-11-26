export default function Swatches({ colours, size = 'size-5' }) {
  if (!colours.length) return null
  return (
    <span className="inline-flex -space-x-1.5" aria-hidden>
      {colours.map((c) => (
        <span key={c} className={`${size} rounded-full border-2 border-bg`} style={{ backgroundColor: c }} />
      ))}
    </span>
  )
}
