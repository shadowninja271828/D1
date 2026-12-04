import { Link } from 'react-router-dom'

export function BrandMark({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="currentColor">
      <path d="M5 24 14 8l5 9 3-5 5 12H5Z" />
    </svg>
  )
}

export default function Logo({ onClick }) {
  return (
    <Link to="/" onClick={onClick} className="group flex shrink-0 items-center gap-2 sm:gap-2.5" aria-label="IronPeak Fitness — home">
      <span className="grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-lg border border-blaze/40 bg-blaze text-white transition-transform duration-300 group-hover:-rotate-6 sm:h-10 sm:w-10">
        <BrandMark className="h-5 w-5" />
      </span>
      <span className="leading-none">
        <span className="block font-display text-xl tracking-wide uppercase">IronPeak</span>
        <span className="block text-[10px] font-semibold tracking-[0.35em] text-blaze uppercase">Fitness</span>
      </span>
    </Link>
  )
}
