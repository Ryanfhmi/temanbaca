'use client'

import { useEffect } from 'react'

/** Registers /sw.js in production only, so the dev server never serves stale cached code. */
export function ServiceWorkerRegistration() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return
    navigator.serviceWorker.register('/sw.js').catch((error: unknown) => {
      console.warn('TemanBaca offline mode is unavailable', error)
    })
  }, [])

  return null
}
