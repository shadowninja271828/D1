import { m } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

/**
 * Lightweight scroll-reveal wrapper. Animates only opacity + transform
 * (GPU-friendly) and runs once per element.
 */
export default function Reveal({ as = 'div', delay = 0, y = 28, className = '', children, ...rest }) {
  const Comp = m[as]
  return (
    <Comp
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.6, ease: EASE, delay }}
      className={className}
      {...rest}
    >
      {children}
    </Comp>
  )
}
