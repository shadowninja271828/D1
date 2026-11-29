import { Award, ShieldCheck, HeartPulse, Users, Dumbbell, Flame, Sparkles, Check } from 'lucide-react'
import PageHeader from '../components/layout/PageHeader.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SmartImage from '../components/ui/SmartImage.jsx'
import Counter from '../components/ui/Counter.jsx'
import Testimonials from '../components/sections/Testimonials.jsx'
import CTABanner from '../components/sections/CTABanner.jsx'
import { SITE } from '../data/site.js'
import usePageTitle from '../hooks/usePageTitle.js'

const COACHES = [
  {
    name: 'Subhajit Chatterjee',
    role: 'Head Coach · CrossFit & Strength',
    cert: 'NSCA-CSCS · CrossFit Level 2',
    exp: '9 yrs experience',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=700&q=70',
    bio: 'Former state-level powerlifter who founded Trident in 2019 to bring structured strength and functional coaching to Hooghly.',
  },
  {
    name: 'Arindam Roy',
    role: 'Striking & Kickboxing Coach',
    cert: 'WAKO National Medalist · K11 Certified',
    exp: '7 yrs experience',
    image: 'https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&w=700&q=70',
    bio: 'Teaches crisp pad work, footwork and real-world self-defence without the ego — equally patient with first-timers and amateur fighters.',
  },
  {
    name: 'Rituparna Sen',
    role: 'Aerobics, Zumba & HIIT Lead',
    cert: 'ACE Group Fitness · Licensed Zumba Instructor',
    exp: '6 yrs experience',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=700&q=70',
    bio: 'Runs our packed ladies-only morning batch and high-energy evening cardio classes with infectious energy and joint-safe progressions.',
  },
  {
    name: 'Debashis Kole',
    role: 'Calisthenics & Athletic Conditioning',
    cert: 'Calisthenics & Mobility Specialist',
    exp: '5 yrs experience',
    image: 'https://images.unsplash.com/photo-1583454155184-870a1f63aebc?auto=format&fit=crop&w=700&q=70',
    bio: 'Helps members unlock their first pull-up, handstand and muscle-up while leading our weekend adult sports conditioning leagues.',
  },
]

const FACILITY_ZONES = [
  {
    title: 'Heavy Iron & Power Zone',
    desc: 'Dumbbells up to 50 kg, 4 Olympic squat racks, deadlift platforms, competition bumper plates and cable towers.',
    items: ['4 power racks & platforms', 'Dumbbells 2.5 – 50 kg', 'Plate-loaded machines'],
  },
  {
    title: 'Combat & Functional Turf',
    desc: '25-metre artificial sprint turf, heavy bags, Thai pads, battle ropes, prowler sleds, plyo boxes and kettlebells.',
    items: ['6 heavy punching bags', '25m sled & sprint turf', 'Wall balls, rowers & assault bikes'],
  },
  {
    title: 'Calisthenics & Group Studio',
    desc: 'Custom 20-ft monkey bar & pull-up rig, gymnastics rings, parallettes, plus a mirrored studio for Aerobics & Zumba.',
    items: ['Custom pull-up & ring rig', 'Cushioned shock-absorbent floor', 'Dedicated lockers & clean showers'],
  },
]

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Form before ego',
    text: 'We would rather see you lift 40 kg with textbook posture than 100 kg with a rounded spine. Every rep on our floor is watched.',
  },
  {
    icon: Users,
    title: 'Built for every age',
    text: 'Our youngest member is 15, our oldest is 62. Teens prepping for sports, busy commuters, mothers and retirees all share the floor.',
  },
  {
    icon: HeartPulse,
    title: 'Consistency over shortcuts',
    text: 'No crash diets or shady fat-burners. Just sustainable strength, conditioning and practical Bengali home-food nutrition guidance.',
  },
  {
    icon: Sparkles,
    title: 'Hygiene you can see',
    text: 'Mats and benches are disinfected between every batch, air-conditioned zones stay fresh, and washrooms are inspected hourly.',
  },
]

