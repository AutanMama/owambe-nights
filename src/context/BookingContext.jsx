import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react'
import { TIERS } from '../lib/floorPlan'
import { load, save } from '../lib/storage'

const BookingContext = createContext(null)
const KEY = 'owambe-booking'
const EMPTY = { event: null, tickets: {}, table: null }

function forEvent(state, event) {
  if (state.event?.id === event.id) return state
  const { id, title, date, venue, area, image, tickets } = event
  return { ...EMPTY, event: { id, title, date, venue, area, image, tickets } }
}

function reducer(state, action) {
  switch (action.type) {
    case 'setTickets': {
      const base = forEvent(state, action.event)
      const tickets = { ...base.tickets, [action.ticketId]: action.quantity }
      if (!action.quantity) delete tickets[action.ticketId]
      return { ...base, tickets }
    }
    case 'toggleTable': {
      const base = forEvent(state, action.event)
      const same = base.table?.id === action.table.id
      return { ...base, table: same ? null : { id: action.table.id, number: action.table.number, tier: action.table.tier } }
    }
    case 'clear':
      return EMPTY
    default:
      return state
  }
}

export function BookingProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, EMPTY, () => load(KEY, EMPTY))

  useEffect(() => {
    save(KEY, state)
  }, [state])

  const setTickets = useCallback((event, ticketId, quantity) => dispatch({ type: 'setTickets', event, ticketId, quantity }), [])
  const toggleTable = useCallback((event, table) => dispatch({ type: 'toggleTable', event, table }), [])
  const clear = useCallback(() => dispatch({ type: 'clear' }), [])

  const value = useMemo(() => {
    const lines = []
    if (state.event) {
      for (const [ticketId, quantity] of Object.entries(state.tickets)) {
        const ticket = state.event.tickets.find((t) => t.id === ticketId)
        if (ticket) lines.push({ key: ticketId, label: `${ticket.name} ticket`, quantity, unit: ticket.price })
      }
      if (state.table) {
        const tier = TIERS[state.table.tier]
        lines.push({ key: state.table.id, label: `${tier.name} table ${state.table.number} · ${tier.seats} seats`, quantity: 1, unit: tier.price })
      }
    }
    const total = lines.reduce((sum, l) => sum + l.unit * l.quantity, 0)
    const count = lines.reduce((n, l) => n + l.quantity, 0)
    const isFor = (eventId) => state.event?.id === eventId
    return { ...state, lines, total, count, isFor, setTickets, toggleTable, clear }
  }, [state, setTickets, toggleTable, clear])

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}

export function useBooking() {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking must be used inside BookingProvider')
  return ctx
}
