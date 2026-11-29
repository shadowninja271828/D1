import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import InquiryForm from '../contact/InquiryForm.jsx'
import ContactInfo from '../contact/ContactInfo.jsx'
import MapEmbed from '../contact/MapEmbed.jsx'

export default function ContactSection({ heading = true }) {
  return (
    <section id="contact" className="py-24 sm:py-32" aria-label="Location and contact">
      <div className="container-x">
        {heading && (
          <SectionHeading eyebrow="Find us" title="Two minutes from" accent="Tarakeswar station.">
            Drop in for a tour, call the desk, or send us your details below — your first session is completely free.
          </SectionHeading>
        )}

        <div className={`grid gap-6 lg:grid-cols-12 ${heading ? 'mt-14' : ''}`}>
          <Reveal className="flex flex-col gap-6 lg:col-span-5">
            <ContactInfo />
            <MapEmbed className="min-h-[280px] flex-1" />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <InquiryForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
