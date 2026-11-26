// Banquet-hall layout: stage at the top, dance floor in front of it, Royale tables
// facing the floor, VIP tables on both sides, Classic rows at the back.
// Coordinates are SVG units.

export const TIERS = {
  royale: { id: 'royale', name: 'Royale', seats: 10, price: 1500000, perks: 'front of the stage, bottle service, dedicated waiter' },
  vip: { id: 'vip', name: 'VIP', seats: 8, price: 750000, perks: 'beside the dance floor, two bottles, small chops platter' },
  classic: { id: 'classic', name: 'Classic', seats: 6, price: 300000, perks: 'clear view of the stage, one bottle, small chops platter' },
}

export const HALL = {
  width: 800,
  height: 620,
  stage: { x: 260, y: 24, w: 280, h: 60 },
  floor: { cx: 400, cy: 190, rx: 135, ry: 68 },
  entrance: { x: 400, y: 602 },
}

const LAYOUT = {
  royale: [250, 350, 450, 550].map((x) => [x, 330]),
  vip: [
    [105, 150], [195, 150], [105, 240], [195, 240],
    [605, 150], [695, 150], [605, 240], [695, 240],
  ],
  classic: [
    [100, 335], [700, 335],
    ...[160, 280, 400, 520, 640].map((x) => [x, 440]),
    ...[160, 280, 400, 520, 640].map((x) => [x, 535]),
  ],
}

function seeded(seed) {
  let s = [...seed].reduce((n, ch) => (n * 31 + ch.charCodeAt(0)) % 2147483647, 7)
  return () => {
    s = (s * 48271) % 2147483647
    return s / 2147483647
  }
}

// Same event always gets the same sold tables, so the plan is stable between visits.
export function buildFloorPlan(eventId) {
  const rand = seeded(eventId)
  let n = 0
  return Object.entries(LAYOUT).flatMap(([tier, points]) =>
    points.map(([x, y]) => {
      n += 1
      return { id: `T${String(n).padStart(2, '0')}`, number: n, tier, x, y, sold: rand() < (tier === 'royale' ? 0.4 : 0.28) }
    }),
  )
}
