import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock, Gauge } from 'lucide-react'
import SmartImage from '../ui/SmartImage.jsx'
import { formatINR } from '../../data/programs.js'

export default function ProgramCard({ program }) {
  const { name, icon: Icon, image, short, duration, intensity, price, slug } = program
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-coal transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-blaze/60">
      <div className="relative">
        <SmartImage
          src={image}
          alt={`${name} class at Trident Fitness Tarakeswar`}
          className="aspect-[16/10] [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-coal via-coal/20 to-transparent" />
        <span className="absolute top-4 left-4 grid h-12 w-12 place-items-center rounded-2xl bg-blaze text-ink">
          <Icon className="h-6 w-6" />
        </span>
        <span className="absolute top-4 right-4 rounded-full bg-ink/80 px-3 py-1.5 text-xs font-semibold backdrop-blur">
          from <span className="text-blaze">{formatINR(price)}</span>/mo
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-3xl uppercase">{name}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-mute">{short}</p>

        <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
          <div className="flex gap-4 text-xs text-bone/70">
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-blaze" /> {duration}
            </span>
            <span className="flex items-center gap-1.5">
              <Gauge className="h-3.5 w-3.5 text-blaze" /> {intensity}
            </span>
          </div>
          <Link
            to={`/services#${slug}`}
            aria-label={`Learn more about ${name}`}
            className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors group-hover:border-blaze group-hover:bg-blaze group-hover:text-ink after:absolute after:inset-0"
          >
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  )
}
