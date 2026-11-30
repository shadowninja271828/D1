import { useEffect, useState, useCallback } from 'react'
import { MapPin, Navigation, RefreshCw, ExternalLink } from 'lucide-react'
import { SITE } from '../../data/site.js'
import { isInAppBrowser } from '../../utils/browser.js'

const DEFAULT_TIMEOUT_MS = 8000

/**
 * Reusable resilient wrapper for third-party embeds / external widgets.
 * - Detects offline state, load errors, timeouts, and restricted in-app WebViews
 *   (Instagram / Facebook in-app browsers that block third-party iframes with
 *   `net::ERR_BLOCKED_BY_RESPONSE` or `Web page not available`).
 * - Keeps the iframe invisible until `onLoad` fires so a raw browser error page
 *   is never exposed to the user.
 * - Renders a clean, styled dark-mode fallback card with the location pin,
 *   address, and a direct "Open in Google Maps" button (`target="_blank" rel="noopener noreferrer"`).
 */
export default function SafeEmbed({
  src,
  title,
  fallbackUrl = SITE.mapDirectionsUrl,
  fallbackCtaLabel = 'Open in Google Maps',
  timeoutMs = DEFAULT_TIMEOUT_MS,
  preferFallbackInWebView = true,
  iframeClassName = '',
  className = '',
  children,
}) {
  const [inApp] = useState(() => isInAppBrowser())
  const [forceInteractive, setForceInteractive] = useState(false)
  const [status, setStatus] = useState(() => {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return 'fallback'
    if (preferFallbackInWebView && isInAppBrowser()) return 'fallback'
    return 'loading'
  })

  const retryLoad = useCallback(() => {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setStatus('fallback')
      return
    }
    setForceInteractive(true)
    setStatus('loading')
  }, [])

  useEffect(() => {
    const handleOffline = () => setStatus('fallback')
    window.addEventListener('offline', handleOffline)
    return () => window.removeEventListener('offline', handleOffline)
  }, [])

  useEffect(() => {
    if (status !== 'loading') return undefined
    const timer = window.setTimeout(() => {
      setStatus((curr) => (curr === 'loading' ? 'fallback' : curr))
    }, timeoutMs)
    return () => window.clearTimeout(timer)
  }, [status, timeoutMs])

  const showFallback = status === 'fallback' || (preferFallbackInWebView && inApp && !forceInteractive)

  return (
    <div className={`relative h-full min-h-[280px] w-full overflow-hidden ${className}`}>
      {!showFallback && (
        <iframe
          title={title}
          src={src}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('fallback')}
          className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-500 ${
            status === 'loaded' ? 'opacity-100' : 'pointer-events-none opacity-0'
          } ${iframeClassName}`}
        />
      )}

      {/* Subtle loading skeleton while the iframe initializes, preventing raw browser flashes */}
      {!showFallback && status === 'loading' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-coal/95 p-6 text-center">
          <span className="grid h-12 w-12 animate-pulse place-items-center rounded-2xl bg-blaze/15 text-blaze">
            <MapPin className="h-6 w-6" />
          </span>
          <p className="mt-3 text-xs font-semibold tracking-wider text-mute uppercase">Loading interactive map…</p>
          <a
            href={fallbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex h-10 items-center gap-2 rounded-full border border-line bg-ink px-4 text-xs font-semibold text-bone transition-colors hover:border-blaze"
          >
            <Navigation className="h-3.5 w-3.5 text-blaze" /> {fallbackCtaLabel}
          </a>
        </div>
      )}

      {/* Styled dark-mode fallback card when blocked, timed out, offline, or in restricted WebView */}
      {showFallback && (
        <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-coal/95 p-6 text-center">
          <span className="grid h-12 w-12 place-items-center rounded-2xl border border-blaze/30 bg-blaze/15 text-blaze">
            <MapPin className="h-6 w-6" />
          </span>
          <span className="mt-3 text-[11px] font-semibold tracking-[0.22em] text-blaze uppercase">
            {SITE.name} · Location
          </span>
          <h3 className="mt-1 font-display text-2xl text-bone uppercase">Near Tarakeswar Railway Station</h3>
          <p className="mt-2 max-w-xs text-xs leading-relaxed text-mute">
            {SITE.address.line1}
            <br />
            {SITE.address.line2}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <a
              href={fallbackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-blaze px-5 text-xs font-semibold tracking-wide text-white uppercase shadow-lg transition-colors hover:bg-blaze-dark"
            >
              <Navigation className="h-4 w-4" /> {fallbackCtaLabel}
              <ExternalLink className="h-3.5 w-3.5 opacity-80" />
            </a>
            <button
              type="button"
              onClick={retryLoad}
              className="inline-flex h-11 items-center gap-1.5 rounded-full border border-line bg-ink px-4 text-xs font-semibold text-bone transition-colors hover:border-blaze"
            >
              <RefreshCw className="h-3.5 w-3.5 text-blaze" /> Load interactive preview
            </button>
          </div>
        </div>
      )}

      {status === 'loaded' && !showFallback && children}
    </div>
  )
}
