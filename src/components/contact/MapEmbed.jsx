import { useEffect, useState } from 'react'
import { Navigation, ShieldAlert, Check, MapPin } from 'lucide-react'
import { SITE } from '../../data/site.js'
import { getTrackerPrefs, saveTrackerPrefs, onConsentChange } from '../../utils/consent.js'
import SafeEmbed from '../ui/SafeEmbed.jsx'

/**
 * Gates the third-party Google Maps iframe behind explicit user opt-in
 * under DPDP Act (India) Section 6 so no IP/cookie data is sent to Google LLC
 * without affirmative consent, and wraps the iframe in <SafeEmbed /> so
 * restricted in-app browsers (Instagram/Facebook WebView), content blockers,
 * or network errors smoothly render a styled location fallback card instead
 * of a raw browser error (`net::ERR_BLOCKED_BY_RESPONSE`).
 */
export default function MapEmbed({ className = '' }) {
  const [allowed, setAllowed] = useState(() => Boolean(getTrackerPrefs()?.thirdPartyMaps))

  useEffect(() => {
    const sync = () => setAllowed(Boolean(getTrackerPrefs()?.thirdPartyMaps))
    return onConsentChange(sync)
  }, [])

  const enableMaps = () => {
    const current = getTrackerPrefs()
    saveTrackerPrefs({
      thirdPartyMaps: true,
      analytics: Boolean(current?.analytics),
    })
    setAllowed(true)
  }

  return (
    <div className={`group relative overflow-hidden rounded-3xl border border-line bg-steel bg-hatch ${className}`}>
      {allowed ? (
        <SafeEmbed
          title="Trident Fitness location on Google Maps"
          src={SITE.mapEmbedUrl}
          fallbackUrl={SITE.mapDirectionsUrl}
          fallbackCtaLabel="Open in Google Maps"
          iframeClassName="grayscale invert-[0.92] hue-rotate-180 contrast-[0.9] transition-[filter] duration-500 group-hover:invert-0 group-hover:hue-rotate-0 group-hover:grayscale-0"
        >
          <a
            href={SITE.mapDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-4 left-4 inline-flex h-11 items-center gap-2 rounded-full bg-blaze px-5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-blaze-dark"
          >
            <Navigation className="h-4 w-4" /> Open in Google Maps
          </a>
        </SafeEmbed>
      ) : (
        <div className="flex h-full min-h-[280px] flex-col items-center justify-center p-6 text-center">
          <div className="flex items-center gap-2">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blaze/15 text-blaze">
              <MapPin className="h-6 w-6" />
            </span>
          </div>
          <h3 className="mt-4 font-display text-2xl text-bone uppercase">Find Us Near Tarakeswar Station</h3>
          <p className="mt-1.5 max-w-xs text-xs font-medium text-bone/85">
            {SITE.address.line1}, {SITE.address.line2}
          </p>
          <p className="mt-2 max-w-sm text-[11px] leading-relaxed text-mute">
            <ShieldAlert className="mr-1 inline h-3.5 w-3.5 text-blaze align-text-bottom" />
            Interactive map embed is paused by default under the DPDP Act until you opt in, or you can open directions
            directly in Google Maps.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <a
              href={SITE.mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-blaze px-4 text-xs font-semibold text-white transition-colors hover:bg-blaze-dark"
            >
              <Navigation className="h-3.5 w-3.5" /> Open in Google Maps
            </a>
            <button
              type="button"
              onClick={enableMaps}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-ink px-4 text-xs font-semibold text-bone transition-colors hover:border-blaze"
            >
              <Check className="h-4 w-4 text-blaze" /> Load Embedded Map
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
