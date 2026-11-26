import { events } from '../data/events'
import { buildFloorPlan } from './floorPlan'
import { load, save } from './storage'

// Mock API with a little latency so loading states are real.
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function getEvents() {
  await wait(400)
  return [...events].sort((a, b) => a.date.localeCompare(b.date))
}

export async function getEvent(id) {
  await wait(350)
  const event = events.find((e) => e.id === id)
  if (!event) throw new Error('Event not found')
  return { ...event, tables: event.hasTables ? buildFloorPlan(id) : [] }
}

const TICKETS_KEY = 'owambe-tickets'

export async function placeBooking(booking) {
  await wait(1200)
  const order = {
    ...booking,
    id: `OWB-${Date.now().toString(36).toUpperCase().slice(-6)}`,
    placedAt: Date.now(),
  }
  save(TICKETS_KEY, { ...load(TICKETS_KEY, {}), [order.id]: order })
  return order
}

export function findBooking(id) {
  return load(TICKETS_KEY, {})[id] ?? null
}
