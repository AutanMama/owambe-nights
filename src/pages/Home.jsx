import PageTransition from '../components/layout/PageTransition'
import Hero from '../components/home/Hero'
import DateTicker from '../components/home/DateTicker'
import FeaturedEvent from '../components/home/FeaturedEvent'
import WhatsOn from '../components/home/WhatsOn'
import Lookbook from '../components/home/Lookbook'
import useAsync from '../hooks/useAsync'
import { getEvents } from '../lib/api'

export default function Home() {
  const { status, data: events } = useAsync(getEvents, [])
  const ready = status === 'success'

  return (
    <PageTransition>
      <Hero />
      {ready && (
        <>
          <DateTicker events={events} />
          <FeaturedEvent event={events.find((e) => e.featured)} />
          <WhatsOn events={events} />
          <Lookbook />
        </>
      )}
    </PageTransition>
  )
}