export default function About() {
  usePageTitle(
    'About Us & Our Coaches',
    'Meet the certified coaches behind Trident Fitness Tarakeswar. Learn our story since 2019, explore our 4,500 sq. ft. facility, and see why 1,200+ locals train here.',
  )

  return (
    <>
      <PageHeader crumb="About" title="Forged in" accent="Tarakeswar.">
        Since {SITE.founded}, Trident Fitness has been Hooghly&apos;s home for serious, ego-free training — where three
        pillars meet under one roof: Strength, Stamina and Skill.
      </PageHeader>

      {/* Story Section */}
      <section className="py-24 sm:py-32">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="Our story" title="Why the three" accent="prongs matter.">
              Back in {SITE.founded}, anyone in Tarakeswar who wanted real kickboxing, CrossFit or calisthenics coaching
              had to travel all the way towards Kolkata. Local gyms had treadmills and iron, but zero structure.
            </SectionHeading>
            <Reveal delay={0.1} className="mt-6 space-y-4 text-base leading-relaxed text-mute">
              <p>
                We built <strong className="text-bone">Trident Fitness</strong> right beside Tarakeswar Railway Station
                with a simple belief: complete fitness stands on three prongs — <em className="text-bone not-italic">raw strength</em> to protect your joints and bones,{' '}
                <em className="text-bone not-italic">cardiovascular stamina</em> for daily energy, and{' '}
                <em className="text-bone not-italic">athletic skill</em> so your body moves the way it was meant to.
              </p>
              <p>
                What started with 40 founding members and two coaches has grown into a 4,500 sq. ft. training ground with
                12 certified trainers, 60+ weekly group sessions, and a community that treats newcomers like teammates from
                day one.
              </p>
            </Reveal>

            <Reveal delay={0.15} className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-8">
              <div>
                <p className="font-display text-4xl text-blaze sm:text-5xl">
                  <Counter to={1200} suffix="+" />
                </p>
                <p className="mt-1 text-xs text-mute uppercase">Locals trained</p>
              </div>
              <div>
                <p className="font-display text-4xl text-bone sm:text-5xl">
                  <Counter to={4500} />
                </p>
                <p className="mt-1 text-xs text-mute uppercase">Sq. ft. space</p>
              </div>
              <div>
                <p className="font-display text-4xl text-bone sm:text-5xl">
                  <Counter to={4.9} decimals={1} />★
                </p>
                <p className="mt-1 text-xs text-mute uppercase">Google rating</p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="relative">
              <div className="absolute -inset-3 rotate-2 rounded-[2rem] border border-blaze/40" />
              <SmartImage
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=75"
                alt="Inside the Trident Fitness training floor in Tarakeswar"
                className="aspect-[4/3] rounded-[2rem]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-y border-line bg-coal py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Our code" title="What we stand" accent="for.">
            Four rules that govern every batch, every coach and every square foot of our floor.
          </SectionHeading>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.07} className="rounded-3xl border border-line bg-ink p-7">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blaze text-ink">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 font-display text-2xl uppercase">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mute">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Coaches */}
      <section className="py-24 sm:py-32" aria-labelledby="coaches-heading">
        <div className="container-x">
          <SectionHeading eyebrow="The team" title="Coaches who know" accent="your numbers.">
            No clipboard-holders staring at their phones. Our coaches demonstrate, cue, spot and track your lifts and
            rounds every week.
          </SectionHeading>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {COACHES.map((coach, i) => (
              <Reveal
                as="article"
                key={coach.name}
                delay={i * 0.08}
                className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-coal"
              >
                <div className="relative">
                  <SmartImage
                    src={coach.image}
                    alt={`${coach.name} — ${coach.role}`}
                    className="aspect-[4/5] [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-coal via-transparent to-transparent" />
                  <span className="absolute top-4 right-4 rounded-full bg-ink/85 px-3 py-1 text-[11px] font-semibold text-blaze backdrop-blur">
                    {coach.exp}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold tracking-wider text-blaze uppercase">{coach.role}</p>
                  <h3 className="mt-1 font-display text-2xl uppercase">{coach.name}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-bone/70">
                    <Award className="h-3.5 w-3.5 text-blaze" /> {coach.cert}
                  </p>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-mute">{coach.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Facility Zones */}
      <section className="border-t border-line bg-coal py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="The floor" title="Three purpose-built" accent="training zones.">
            Designed so heavy lifters, kickboxers and group cardio classes never crowd each other out.
          </SectionHeading>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {FACILITY_ZONES.map((zone, i) => (
              <Reveal key={zone.title} delay={i * 0.08} className="flex flex-col rounded-3xl border border-line bg-ink p-8">
                <span className="font-display text-5xl text-blaze/30">0{i + 1}</span>
                <h3 className="mt-4 font-display text-3xl uppercase">{zone.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-mute">{zone.desc}</p>
                <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                  {zone.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-xs font-medium text-bone/85">
                      <Check className="h-4 w-4 text-blaze" /> {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Testimonials limit={3} />
      <CTABanner />
    </>
  )
}
