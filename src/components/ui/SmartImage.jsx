import { useState } from 'react'
import { TridentMark } from './Logo.jsx'

/**
 * Lazy-loaded image with a branded fallback: if the remote photo fails
 * (offline, blocked CDN), a textured placeholder shows instead of a broken icon.
 */
export default function SmartImage({ src, alt, className = '', eager = false, sizes }) {
  const [state, setState] = useState('loading')

  return (
    <div className={`relative overflow-hidden bg-steel bg-hatch ${className}`}>
      {state === 'error' ? (
        <div className="absolute inset-0 grid place-items-center text-blaze/30" role="img" aria-label={alt}>
          <TridentMark className="h-16 w-16" />
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          sizes={sizes}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'auto'}
          decoding="async"
          onLoad={() => setState('loaded')}
          onError={() => setState('error')}
          className={`h-full w-full object-cover transition-opacity duration-700 ${state === 'loaded' ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  )
}
