import { ShieldCheck, Target, CalendarDays, Sparkles } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import SmartImage from '../ui/SmartImage.jsx'
import { SITE } from '../../data/site.js'

const FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Certified coaches on every shift',
    text: 'K11, ACE and NSCA-trained coaches correct your form in real time — no more guessing from YouTube videos.',
  },
  {
    icon: Target,
    title: 'Plans built for you, not copied',
    text: 'A free fitness assessment on day one, a personalised plan, and a progress check-in every single month.',
  },
  {
    icon: CalendarDays,
    title: 'Batches that fit commuter life',
    text: 'Opening at 5:30 AM so you can train before the morning local, with evening slots till 10 PM.',
  },
  {
    icon: Sparkles,
    title: 'Clean, safe & ladies-friendly',
    text: 'Sanitised equipment, CCTV-secured premises, female trainers and a dedicated ladies-only morning batch.',
  },
]

const STATS = [
  { value: `${new Date().getFullYear() - SITE.founded}+`, label: 'Years in Tarakeswar' },
  { value: '12', label: 'Certified coaches' },
  { value: '4,500', label: 'Sq. ft. training floor' },
  { value: '60+', label: 'Classes every week' },
]

export default function WhyTrident() {
  return (
    <section className="relative border-y border-line bg-coal py-24 sm:py-32" aria-labelledby="why-heading">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2">
        <Reveal className="relative order-2 lg:order-1">
          <div className="grid grid-cols-5 gap-4">
            <SmartImage
              src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=700&q=70"
              alt="Coach guiding a member through a deadlift"
              className="col-span-3 aspect-[3/4] rounded-3xl"
            />
            <div className="col-span-2 flex flex-col gap-4 pt-12">
              <SmartImage
                src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=500&q=70"
                alt="Members training together in a group class"
                className="aspect-square rounded-3xl"
              />
              <div className="flex flex-1 flex-col justify-end rounded-3xl bg-blaze p-5 text-ink">
                <p className="font-display text-5xl leading-none">Free</p>
                <p className="mt-1 text-sm font-semibold">fitness assessment for every new member</p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHeading eyebrow="Why Trident" title="Not just a gym." accent="A training ground.">
            We started Trident because Tarakeswar deserved more than a room full of machines. Here, every member gets
            coaching, structure and a crew that notices when you don&apos;t show up.
          </SectionHeading>

          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {FEATURES.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={i * 0.06} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-blaze/40 text-blaze">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-bone">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-mute">{text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-x mt-20">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className="bg-ink p-6 sm:p-8">
              <dt className="text-xs tracking-wider text-mute uppercase">{s.label}</dt>
              <dd className="mt-2 font-display text-5xl text-bone sm:text-6xl">{s.value}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
