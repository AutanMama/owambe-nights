import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Scrolls to the top on a new page, or to a section when the URL has a hash.
export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    const id = setTimeout(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 400)
    return () => clearTimeout(id)
  }, [pathname, hash])

  return null
}
