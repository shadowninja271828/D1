import { TridentMark } from '../ui/Logo.jsx'

const ITEMS = ['Kickboxing', 'CrossFit', 'HIIT', 'Calisthenics', 'Aerobics', 'Zumba', 'Adult Sports', 'Strength Training']

/** CSS-only infinite ticker (no JS animation cost). */
export default function Marquee() {
  const row = [...ITEMS, ...ITEMS]
  return (
    <div className="relative -rotate-1 overflow-hidden border-y border-ink bg-blaze py-4 text-ink" aria-hidden="true">
      <div className="animate-marquee flex w-max items-center gap-8 will-change-transform">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8 font-display text-2xl tracking-wide uppercase sm:text-3xl">
            {item}
            <TridentMark className="h-5 w-5" />
          </span>
        ))}
      </div>
    </div>
  )
}
