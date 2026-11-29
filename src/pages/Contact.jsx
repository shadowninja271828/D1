import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import PageHeader from '../components/layout/PageHeader.jsx'
import ContactSection from '../components/sections/ContactSection.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import usePageTitle from '../hooks/usePageTitle.js'

const FAQS = [
  {
    q: 'How does the free trial session work?',
    a: 'Message us on WhatsApp or submit the inquiry form above. We will confirm a batch slot that suits your timing. Walk in 10 minutes early with comfortable sportswear and clean indoor shoes — a coach will run a quick assessment and guide you through your first class.',
  },
  {
    q: 'I am a complete beginner. Can I join Kickboxing or CrossFit?',
    a: 'Absolutely. Over 70% of our members started as beginners. Every Kickboxing and CrossFit workout has scaled beginner progressions, and our coaches teach you foundational stance and movements on day one.',
  },
  {
    q: 'Do you have a separate batch or trainer for women?',
    a: 'Yes! We run a dedicated ladies-only Aerobics & fitness batch every morning at 7:30 AM led by our female coach Rituparna, and women train across all our mixed morning and evening batches as well.',
  },
  {
    q: 'Where exactly are you located in Tarakeswar?',
    a: 'We are on Station Road, a 2-minute walk from Tarakeswar Railway Station (Platform 1 exit towards the main road). Two-wheeler parking is available right in front of the building.',
  },
  {
    q: 'Can I pause my membership during exams or travel?',
    a: 'Quarterly and annual memberships include a free membership freeze allowance (up to 15 days on quarterly, 30 days on annual) with prior notice at the front desk.',
  },
]

export default function Contact() {
  const [openIdx, setOpenIdx] = useState(0)

  usePageTitle(
    'Contact, Location & Free Trial Booking',
    'Visit Trident Fitness on Station Road near Tarakeswar Railway Station. Check gym timings, get Google Maps directions, or book your free trial on WhatsApp.',
  )

  return (
    <>
      <PageHeader crumb="Contact" title="Walk in." accent="Start today.">
        Two minutes from Tarakeswar Railway Station. Drop by for a floor tour, call the front desk, or book your free
        trial session on WhatsApp in 30 seconds.
      </PageHeader>

      <ContactSection heading={false} />

      {/* FAQ */}
      <section className="border-t border-line bg-coal py-24 sm:py-32" aria-labelledby="faq-heading">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="FAQ" title="Got questions?" accent="Straight answers.">
              Everything people usually ask before walking in for their first session at Trident.
            </SectionHeading>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx
              return (
                <Reveal key={item.q} delay={idx * 0.05} className="rounded-2xl border border-line bg-ink">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 p-6 text-left font-semibold text-bone"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-blaze transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-line px-6 pt-4 pb-6 text-sm leading-relaxed text-mute">
                      {item.a}
                    </div>
                  )}
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
