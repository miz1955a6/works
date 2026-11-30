import { useSyncExternalStore } from 'react'

const query = '(prefers-reduced-motion: reduce)'

function subscribe(cb: () => void) {
  if (typeof window.matchMedia !== 'function') return () => undefined
  const mql = window.matchMedia(query)
  mql.addEventListener('change', cb)
  return () => {
    mql.removeEventListener('change', cb)
  }
}

function getSnapshot() {
  return typeof window.matchMedia === 'function' && window.matchMedia(query).matches
}

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}
