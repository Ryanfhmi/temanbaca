'use client'

import { useEffect } from 'react'

/** Matches the 120ms press transition on tactile buttons, so a quick tap still shows the full press. */
const MIN_PRESS_MS = 120

/**
 * iOS Safari does not apply :active on tap, so tactile (.press-3d) buttons never pressed down there.
 * This sets `data-pressed` on the pressed button from pointer events (the `pressed:` variant in
 * globals.css matches it alongside :active) and keeps it for at least MIN_PRESS_MS. Renders nothing.
 */
export function PressState() {
  useEffect(() => {
    let pressed: HTMLElement | null = null
    let pressedAt = 0
    let releaseTimer = 0

    const release = () => {
      const element = pressed
      if (!element) return
      pressed = null
      const wait = Math.max(0, MIN_PRESS_MS - (performance.now() - pressedAt))
      releaseTimer = window.setTimeout(() => element.removeAttribute('data-pressed'), wait)
    }

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>('.press-3d') : null
      if (!target || target.matches(':disabled, [aria-disabled="true"]')) return
      window.clearTimeout(releaseTimer)
      pressed?.removeAttribute('data-pressed')
      pressed = target
      pressedAt = performance.now()
      target.setAttribute('data-pressed', '')
    }

    document.addEventListener('pointerdown', onPointerDown, { passive: true })
    document.addEventListener('pointerup', release, { passive: true })
    document.addEventListener('pointercancel', release, { passive: true })
    window.addEventListener('blur', release)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('pointerup', release)
      document.removeEventListener('pointercancel', release)
      window.removeEventListener('blur', release)
      window.clearTimeout(releaseTimer)
      pressed?.removeAttribute('data-pressed')
    }
  }, [])

  return null
}
