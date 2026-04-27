import { useInView } from 'framer-motion'
import { useRef } from 'react'

/**
 * Returns a ref and a boolean `isInView` for scroll-triggered animations.
 */
export function useScrollReveal(options = {}) {
  const ref = useRef(null)
  const isInView = useInView(ref, {
    once: true,
    margin: '0px 0px -80px 0px',
    ...options,
  })
  return { ref, isInView }
}
