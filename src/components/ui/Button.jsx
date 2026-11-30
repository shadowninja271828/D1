import { Link } from 'react-router-dom'

const VARIANTS = {
  primary: 'bg-blaze text-white hover:bg-blaze-dark shadow-[0_10px_25px_-10px_rgba(168,85,247,0.4)]',
  outline: 'border border-bone/25 text-bone hover:border-bone hover:bg-bone hover:text-ink',
  dark: 'bg-ink text-bone hover:bg-coal hover:text-blaze',
  inverse: 'border border-ink/25 text-ink hover:bg-ink hover:text-bone',
  inkOutline: 'border-2 border-ink text-ink hover:bg-ink hover:text-bone',
  ghost: 'text-bone hover:text-blaze',
}

const SIZES = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-6 text-sm',
  lg: 'h-14 px-7 text-base',
}

/**
 * Polymorphic button: renders a router <Link> when `to` is given,
 * an external <a> when `href` is given, otherwise a <button>.
 */
export default function Button({ to, href, variant = 'primary', size = 'md', className = '', children, ...props }) {
  const cls = `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold tracking-wide uppercase transition-colors duration-200 active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none ${VARIANTS[variant]} ${SIZES[size]} ${className}`

  if (to) {
    return (
      <Link to={to} className={cls} {...props}>
        {children}
      </Link>
    )
  }
  if (href) {
    const external = /^https?:/.test(href)
    return (
      <a href={href} className={cls} {...(external && { target: '_blank', rel: 'noopener noreferrer' })} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  )
}
