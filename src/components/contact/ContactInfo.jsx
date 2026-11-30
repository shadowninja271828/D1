import { Clock, MapPin, Phone, Mail } from 'lucide-react'
import { WhatsAppIcon } from '../ui/BrandIcons.jsx'
import { SITE, waLink } from '../../data/site.js'

export default function ContactInfo() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="rounded-3xl border border-line bg-coal p-6 sm:col-span-2">
        <div className="flex items-center gap-3">
          <Clock className="h-5 w-5 text-blaze" />
          <h3 className="text-xs font-semibold tracking-[0.25em] uppercase">Opening hours</h3>
        </div>
        <dl className="mt-5 divide-y divide-line">
          {SITE.hours.map((h) => (
            <div key={h.day} className="flex items-center justify-between gap-4 py-3 text-sm">
              <dt className="text-mute">{h.day}</dt>
              <dd className="font-semibold text-bone">{h.time}</dd>
            </div>
          ))}
        </dl>
      </div>

      <a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-4 rounded-3xl bg-[#25D366] p-6 text-ink transition-transform hover:-translate-y-0.5"
      >
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ink/10">
          <WhatsAppIcon className="h-6 w-6" />
        </span>
        <span>
          <span className="block text-xs font-semibold tracking-wider uppercase opacity-70">Chat now</span>
          <span className="block font-semibold">WhatsApp us</span>
        </span>
      </a>

      <a
        href={SITE.phoneHref}
        className="group flex items-center gap-4 rounded-3xl border border-line bg-coal p-6 transition-colors hover:border-blaze"
      >
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blaze text-ink">
          <Phone className="h-5 w-5" />
        </span>
        <span>
          <span className="block text-xs font-semibold tracking-wider text-mute uppercase">Call the desk</span>
          <span className="block font-semibold">{SITE.phoneDisplay}</span>
        </span>
      </a>

      <div className="flex gap-4 rounded-3xl border border-line bg-coal p-6 sm:col-span-2">
        <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blaze" />
        <div className="min-w-0 text-sm">
          <a
            href={SITE.mapDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block transition-colors hover:text-blaze"
          >
            <p className="font-semibold text-bone">{SITE.address.line1}</p>
            <p className="text-mute">{SITE.address.line2}</p>
          </a>
          <a
            href={`mailto:${SITE.email}`}
            className="mt-3 inline-flex items-center gap-2 break-all text-mute hover:text-blaze"
          >
            <Mail className="h-4 w-4 shrink-0" /> {SITE.email}
          </a>
        </div>
      </div>
    </div>
  )
}
