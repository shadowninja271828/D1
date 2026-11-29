import { Phone } from 'lucide-react'
import Reveal from '../ui/Reveal.jsx'
import Button from '../ui/Button.jsx'
import { WhatsAppIcon } from '../ui/BrandIcons.jsx'
import { TridentMark } from '../ui/Logo.jsx'
import { SITE, waLink } from '../../data/site.js'

export default function CTABanner() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-x">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-blaze px-6 py-14 text-ink sm:px-12 sm:py-20">
          <TridentMark className="pointer-events-none absolute -right-10 -bottom-16 h-80 w-80 rotate-12 text-ink/10" />
          <div className="relative max-w-2xl">
            <p className="text-xs font-bold tracking-[0.3em] uppercase">Your first session is on us</p>
            <h2 className="mt-4 font-display text-5xl leading-[0.92] uppercase sm:text-7xl">
              Stop planning. <br /> Start training.
            </h2>
            <p className="mt-5 max-w-lg text-base text-ink/75 sm:text-lg">
              Message us on WhatsApp, pick a slot, and walk in. We&apos;ll handle the assessment, the plan and the
              motivation.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={waLink()} variant="dark" size="lg">
                <WhatsAppIcon /> Book on WhatsApp
              </Button>
              <Button href={SITE.phoneHref} variant="inverse" size="lg">
                <Phone className="h-5 w-5" /> {SITE.phoneDisplay}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
