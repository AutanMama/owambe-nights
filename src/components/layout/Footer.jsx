import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-8 md:grid-cols-[1fr_auto]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-muted">Tickets and tables for the best of Lagos in December. Dress well, arrive early, dance late.</p>
        </div>
        <div className="text-sm text-muted md:text-right">
          <p>© {new Date().getFullYear()} Owambe Nights · Built by Zulkiflu Garba</p>
          <p className="mt-1">Demo project. Events, venues and people are fictional. Photos from Unsplash.</p>
        </div>
      </div>
    </footer>
  )
}
