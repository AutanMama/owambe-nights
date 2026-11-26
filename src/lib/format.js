const naira = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 })

export const formatPrice = (amount) => naira.format(amount)

// Events happen in Lagos, so times always show in Lagos time, wherever the visitor is.
const ZONE = { timeZone: 'Africa/Lagos' }
const dayNumber = new Intl.DateTimeFormat('en-GB', { ...ZONE, day: 'numeric' })
const weekday = new Intl.DateTimeFormat('en-GB', { ...ZONE, weekday: 'short' })
const month = new Intl.DateTimeFormat('en-GB', { ...ZONE, month: 'short' })
const long = new Intl.DateTimeFormat('en-GB', { ...ZONE, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
const time = new Intl.DateTimeFormat('en-GB', { ...ZONE, hour: 'numeric', minute: '2-digit', hour12: true })

export function dateParts(iso) {
  const d = new Date(iso)
  return {
    day: Number(dayNumber.format(d)),
    weekday: weekday.format(d),
    month: month.format(d),
    time: time.format(d).replace(/\s/g, '').toLowerCase(),
    long: long.format(d),
  }
}

export const priceFrom = (event) => Math.min(...event.tickets.filter((t) => t.left > 0).map((t) => t.price))
