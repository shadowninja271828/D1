import Reveal from './Reveal.jsx'

export default function SectionHeading({ eyebrow, title, accent, children, align = 'left', light = false, className = '' }) {
  const alignCls = align === 'center' ? 'text-center mx-auto items-center' : 'items-start'
  const accentCls = light ? 'text-blaze-dark' : 'text-blaze'
  return (
    <Reveal className={`flex max-w-3xl flex-col ${alignCls} ${className}`}>
      {eyebrow && (
        <span className={`mb-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.3em] uppercase ${accentCls}`}>
          <span className="h-px w-8 bg-current" />
          {eyebrow}
        </span>
      )}
      <h2 className={`font-display text-4xl leading-[0.95] uppercase sm:text-5xl lg:text-6xl ${light ? 'text-ink' : 'text-bone'}`}>
        {title} {accent && <span className={accentCls}>{accent}</span>}
      </h2>
      {children && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? 'text-ink/70' : 'text-mute'}`}>{children}</p>
      )}
    </Reveal>
  )
}
