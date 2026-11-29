import { ArrowLeft } from 'lucide-react'
import Button from '../components/ui/Button.jsx'
import { TridentMark } from '../components/ui/Logo.jsx'
import usePageTitle from '../hooks/usePageTitle.js'

export default function NotFound() {
  usePageTitle('Page Not Found')

  return (
    <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden pt-24 pb-16">
      <div className="pointer-events-none absolute inset-0 bg-hatch" />
      <div className="container-x relative flex max-w-xl flex-col items-center text-center">
        <span className="grid h-16 w-16 place-items-center rounded-2xl bg-blaze/15 text-blaze">
          <TridentMark className="h-9 w-9" />
        </span>
        <p className="mt-6 text-xs font-semibold tracking-[0.3em] text-blaze uppercase">Error 404</p>
        <h1 className="mt-3 font-display text-6xl uppercase sm:text-7xl">Missed the rack.</h1>
        <p className="mt-4 text-base text-mute">
          The page you&apos;re looking for isn&apos;t here. Head back to the main floor or explore our training programs.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button to="/">
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Button>
          <Button to="/services" variant="outline">
            View Programs
          </Button>
        </div>
      </div>
    </section>
  )
}
