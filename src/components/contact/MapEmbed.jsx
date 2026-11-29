import { useEffect, useState } from 'react'
import { Navigation, ShieldAlert, Check } from 'lucide-react'
import { SITE } from '../../data/site.js'
import { getTrackerPrefs, saveTrackerPrefs, onConsentChange } from '../../utils/consent.js'

/**
 * Gates the third-party Google Maps iframe behind explicit user opt-in
 * under DPDP Act (India) Section 6 so no IP/cookie data is sent to Google LLC
 * without affirmative consent.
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
        <iframe
          title="Trident Fitness location on Google Maps"
          src={SITE.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0 grayscale invert-[0.92] hue-rotate-180 contrast-[0.9] transition-[filter] duration-500 group-hover:invert-0 group-hover:hue-rotate-0 group-hover:grayscale-0"
        />
      ) : (
        <div className="flex h-full min-h-[280px] flex-col items-center justify-center p-6 text-center">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blaze/15 text-blaze">
            <ShieldAlert className="h-6 w-6" />
          </span>
          <h3 className="mt-4 font-display text-2xl uppercase">Third-Party Map Blocked by Default</h3>
          <p className="mt-2 max-w-sm text-xs leading-relaxed text-mute">
            Loading the embedded Google Map transmits your IP address and browser headers to Google LLC. Under the DPDP
            Act, we only load it when you opt in.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={enableMaps}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-blaze px-4 text-xs font-semibold text-white transition-colors hover:bg-blaze-dark"
            >
              <Check className="h-4 w-4" /> Consent &amp; Load Map
            </button>
            <a
              href={SITE.mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-ink px-4 text-xs font-semibold text-bone transition-colors hover:border-blaze"
            >
              <Navigation className="h-3.5 w-3.5" /> Open External Map
            </a>
          </div>
        </div>
      )}

      {allowed && (
        <a
          href={SITE.mapDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-4 left-4 inline-flex h-11 items-center gap-2 rounded-full bg-blaze px-5 text-sm font-semibold text-white shadow-lg"
        >
          <Navigation className="h-4 w-4" /> Get directions
        </a>
      )}
    </div>
  )
}
