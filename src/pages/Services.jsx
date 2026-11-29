import { Clock, Gauge, CalendarDays, Check } from 'lucide-react'
import PageHeader from '../components/layout/PageHeader.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SmartImage from '../components/ui/SmartImage.jsx'
import Button from '../components/ui/Button.jsx'
import Pricing from '../components/sections/Pricing.jsx'
import CTABanner from '../components/sections/CTABanner.jsx'
import { WhatsAppIcon } from '../components/ui/BrandIcons.jsx'
import { PROGRAMS, formatINR } from '../data/programs.js'
import { waLink } from '../data/site.js'
import usePageTitle from '../hooks/usePageTitle.js'

const TIMETABLE = [
  { slot: '6:00 AM', mon: 'CrossFit / Calisthenics', tue: 'Gym Floor', wed: 'CrossFit / Calisthenics', thu: 'Gym Floor', fri: 'CrossFit / Calisthenics', sat: 'CrossFit & Adult Sports' },
  { slot: '6:30 AM', mon: 'Strength Plan', tue: 'HIIT Class', wed: 'Strength Plan', thu: 'HIIT Class', fri: 'Strength Plan', sat: 'HIIT Class' },
  { slot: '7:00 AM', mon: 'Kickboxing', tue: 'Personal Training', wed: 'Kickboxing', thu: 'Personal Training', fri: 'Kickboxing', sat: 'Adult Sports League' },
  { slot: '7:30 AM', mon: 'Aerobics (Ladies)', tue: 'Aerobics (Ladies)', wed: 'Aerobics (Ladies)', thu: 'Aerobics (Ladies)', fri: 'Aerobics (Ladies)', sat: 'Zumba Party' },
  { slot: '5:30 PM', mon: 'Aerobics & Zumba', tue: 'Aerobics & Zumba', wed: 'Aerobics & Zumba', thu: 'Aerobics & Zumba', fri: 'Aerobics & Zumba', sat: 'Aerobics & Zumba' },
  { slot: '6:00 PM', mon: 'CrossFit WOD', tue: 'CrossFit WOD', wed: 'CrossFit WOD', thu: 'CrossFit WOD', fri: 'CrossFit WOD', sat: 'CrossFit Team WOD' },
  { slot: '6:30 PM', mon: 'Gym Floor Coach', tue: 'HIIT Class', wed: 'Gym Floor Coach', thu: 'HIIT Class', fri: 'Gym Floor Coach', sat: 'HIIT Class' },
  { slot: '7:00 PM', mon: 'Kickboxing', tue: 'Strength Circuit', wed: 'Kickboxing', thu: 'Strength Circuit', fri: 'Kickboxing', sat: 'Open Sparring / Pads' },
  { slot: '8:00 PM', mon: 'Calisthenics', tue: 'Open Gym Floor', wed: 'Calisthenics', thu: 'Open Gym Floor', fri: 'Calisthenics', sat: 'Open Gym Floor' },
]

