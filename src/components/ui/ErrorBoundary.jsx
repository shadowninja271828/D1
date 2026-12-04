import { Component } from 'react'
import { AlertTriangle, RefreshCw, Navigation, Phone } from 'lucide-react'
import { SITE, waLink } from '../../data/site.js'
import { WhatsAppIcon } from './BrandIcons.jsx'

/**
 * Global & section-level React Error Boundary so unexpected runtime or third-party
 * widget errors in restricted in-app browsers never expose a blank page or raw crash.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
    this.handleReset = this.handleReset.bind(this)
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    if (typeof console !== 'undefined' && console.error) {
      console.error('[IronPeak ErrorBoundary]', error, info)
    }
  }

  handleReset() {
    this.setState({ hasError: false })
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children
    }

    if (this.props.fallback) {
      return typeof this.props.fallback === 'function'
        ? this.props.fallback({ reset: this.handleReset })
        : this.props.fallback
    }

    return (
      <div
        role="alert"
        className="flex min-h-dvh-safe flex-col items-center justify-center bg-ink px-6 py-16 text-center text-bone"
      >
        <div className="max-w-lg rounded-3xl border border-line bg-coal p-8 shadow-2xl">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-blaze/15 text-blaze">
            <AlertTriangle className="h-7 w-7" />
          </span>
          <span className="mt-4 block text-xs font-semibold tracking-[0.22em] text-blaze uppercase">
            {SITE.name} · Kothrud, Pune
          </span>
          <h1 className="mt-2 font-display text-4xl uppercase">Something interrupted this view</h1>
          <p className="mt-3 text-sm leading-relaxed text-mute">
            Your browser or in-app viewer blocked part of the page. You can reload the view or reach our front desk
            directly below.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                this.handleReset()
                window.location.reload()
              }}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-blaze px-5 text-xs font-semibold tracking-wide text-white uppercase transition-colors hover:bg-blaze-dark"
            >
              <RefreshCw className="h-4 w-4" /> Reload page
            </button>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#25D366] px-5 text-xs font-semibold tracking-wide text-ink uppercase"
            >
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp Desk
            </a>
            <a
              href={SITE.mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-ink px-5 text-xs font-semibold tracking-wide text-bone uppercase transition-colors hover:border-blaze"
            >
              <Navigation className="h-4 w-4 text-blaze" /> Open in Google Maps
            </a>
            <a
              href={SITE.phoneHref}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-ink px-5 text-xs font-semibold tracking-wide text-bone uppercase transition-colors hover:border-blaze"
            >
              <Phone className="h-4 w-4 text-blaze" /> {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    )
  }
}
