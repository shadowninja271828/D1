import { m } from 'framer-motion'
import { ArrowRight, Star, Flame, Users } from 'lucide-react'
import Button from '../ui/Button.jsx'
import SmartImage from '../ui/SmartImage.jsx'
import { WhatsAppIcon } from '../ui/BrandIcons.jsx'
import { SITE, waLink } from '../../data/site.js'

const HERO_IMG = 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=70'
const EASE = [0.22, 1, 0.36, 1]

const LINES = [
  { text: 'Strength.', cls: 'text-bone' },
  { text: 'Stamina.', cls: 'text-outline text-bone' },
  { text: 'Skill.', cls: 'text-blaze' },
]

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: EASE },
})

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-dvh-safe items-center overflow-hidden pt-28 pb-20 sm:pb-16 lg:pt-32">
      {/* Background layers */}
      <div className="absolute inset-0 -z-10 lg:hidden">
        <SmartImage src={HERO_IMG} alt="" eager className="h-full w-full opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/85 to-ink" />
      </div>
      <div className="absolute inset-0 -z-10 bg-hatch" />
      <div className="absolute top-1/3 -left-40 -z-10 h-[28rem] w-[28rem] rounded-full bg-blaze/10 blur-[110px]" />
      <span
        aria-hidden="true"
        className="text-outline pointer-events-none absolute -bottom-6 left-1/2 -z-10 -translate-x-1/2 font-display text-[22vw] leading-none whitespace-nowrap text-bone/[0.05] uppercase select-none"
      >
        IronPeak
      </span>

      <div className="container-x grid items-center gap-12 lg:grid-cols-12">
        {/* Copy */}
        <div className="lg:col-span-7">
          <m.span
            {...fadeUp(0)}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-coal/80 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-bone/80 uppercase"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blaze opacity-75 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blaze" />
            </span>
            Now enrolling · Kothrud, Pune
          </m.span>

          <h1 className="mt-6 font-display text-[17vw] leading-[0.88] uppercase sm:text-8xl xl:text-[8.5rem]">
            {LINES.map((line, i) => (
              <span key={line.text} className="block overflow-hidden pb-1">
                <m.span
                  className={`block ${line.cls}`}
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 + i * 0.12, ease: EASE }}
                >
                  {line.text}
                </m.span>
              </span>
            ))}
          </h1>

          <m.p {...fadeUp(0.45)} className="mt-6 max-w-xl text-base leading-relaxed text-bone/75 sm:text-lg">
            Kothrud&apos;s all-in-one training ground. Kickboxing, CrossFit, HIIT, calisthenics, aerobics and adult
            sports under one roof — with certified coaches who build a plan around <em className="text-bone not-italic font-semibold">your</em> body and{' '}
            <em className="text-bone not-italic font-semibold">your</em> schedule.
          </m.p>

          <m.div {...fadeUp(0.55)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={waLink()} size="lg">
              <WhatsAppIcon /> Claim Your Free Trial
            </Button>
            <Button to="/services" variant="outline" size="lg">
              Explore Programs <ArrowRight className="h-5 w-5" />
            </Button>
          </m.div>

          <m.dl {...fadeUp(0.65)} className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
            <div>
              <dt className="text-xs tracking-wider text-mute uppercase">Google rating</dt>
              <dd className="mt-1 flex items-center gap-1 font-display text-3xl">
                {SITE.rating.score}
                <Star className="h-5 w-5 fill-blaze text-blaze" />
              </dd>
            </div>
            <div>
              <dt className="text-xs tracking-wider text-mute uppercase">Members</dt>
              <dd className="mt-1 font-display text-3xl">1,200+</dd>
            </div>
            <div>
              <dt className="text-xs tracking-wider text-mute uppercase">Programs</dt>
              <dd className="mt-1 font-display text-3xl">7</dd>
            </div>
          </m.dl>
        </div>

        {/* Visual (desktop) */}
        <m.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
          className="relative hidden lg:col-span-5 lg:block"
        >
          <div className="absolute -inset-3 rotate-3 rounded-[2rem] border border-blaze/40" />
          <SmartImage
            src={HERO_IMG}
            alt="Athlete training with heavy ropes at IronPeak Fitness"
            eager
            className="aspect-[4/5] rounded-[2rem]"
          />
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-t from-ink/70 via-transparent to-transparent" />

          <m.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.8, ease: EASE }}
            className="absolute top-10 -left-10 flex items-center gap-3 rounded-2xl border border-line bg-ink/90 p-4 shadow-2xl backdrop-blur"
          >
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-blaze text-ink">
              <Flame className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs text-mute">Next class</p>
              <p className="font-semibold">HIIT · 6:30 AM</p>
            </div>
          </m.div>

          <m.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.95, ease: EASE }}
            className="absolute -right-6 bottom-12 rounded-2xl bg-bone p-5 text-ink shadow-2xl"
          >
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <p className="text-xs font-semibold tracking-wider uppercase">This month</p>
            </div>
            <p className="mt-1 font-display text-4xl">86 new</p>
            <p className="text-xs text-ink/60">members started their journey</p>
          </m.div>
        </m.div>
      </div>
    </section>
  )
}
