const naira = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 })

export const formatPrice = (amount) => naira.format(amount)

const day = new Intl.DateTimeFormat('en-GB', { weekday: 'short' })
const dayLong = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
const month = new Intl.DateTimeFormat('en-GB', { month: 'short' })
const time = new Intl.DateTimeFormat('en-GB', { hour: 'numeric', minute: '2-digit', hour12: true })

export function dateParts(iso) {
  const d = new Date(iso)
  return {
    day: d.getDate(),
    weekday: day.format(d),
    month: month.format(d),
    time: time.format(d).replace(' ', '').toLowerCase(),
    long: dayLong.format(d),
  }
}

export const priceFrom = (event) => Math.min(...event.tickets.filter((t) => t.left > 0).map((t) => t.price))
