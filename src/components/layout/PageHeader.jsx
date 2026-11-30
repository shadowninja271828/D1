import { m } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

/** Hero-style banner used at the top of inner pages. */
export default function PageHeader({ title, accent, children, crumb }) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-coal pt-36 pb-16 sm:pt-44 sm:pb-24">
      <div className="pointer-events-none absolute inset-0 bg-hatch" />
      <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-blaze/12 blur-[100px]" />
      <div className="container-x relative">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs font-medium tracking-wider text-mute uppercase">
          <Link to="/" className="hover:text-bone">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-blaze">{crumb}</span>
        </nav>
        <m.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl font-display text-5xl leading-[0.92] uppercase sm:text-7xl lg:text-8xl"
        >
          {title} {accent && <span className="text-blaze">{accent}</span>}
        </m.h1>
        {children && (
          <m.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-mute sm:text-lg"
          >
            {children}
          </m.p>
        )}
      </div>
    </section>
  )
}
