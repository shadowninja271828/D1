import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, m } from 'framer-motion'
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react'
import Logo from '../ui/Logo.jsx'
import Button from '../ui/Button.jsx'
import ThemeToggle from '../ui/ThemeToggle.jsx'
import { WhatsAppIcon } from '../ui/BrandIcons.jsx'
import { NAV_LINKS, SITE, waLink } from '../../data/site.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  // Solid background once the user scrolls; passive listener, state only flips at the threshold.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu on navigation.
  useEffect(() => setOpen(false), [pathname])

  // Lock body scroll + Escape to close while the mobile menu is open.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        open
          ? 'border-b border-line bg-ink'
          : scrolled
            ? 'border-b border-line bg-ink/90 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="container-x flex h-[72px] items-center justify-between" aria-label="Main navigation">
        <Logo onClick={() => setOpen(false)} />

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isActive ? 'text-blaze' : 'text-bone/80 hover:text-bone'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <m.span
                        layoutId="nav-underline"
                        className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-blaze"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <ThemeToggle className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
          <a
            href={SITE.phoneHref}
            className="hidden h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-bone/80 transition-colors hover:border-blaze hover:text-blaze lg:grid"
            aria-label={`Call ${SITE.phoneDisplay}`}
          >
            <Phone className="h-4 w-4" />
          </a>
          <Button
            href={waLink()}
            size="sm"
            className="h-9 px-3 text-[11px] whitespace-nowrap max-[360px]:px-2.5 max-[360px]:text-[10px] sm:h-10 sm:px-4 sm:text-sm"
          >
            Book Free Trial
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-coal/80 text-bone transition-colors hover:border-blaze hover:text-blaze sm:h-11 sm:w-11 md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-x-0 top-[72px] bottom-0 z-50 h-mobile-drawer overflow-y-auto border-t border-line bg-ink md:hidden"
          >
            <div className="container-x flex min-h-full flex-col py-8">
              <ul className="flex flex-col">
                {NAV_LINKS.map((link, i) => (
                  <m.li
                    key={link.to}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05 }}
                    className="border-b border-line"
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center justify-between py-5 font-display text-4xl uppercase ${
                          isActive ? 'text-blaze' : 'text-bone'
                        }`
                      }
                    >
                      {link.label}
                      <ArrowUpRight className="h-6 w-6 opacity-50" />
                    </NavLink>
                  </m.li>
                ))}
              </ul>

              <div className="mt-auto flex flex-col gap-3 pt-10">
                <Button href={waLink()} size="lg" className="w-full" onClick={() => setOpen(false)}>
                  <WhatsAppIcon /> Book Free Trial
                </Button>
                <Button href={SITE.phoneHref} variant="outline" size="lg" className="w-full" onClick={() => setOpen(false)}>
                  <Phone className="h-5 w-5" /> {SITE.phoneDisplay}
                </Button>
                <a
                  href={SITE.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="mt-4 block text-center text-sm text-mute transition-colors hover:text-blaze"
                >
                  {SITE.address.line1}, Tarakeswar
                </a>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}
