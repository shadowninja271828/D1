import { Link } from 'react-router-dom'

export function TridentMark({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="currentColor">
      <path d="M16 2l3 5h-2v9h4V9h-2l3-5 3 5h-2v8a3 3 0 0 1-3 3h-3v10h-2V20h-3a3 3 0 0 1-3-3V9H7l3-5 3 5h-2v7h4V7h-2z" />
    </svg>
  )
}

export default function Logo({ onClick }) {
  return (
    <Link to="/" onClick={onClick} className="group flex items-center gap-2.5" aria-label="Trident Fitness — home">
      <span className="grid h-10 w-10 place-items-center rounded-lg bg-blaze text-ink transition-transform duration-300 group-hover:-rotate-6">
        <TridentMark className="h-6 w-6" />
      </span>
      <span className="leading-none">
        <span className="block font-display text-xl tracking-wide uppercase">Trident</span>
        <span className="block text-[10px] font-semibold tracking-[0.35em] text-mute uppercase">Fitness</span>
      </span>
    </Link>
  )
}
