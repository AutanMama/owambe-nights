// Builds a hall layout: a stage at the top, a dance floor in front of it,
// and three tiers of round tables around the floor. Coordinates are SVG units.

export const TIERS = {
  royale: { id: 'royale', name: 'Royale', seats: 10, price: 1500000, perks: 'Front of the stage, bottle service, dedicated waiter' },
  vip: { id: 'vip', name: 'VIP', seats: 8, price: 750000, perks: 'Close to the floor, two bottles, small chops platter' },
  classic: { id: 'classic', name: 'Classic', seats: 6, price: 300000, perks: 'Good view, one bottle, small chops platter' },
}

export const HALL = { width: 800, height: 620, stage: { x: 250, y: 20, w: 300, h: 70 }, floor: { cx: 400, cy: 215, rx: 150, ry: 85 } }

function seeded(seed) {
  let s = [...seed].reduce((n, ch) => (n * 31 + ch.charCodeAt(0)) % 2147483647, 7)
  return () => {
    s = (s * 48271) % 2147483647
    return s / 2147483647
  }
}

function arc(count, { cx, cy, r, from, to }) {
  return Array.from({ length: count }, (_, i) => {
    const a = from + ((to - from) * i) / (count - 1)
    return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r }
  })
}

export function buildFloorPlan(eventId) {
  const rand = seeded(eventId)
  const centre = { cx: 400, cy: 215 }

  const rows = [
    { tier: 'royale', points: arc(4, { ...centre, r: 215, from: Math.PI * 0.12, to: Math.PI * 0.88 }) },
    { tier: 'vip', points: [...arc(3, { ...centre, r: 230, from: -Math.PI * 0.08, to: Math.PI * 0.04 }), ...arc(3, { ...centre, r: 230, from: Math.PI * 0.96, to: Math.PI * 1.08 }), ...arc(4, { ...centre, r: 305, from: Math.PI * 0.18, to: Math.PI * 0.82 })] },
    { tier: 'classic', points: [...arc(6, { ...centre, r: 390, from: Math.PI * 0.12, to: Math.PI * 0.88 }), ...arc(3, { ...centre, r: 340, from: -Math.PI * 0.02, to: Math.PI * 0.1 }), ...arc(3, { ...centre, r: 340, from: Math.PI * 0.9, to: Math.PI * 1.02 })] },
  ]

  let n = 0
  return rows.flatMap(({ tier, points }) =>
    points.map((p) => {
      n += 1
      return {
        id: `T${String(n).padStart(2, '0')}`,
        number: n,
        tier,
        x: Math.round(p.x),
        y: Math.round(p.y),
        sold: rand() < (tier === 'royale' ? 0.5 : 0.35),
      }
    }),
  )
}
