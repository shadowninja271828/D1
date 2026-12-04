import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ShieldCheck, SlidersHorizontal, X } from 'lucide-react'
import { getTrackerPrefs, saveTrackerPrefs, onConsentChange } from '../../utils/consent.js'

/**
 * DPDP Act (India) Section 5 & 6 compliant granular consent banner.
 * Non-essential third-party embeds (Google Maps iframe) and optional analytics
 * are OFF (unticked) by default until the Data Principal explicitly opts in.
 */
export default function ConsentBanner() {
  const [prefs, setPrefs] = useState(() => getTrackerPrefs())
  const [openManage, setOpenManage] = useState(false)
  const [mapsOptIn, setMapsOptIn] = useState(false)
  const [analyticsOptIn, setAnalyticsOptIn] = useState(false)

  useEffect(() => {
    const sync = () => {
      const current = getTrackerPrefs()
      setPrefs(current)
      if (current) {
        setMapsOptIn(Boolean(current.thirdPartyMaps))
        setAnalyticsOptIn(Boolean(current.analytics))
      }
    }
    const off = onConsentChange(sync)
    const openHandler = () => {
      sync()
      setOpenManage(true)
    }
    window.addEventListener('ironpeak:open-consent-manager', openHandler)
    return () => {
      off()
      window.removeEventListener('ironpeak:open-consent-manager', openHandler)
    }
  }, [])

  const showBanner = !prefs?.decided || openManage
  if (!showBanner) return null

  const handleAcceptAll = () => {
    saveTrackerPrefs({ thirdPartyMaps: true, analytics: true })
    setOpenManage(false)
  }

  const handleRejectNonEssential = () => {
    saveTrackerPrefs({ thirdPartyMaps: false, analytics: false })
    setMapsOptIn(false)
    setAnalyticsOptIn(false)
    setOpenManage(false)
  }

  const handleSaveGranular = (e) => {
    e.preventDefault()
    saveTrackerPrefs({ thirdPartyMaps: mapsOptIn, analytics: analyticsOptIn })
    setOpenManage(false)
  }

  return (
    <aside
      role="dialog"
      aria-labelledby="dpdp-banner-title"
      aria-describedby="dpdp-banner-desc"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-3xl rounded-2xl border border-line bg-coal/95 p-5 text-bone shadow-2xl backdrop-blur-md sm:inset-x-6 sm:bottom-6 sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-blaze/15 text-blaze">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <h2 id="dpdp-banner-title" className="text-sm font-semibold text-bone">
              Privacy &amp; Third-Party Services Notice (DPDP Act, India)
            </h2>
            <p className="text-[11px] text-mute">Notice Version 1.0 · Unticked by default</p>
          </div>
        </div>
        {prefs?.decided && (
          <button
            type="button"
            onClick={() => setOpenManage(false)}
            aria-label="Close privacy preferences"
            className="grid h-8 w-8 place-items-center rounded-full border border-line text-mute hover:text-bone"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <p id="dpdp-banner-desc" className="mt-3 text-xs leading-relaxed text-mute">
        We use essential local storage only to remember your light/dark theme and store your DPDP consent receipt.
        Non-essential third-party embeds (<strong className="text-bone">Google Maps interactive iframe</strong>, which
        shares your IP address and browser headers with Google LLC) are blocked until you opt in. Read our{' '}
        <Link to="/privacy" className="font-semibold text-blaze underline underline-offset-2">
          Privacy Notice
        </Link>{' '}
        or exercise your rights anytime.
      </p>

      {openManage && (
        <form onSubmit={handleSaveGranular} className="mt-4 space-y-3 rounded-xl border border-line bg-ink p-4 text-xs">
          <label className="flex items-start gap-3">
            <input type="checkbox" checked disabled className="mt-0.5 h-4 w-4 accent-blaze" />
            <span>
              <strong className="text-bone">Strictly Necessary Local Storage (Always Active)</strong>
              <span className="block text-mute">
                Stores your light/dark mode key (<code>ironpeak-theme</code>) and your timestamped DPDP consent audit
                receipts on your device. No data leaves your browser.
              </span>
            </span>
          </label>

          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={mapsOptIn}
              onChange={(e) => setMapsOptIn(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-blaze"
            />
            <span>
              <strong className="text-bone">Third-Party Interactive Map (Google Maps Embed)</strong>
              <span className="block text-mute">
                Loads the live Google Maps iframe on our Contact section. When enabled, Google LLC receives your IP
                address and device headers.
              </span>
            </span>
          </label>

          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={analyticsOptIn}
              onChange={(e) => setAnalyticsOptIn(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-blaze"
            />
            <span>
              <strong className="text-bone">Optional Performance Analytics</strong>
              <span className="block text-mute">
                Allows anonymous page-visit telemetry if analytics scripts are enabled in the future (none currently
                active).
              </span>
            </span>
          </label>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="rounded-full bg-blaze px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blaze-dark"
            >
              Save Selected Preferences
            </button>
          </div>
        </form>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setOpenManage((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-xs font-medium text-bone/85 transition-colors hover:border-blaze hover:text-blaze"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          {openManage ? 'Hide Options' : 'Granular Choices'}
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRejectNonEssential}
            className="rounded-full border border-line bg-ink px-4 py-2 text-xs font-semibold text-bone transition-colors hover:border-blaze"
          >
            Essential Only (Reject Trackers)
          </button>
          <button
            type="button"
            onClick={handleAcceptAll}
            className="rounded-full bg-blaze px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blaze-dark"
          >
            Allow Google Maps &amp; All
          </button>
        </div>
      </div>
    </aside>
  )
}
