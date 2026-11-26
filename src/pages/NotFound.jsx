import { Link } from 'react-router-dom'
import PageTransition from '../components/layout/PageTransition'
import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 pt-40 sm:px-8">
        <p className="display text-[30vw] leading-none text-gold-text md:text-[16rem]">404</p>
        <h1 className="display mt-4 text-6xl">The party isn’t here</h1>
        <p className="mt-4 text-muted">This page doesn’t exist. The good news: plenty of nights do.</p>
        <Button as={Link} to="/#whats-on" className="mt-8">
          See what’s on
        </Button>
      </div>
    </PageTransition>
  )
}
