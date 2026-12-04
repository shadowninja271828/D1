import { useState } from 'react'
import { m } from 'framer-motion'
import { Check } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import Button from '../ui/Button.jsx'
import { PLANS } from '../../data/plans.js'
import { formatINR } from '../../data/programs.js'
import { waLink } from '../../data/site.js'

const CYCLES = [
  { id: 'monthly', label: 'Monthly' },
  { id: 'quarterly', label: 'Quarterly', note: 'Save up to 15%' },
]

export default function Pricing() {
  const [cycle, setCycle] = useState('monthly')

  return (
    <section id="pricing" className="py-24 sm:py-32" aria-labelledby="pricing-heading">
      <div className="container-x">
        <SectionHeading align="center" eyebrow="Membership" title="Honest pricing." accent="Zero hidden fees.">
          No joining-fee traps, no lock-in contracts. Start with a free trial, then pick the plan that fits.
        </SectionHeading>

        <Reveal className="mt-10 flex justify-center">
          <div role="tablist" aria-label="Billing cycle" className="relative inline-flex rounded-full border border-line bg-coal p-1.5">
            {CYCLES.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={cycle === c.id}
                onClick={() => setCycle(c.id)}
                className={`relative z-10 flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors ${
                  cycle === c.id ? 'text-ink' : 'text-bone/70 hover:text-bone'
                }`}
              >
                {cycle === c.id && (
                  <m.span
                    layoutId="cycle-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-blaze"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
                {c.label}
                {c.note && (
                  <span className={`hidden text-[11px] sm:inline ${cycle === c.id ? 'text-ink/70' : 'text-blaze'}`}>{c.note}</span>
                )}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan, i) => {
            const price = plan[cycle]
            const hl = plan.highlight
            return (
              <Reveal
                key={plan.name}
                delay={i * 0.08}
                className={`relative flex flex-col rounded-3xl border p-8 ${
                  hl ? 'border-blaze bg-blaze text-ink lg:-translate-y-4' : 'border-line bg-coal'
                }`}
              >
                {hl && (
                  <span className="absolute -top-3 left-8 rounded-full bg-ink px-3 py-1 text-[11px] font-bold tracking-wider text-blaze uppercase">
                    Most popular
                  </span>
                )}
                <h3 className="font-display text-3xl uppercase">{plan.name}</h3>
                <p className={`mt-2 text-sm ${hl ? 'text-ink/70' : 'text-mute'}`}>{plan.blurb}</p>

                <p className="mt-8 flex items-end gap-1">
                  <span className="font-display text-6xl leading-none">{formatINR(price)}</span>
                  <span className={`pb-1 text-sm ${hl ? 'text-ink/70' : 'text-mute'}`}>
                    /{cycle === 'monthly' ? 'month' : '3 months'}
                  </span>
                </p>

                <ul className="mt-8 flex-1 space-y-3.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-3 text-sm">
                      <Check className={`mt-0.5 h-4 w-4 shrink-0 ${hl ? 'text-ink' : 'text-blaze'}`} />
                      <span className={hl ? 'text-ink/85' : 'text-bone/85'}>{f}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  href={waLink(`Hi IronPeak Fitness! I'm interested in the ${plan.name} plan (${cycle}). Can I book a free trial first?`)}
                  variant={hl ? 'dark' : 'outline'}
                  className="mt-10 w-full"
                >
                  Start with a free trial
                </Button>
              </Reveal>
            )
          })}
        </div>

        <p className="mt-10 text-center text-sm text-mute">
          Student discount of 10% on all plans with a valid college ID. Couple & family plans available at the front desk.
        </p>
      </div>
    </section>
  )
}
