'use client'

import { useEffect } from 'react'
import { applyMotionAttribute } from '@/lib/motion-preference'

/** Puts the saved "Gerakan" choice on <html> for CSS. Renders nothing. */
export function MotionAttribute() {
  useEffect(applyMotionAttribute, [])
  return null
}
