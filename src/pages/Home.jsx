import Hero from '../components/sections/Hero.jsx'
import Marquee from '../components/sections/Marquee.jsx'
import ProgramsGrid from '../components/sections/ProgramsGrid.jsx'
import WhyTrident from '../components/sections/WhyTrident.jsx'
import Testimonials from '../components/sections/Testimonials.jsx'
import Pricing from '../components/sections/Pricing.jsx'
import CTABanner from '../components/sections/CTABanner.jsx'
import ContactSection from '../components/sections/ContactSection.jsx'
import usePageTitle from '../hooks/usePageTitle.js'

export default function Home() {
  usePageTitle(
    null,
    "Trident Fitness is Tarakeswar's all-in-one training ground — kickboxing, CrossFit, HIIT, calisthenics, aerobics and adult sports with certified coaches. Book your free trial on WhatsApp.",
  )
  return (
    <>
      <Hero />
      <Marquee />
      <ProgramsGrid limit={6} />
      <WhyTrident />
      <Testimonials />
      <Pricing />
      <CTABanner />
      <ContactSection />
    </>
  )
}
