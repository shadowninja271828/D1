import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { SpeedInsights } from '@vercel/speed-insights/react'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import ScrollManager from './ScrollManager.jsx'
import WhatsAppFloat from '../ui/WhatsAppFloat.jsx'
import ConsentBanner from '../ui/ConsentBanner.jsx'
import PageLoader from '../ui/PageLoader.jsx'
import ErrorBoundary from '../ui/ErrorBoundary.jsx'

export default function Layout() {
  return (
    <div className="flex min-h-dvh-safe max-w-[100vw] flex-col overflow-x-hidden">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-blaze focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <ScrollManager />
      <Navbar />
      <main id="main" className="flex-1">
        <ErrorBoundary>
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
      <WhatsAppFloat />
      <ConsentBanner />
      <SpeedInsights />
    </div>
  )
}
