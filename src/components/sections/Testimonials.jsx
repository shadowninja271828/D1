import { Quote, Star } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import { GoogleIcon } from '../ui/BrandIcons.jsx'
import { TESTIMONIALS } from '../../data/testimonials.js'
import { SITE } from '../../data/site.js'

function Stars({ className = 'h-4 w-4' }) {
  return (
    <div className="flex gap-0.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${className} fill-blaze text-blaze`} />
      ))}
    </div>
  )
}

export default function Testimonials({ limit = 6 }) {
  return (
    <section className="bg-bone py-24 text-ink sm:py-32" aria-labelledby="reviews-heading">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeading light eyebrow="Member stories" title="Real people." accent="Real results.">
            From college students to 40-something business owners — here&apos;s what Tarakeswar says about training
            at Trident.
          </SectionHeading>

          <Reveal delay={0.1} className="flex shrink-0 items-center gap-5 rounded-3xl border border-ink/10 bg-ink p-5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)]">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-bone">
              <GoogleIcon className="h-7 w-7" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-4xl leading-none text-bone">{SITE.rating.score}</span>
                <Stars />
              </div>
              <p className="mt-1 text-sm text-bone/70">{SITE.rating.count} Google reviews</p>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 columns-1 gap-6 md:columns-2 lg:columns-3">
          {TESTIMONIALS.slice(0, limit).map((t, i) => (
            <Reveal
              as="figure"
              key={t.name}
              delay={(i % 3) * 0.08}
              className="mb-6 break-inside-avoid rounded-3xl border border-line bg-ink p-7 text-bone"
            >
              <div className="flex items-center justify-between">
                <Stars className="h-3.5 w-3.5" />
                <Quote className="h-8 w-8 text-blaze/35" />
              </div>
              <blockquote className="mt-5 text-[15px] leading-relaxed text-bone/85">“{t.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-blaze font-display text-lg text-white">
                  {t.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-bone">{t.name}</p>
                  <p className="truncate text-xs text-mute">{t.role}</p>
                </div>
                <span className="ml-auto shrink-0 rounded-full bg-blaze/15 px-2.5 py-1 text-[11px] font-semibold text-blaze">
                  {t.program}
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
