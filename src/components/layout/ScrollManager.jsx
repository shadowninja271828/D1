import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Scrolls to top on route change, or to the element matching the URL hash
 * (e.g. /services#kickboxing) once the lazily-loaded page has rendered.
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      return
    }
    let tries = 0
    const id = decodeURIComponent(hash.slice(1))
    const tick = () => {
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else if (tries++ < 20) {
        setTimeout(tick, 50)
      }
    }
    tick()
  }, [pathname, hash])

  return null
}
