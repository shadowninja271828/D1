import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock, ShieldCheck } from 'lucide-react'
import Logo from '../ui/Logo.jsx'
import { InstagramIcon, FacebookIcon, YoutubeIcon, WhatsAppIcon } from '../ui/BrandIcons.jsx'
import { NAV_LINKS, SITE, waLink } from '../../data/site.js'
import { PROGRAMS } from '../../data/programs.js'

const SOCIALS = [
  { label: 'Instagram', href: SITE.socials.instagram, Icon: InstagramIcon },
  { label: 'Facebook', href: SITE.socials.facebook, Icon: FacebookIcon },
  { label: 'YouTube', href: SITE.socials.youtube, Icon: YoutubeIcon },
  { label: 'WhatsApp', href: waLink(), Icon: WhatsAppIcon },
]

export default function Footer() {
  const year = new Date().getFullYear()
  const go = SITE.grievanceOfficer

  return (
    <footer className="border-t border-line bg-coal pb-24 sm:pb-0">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-mute">
            Tarakeswar&apos;s all-in-one training ground since {SITE.founded}. Strength, stamina and skill — coached by
            people who know your name and your goals.
          </p>
          <ul className="mt-6 flex gap-3">
            {SOCIALS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-line text-bone/80 transition-colors hover:border-blaze hover:bg-blaze hover:text-ink"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h3 className="mb-5 text-xs font-semibold tracking-[0.25em] text-bone uppercase">Quick links</h3>
          <ul className="space-y-3 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-mute transition-colors hover:text-blaze">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/privacy" className="text-mute transition-colors hover:text-blaze">
                Privacy Notice (DPDP)
              </Link>
            </li>
            <li>
              <Link to="/privacy#data-rights" className="text-mute transition-colors hover:text-blaze">
                Data Principal Rights
              </Link>
            </li>
            <li>
              <Link to="/terms" className="text-mute transition-colors hover:text-blaze">
                Terms of Service
              </Link>
            </li>
            <li>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('trident:open-consent-manager'))}
                className="text-left text-mute transition-colors hover:text-blaze"
              >
                Manage Tracker Consent
              </button>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h3 className="mb-5 text-xs font-semibold tracking-[0.25em] text-bone uppercase">Programs</h3>
          <ul className="grid grid-cols-1 gap-3 text-sm">
            {PROGRAMS.slice(0, 6).map((p) => (
              <li key={p.slug}>
                <Link to={`/services#${p.slug}`} className="text-mute transition-colors hover:text-blaze">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h3 className="mb-5 text-xs font-semibold tracking-[0.25em] text-bone uppercase">Visit us</h3>
          <ul className="space-y-4 text-sm text-mute">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blaze" />
              <a href={SITE.mapDirectionsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-bone">
                {SITE.address.line1}
                <br />
                {SITE.address.line2}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blaze" />
              <a href={SITE.phoneHref} className="hover:text-bone">
                {SITE.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blaze" />
              <a href={`mailto:${SITE.email}`} className="hover:text-bone">
                {SITE.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-blaze" />
              <span>
                Mon–Sat {SITE.hours[0].time}
                <br />
                Sun {SITE.hours[1].time}
              </span>
            </li>
          </ul>
        </div>

        {/* Statutory DPDP Grievance Officer Block */}
        <div className="lg:col-span-3">
          <h3 className="mb-5 flex items-center gap-1.5 text-xs font-semibold tracking-[0.2em] text-blaze uppercase">
            <ShieldCheck className="h-4 w-4" /> DPDP Grievance Officer
          </h3>
          <div className="rounded-2xl border border-line bg-ink p-4 text-xs text-mute space-y-2">
            <p className="font-semibold text-bone">{go.name}</p>
            <p className="text-[11px] text-blaze">{go.designation}</p>
            <p>
              Email:{' '}
              <a href={`mailto:${go.email}`} className="text-bone underline hover:text-blaze">
                {go.email}
              </a>
            </p>
            <p>
              Phone:{' '}
              <a href={go.phoneHref} className="text-bone hover:text-blaze">
                {go.phoneDisplay}
              </a>
            </p>
            <p className="text-[11px]">
              SLA: Ack within {go.responseSlaDays} days · Resolution within {go.resolutionSlaDays} days (Sec. 13, DPDP
              Act 2023)
            </p>
            <Link
              to="/privacy#data-rights"
              className="mt-2 inline-block font-semibold text-blaze underline underline-offset-2"
            >
              Submit Data Rights / Grievance Request →
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-mute sm:flex-row">
          <p>© {year} Trident Fitness, Tarakeswar. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy" className="hover:text-blaze">
              Privacy Notice (DPDP Act)
            </Link>
            <span>·</span>
            <Link to="/terms" className="hover:text-blaze">
              Terms of Service
            </Link>
            <span>·</span>
            <Link to="/privacy#grievance-officer" className="hover:text-blaze">
              Grievance Officer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
