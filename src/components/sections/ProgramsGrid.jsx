import { ArrowRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import Button from '../ui/Button.jsx'
import ProgramCard from './ProgramCard.jsx'
import { PROGRAMS } from '../../data/programs.js'

export default function ProgramsGrid({ limit = 6 }) {
  const items = PROGRAMS.slice(0, limit)
  return (
    <section className="py-24 sm:py-32" aria-labelledby="programs-heading">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="What we train" title="Seven ways to" accent="get stronger.">
            Whether you want to throw your first punch, nail your first pull-up or simply drop the weight and keep it
            off — there&apos;s a coached program built for it.
          </SectionHeading>
          <Reveal delay={0.1} className="shrink-0">
            <Button to="/services" variant="outline">
              All programs & schedules <ArrowRight className="h-4 w-4" />
            </Button>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.08} className="h-full">
              <ProgramCard program={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