export default function Services() {
  usePageTitle(
    'Training Programs & Class Schedule',
    'Explore Kickboxing, CrossFit, HIIT, Calisthenics, Aerobics, Adult Sports and Strength Training at Trident Fitness Tarakeswar. View batches and pricing.',
  )

  return (
    <>
      <PageHeader crumb="Programs" title="Seven disciplines." accent="One roof.">
        Every class at Trident is coach-led, scaled to your current fitness level, and designed to build real capability.
        Jump straight to a discipline below or book a free trial in any batch.
      </PageHeader>

      {/* Quick jump pills */}
      <div className="sticky top-[72px] z-30 border-b border-line bg-ink/90 backdrop-blur-md">
        <div className="container-x flex gap-2 overflow-x-auto py-3.5 no-scrollbar">
          {PROGRAMS.map((p) => (
            <a
              key={p.slug}
              href={`#${p.slug}`}
              className="shrink-0 rounded-full border border-line bg-coal px-4 py-2 text-xs font-semibold tracking-wider text-bone/85 uppercase transition-colors hover:border-blaze hover:text-blaze"
            >
              {p.name}
            </a>
          ))}
        </div>
      </div>

      {/* Detailed program sections */}
      <section className="py-16 sm:py-24" aria-label="All training programs">
        <div className="container-x space-y-16 sm:space-y-24">
          {PROGRAMS.map((program, idx) => {
            const Icon = program.icon
            const even = idx % 2 === 1
            return (
              <Reveal
                as="article"
                key={program.slug}
                id={program.slug}
                className="scroll-mt-36 grid items-center gap-8 rounded-[2rem] border border-line bg-coal p-6 sm:p-10 lg:grid-cols-12 lg:gap-12"
              >
                <div className={`lg:col-span-5 ${even ? 'lg:order-2' : ''}`}>
                  <div className="relative">
                    <SmartImage
                      src={program.image}
                      alt={`${program.name} training at Trident Fitness Tarakeswar`}
                      className="aspect-[4/3] rounded-2xl"
                    />
                    <span className="absolute top-4 left-4 grid h-12 w-12 place-items-center rounded-2xl bg-blaze text-ink shadow-lg">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="absolute bottom-4 right-4 rounded-full bg-ink/90 px-4 py-1.5 text-xs font-semibold text-bone backdrop-blur">
                      Starts at <span className="text-blaze">{formatINR(program.price)}</span>/mo
                    </span>
                  </div>
                </div>

                <div className={`lg:col-span-7 ${even ? 'lg:order-1' : ''}`}>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold tracking-wider text-blaze uppercase">
                    <span>0{idx + 1}</span>
                    <span className="h-1 w-1 rounded-full bg-blaze" />
                    <span>Coached Program</span>
                  </div>

                  <h2 className="mt-2 font-display text-4xl uppercase sm:text-5xl">{program.name}</h2>
                  <p className="mt-4 text-base leading-relaxed text-bone/85">{program.long}</p>

                  {/* Specs */}
                  <div className="mt-6 grid gap-3 rounded-2xl border border-line bg-ink p-4 sm:grid-cols-3">
                    <div className="flex items-center gap-2.5 text-xs">
                      <Clock className="h-4 w-4 shrink-0 text-blaze" />
                      <div>
                        <p className="text-mute">Duration</p>
                        <p className="font-semibold text-bone">{program.duration}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs">
                      <Gauge className="h-4 w-4 shrink-0 text-blaze" />
                      <div>
                        <p className="text-mute">Intensity</p>
                        <p className="font-semibold text-bone">{program.intensity}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs">
                      <CalendarDays className="h-4 w-4 shrink-0 text-blaze" />
                      <div>
                        <p className="text-mute">Batch Timings</p>
                        <p className="font-semibold text-bone">{program.schedule}</p>
                      </div>
                    </div>
                  </div>

                  {/* Perks */}
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-3">
                    {program.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2 text-xs text-bone/80">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-blaze" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Button
                      href={waLink(
                        `Hi Trident Fitness! I want to book a free trial for ${program.name} (${program.schedule}).`,
                      )}
                    >
                      <WhatsAppIcon /> Book {program.name} Trial
                    </Button>
                    <span className="text-xs text-mute">
                      Standalone plan: <strong className="text-bone">{formatINR(program.price)}/month</strong>
                    </span>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* Weekly Timetable */}
      <section className="border-y border-line bg-coal py-24 sm:py-32" aria-labelledby="schedule-heading">
        <div className="container-x">
          <SectionHeading eyebrow="Weekly batches" title="Built around" accent="Tarakeswar's clock.">
            Early morning slots before the Kolkata local, ladies-only mid-morning sessions, and high-energy evening
            batches after work and college.
          </SectionHeading>

          <Reveal className="mt-12 overflow-x-auto rounded-3xl border border-line bg-ink">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-steel/60 text-xs font-semibold tracking-wider text-blaze uppercase">
                  <th className="py-4 px-5">Time</th>
                  <th className="py-4 px-4">Monday</th>
                  <th className="py-4 px-4">Tuesday</th>
                  <th className="py-4 px-4">Wednesday</th>
                  <th className="py-4 px-4">Thursday</th>
                  <th className="py-4 px-4">Friday</th>
                  <th className="py-4 px-4">Saturday</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {TIMETABLE.map((row) => (
                  <tr key={row.slot} className="transition-colors hover:bg-coal/60">
                    <td className="py-4 px-5 font-display text-lg text-bone whitespace-nowrap">{row.slot}</td>
                    <td className="py-4 px-4 text-bone/85">{row.mon}</td>
                    <td className="py-4 px-4 text-bone/85">{row.tue}</td>
                    <td className="py-4 px-4 text-bone/85">{row.wed}</td>
                    <td className="py-4 px-4 text-bone/85">{row.thu}</td>
                    <td className="py-4 px-4 text-bone/85">{row.fri}</td>
                    <td className="py-4 px-4 text-blaze font-medium">{row.sat}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <p className="mt-4 text-xs text-mute">
            * Open gym floor & strength training runs continuously during all operating hours (Mon–Sat 5:30 AM – 10:00 PM,
            Sun 6:00 AM – 11:00 AM).
          </p>
        </div>
      </section>

      <Pricing />
      <CTABanner />
    </>
  )
}
