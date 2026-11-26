import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import Logo from './Logo'
import { useTheme } from '../../context/ThemeContext'

function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const isDark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="grid size-10 place-items-center rounded-full hover:bg-sunk"
    >
      {isDark ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
    </button>
  )
}

export default function Header() {
  const { scrollY } = useScroll()
  const [solid, setSolid] = useState(false)
  const { pathname } = useLocation()

  useMotionValueEvent(scrollY, 'change', (y) => setSolid(y > 40))

  // Over a dark photo hero the transparent header borrows the dark tokens, so it stays readable in light mode.
  const overHero = !solid && (pathname === '/' || pathname.startsWith('/events/'))

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-40 text-ink transition-colors duration-300 ${overHero ? 'dark' : ''} ${
        solid ? 'border-b border-line bg-bg/85 backdrop-blur-md' : 'border-b border-transparent'
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-8">
        <Logo />
        <nav className="ml-auto flex items-center gap-1 text-sm font-medium">
          <Link to="/#whats-on" className={`hidden rounded-full px-4 py-2 hover:bg-sunk sm:block ${pathname === '/' ? '' : 'text-muted'}`}>
            What’s on
          </Link>
          <Link to="/#lookbook" className="hidden rounded-full px-4 py-2 text-muted hover:bg-sunk sm:block">
            Dress the part
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </motion.header>
  )
}
