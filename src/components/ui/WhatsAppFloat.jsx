import { m } from 'framer-motion'
import { waLink } from '../../data/site.js'
import { WhatsAppIcon } from './BrandIcons.jsx'

export default function WhatsAppFloat() {
  return (
    <m.a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with IronPeak Fitness on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 20 }}
      className="group fixed right-3.5 bottom-[max(1rem,env(safe-area-inset-bottom,1rem))] z-30 flex items-center gap-2 rounded-full bg-[#25D366] p-3 text-white shadow-lg shadow-black/40 transition-transform hover:scale-105 sm:right-6 sm:bottom-6 sm:p-3.5"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-30 motion-reduce:hidden" />
      <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
      <span className="hidden pr-1 text-sm font-semibold sm:group-hover:inline">Book free trial</span>
    </m.a>
  )
}
