import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Lock } from 'lucide-react'
import PageTransition from '../components/layout/PageTransition'
import OrderSummary from '../components/booking/OrderSummary'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import TextField from '../components/ui/TextField'
import { useBooking } from '../context/BookingContext'
import { placeBooking } from '../lib/api'
import { formatPrice } from '../lib/format'
import { validateGuest } from '../lib/validation'

const INITIAL = { name: '', email: '', phone: '' }

export default function Checkout() {
  const { event, lines, total, clear } = useBooking()
  const navigate = useNavigate()
  const formRef = useRef(null)
  const [values, setValues] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const set = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }))
    if (errors[key]) {
      setErrors((current) => {
        const next = { ...current }
        delete next[key]
        return next
      })
    }
  }

  async function submit(e) {
    e.preventDefault()
    const found = validateGuest(values)
    setErrors(found)
    if (Object.keys(found).length) {
      requestAnimationFrame(() => formRef.current?.querySelector('[aria-invalid="true"]')?.focus())
      return
    }
    setSubmitting(true)
    const order = await placeBooking({ event, lines, total, guest: values })
    clear()
    navigate(`/tickets/${order.id}`, { replace: true })
  }

  if (!event || !lines.length) {
    return (
      <PageTransition>
        <div className="mx-auto max-w-7xl px-4 pt-40 sm:px-8">
          <h1 className="display text-7xl">Nothing booked yet</h1>
          <p className="mt-4 text-muted">Pick a night, then choose your tickets or a table.</p>
          <Button as={Link} to="/#whats-on" className="mt-8">
            See what’s on
          </Button>
        </div>
      </PageTransition>
    )
  }

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 pt-28 sm:px-8">
        <Link to={`/events/${event.id}#book`} className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden /> Change booking
        </Link>
        <Reveal>
          <h1 className="display mt-4 text-7xl md:text-9xl">Almost there</h1>
        </Reveal>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1fr_420px] lg:gap-16">
          <form ref={formRef} onSubmit={submit} noValidate className="space-y-6">
            <p className="eyebrow text-gold-text">Who’s coming</p>
            <TextField label="Full name" autoComplete="name" value={values.name} onChange={set('name')} error={errors.name} hint="This name is printed on the ticket and checked at the door." />
            <div className="grid gap-6 sm:grid-cols-2">
              <TextField label="Email" type="email" autoComplete="email" value={values.email} onChange={set('email')} error={errors.email} />
              <TextField label="Phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="e.g. 0803 123 4567" value={values.phone} onChange={set('phone')} error={errors.phone} />
            </div>

            <div className="rounded-2xl border border-line p-5 text-sm text-muted">
              <p className="flex items-center gap-2 font-medium text-ink">
                <Lock className="size-4" aria-hidden /> Demo checkout
              </p>
              <p className="mt-1">No payment is taken. Placing the order issues a sample ticket you can save to your calendar.</p>
            </div>

            <Button type="submit" size="lg" loading={submitting} className="w-full sm:w-auto">
              {submitting ? 'Issuing your ticket…' : `Pay ${formatPrice(total)}`}
            </Button>
          </form>

          <OrderSummary event={event} lines={lines} total={total} />
        </div>
      </div>
    </PageTransition>
  )
}
