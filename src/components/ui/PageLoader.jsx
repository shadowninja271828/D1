import { TridentMark } from './Logo.jsx'

export default function PageLoader() {
  return (
    <div className="grid min-h-[70vh] place-items-center" role="status" aria-label="Loading page">
      <TridentMark className="h-10 w-10 animate-pulse text-blaze" />
    </div>
  )
}
