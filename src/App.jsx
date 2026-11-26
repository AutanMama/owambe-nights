import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import ScrollManager from './components/layout/ScrollManager'
import Home from './pages/Home'
import Event from './pages/Event'
import Checkout from './pages/Checkout'
import Ticket from './pages/Ticket'
import NotFound from './pages/NotFound'

export default function App() {
  const location = useLocation()
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-dvh flex-col">
        <Header />
        <ScrollManager />
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/events/:id" element={<Event />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/tickets/:id" element={<Ticket />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AnimatePresence>
        </div>
        <Footer />
      </div>
    </MotionConfig>
  )
}
