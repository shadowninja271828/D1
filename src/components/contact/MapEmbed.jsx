import { Navigation } from 'lucide-react'
import { SITE } from '../../data/site.js'

export default function MapEmbed({ className = '' }) {
  return (
    <div className={`group relative overflow-hidden rounded-3xl border border-line bg-steel bg-hatch ${className}`}>
      <iframe
        title="Trident Fitness location on Google Maps"
        src={SITE.mapEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="absolute inset-0 h-full w-full border-0 grayscale invert-[0.92] hue-rotate-180 contrast-[0.9] transition-[filter] duration-500 group-hover:invert-0 group-hover:hue-rotate-0 group-hover:grayscale-0"
      />
      <a
        href={SITE.mapDirectionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-4 left-4 inline-flex h-11 items-center gap-2 rounded-full bg-blaze px-5 text-sm font-semibold text-ink shadow-lg"
      >
        <Navigation className="h-4 w-4" /> Get directions
      </a>
    </div>
  )
}
