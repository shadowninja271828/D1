import { useEffect } from 'react'

const BASE = 'IronPeak Fitness Pune'

export default function usePageTitle(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | ${BASE}` : `${BASE} | Gym, Kickboxing, CrossFit & HIIT`
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    }
  }, [title, description])
}
