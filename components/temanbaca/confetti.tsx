'use client'

import { motion } from 'motion/react'
import { useCalmMotion } from '@/hooks/use-calm-motion'
import { Star } from 'lucide-react'
import { EASE_OUT } from '@/lib/motion-tokens'

type Piece = { x: number; y: number; rotate: number; shape: 'star' | 'blob' }

const PIECES: Piece[] = [
  { x: -150, y: -110, rotate: 160, shape: 'star' },
  { x: -118, y: -160, rotate: -90, shape: 'blob' },
  { x: -70, y: -190, rotate: 120, shape: 'star' },
  { x: -28, y: -150, rotate: 60, shape: 'blob' },
  { x: 14, y: -200, rotate: -140, shape: 'star' },
  { x: 60, y: -160, rotate: 90, shape: 'blob' },
  { x: 104, y: -190, rotate: 200, shape: 'star' },
  { x: 140, y: -120, rotate: -60, shape: 'blob' },
  { x: -170, y: -40, rotate: 40, shape: 'blob' },
  { x: 170, y: -50, rotate: -120, shape: 'star' },
]

/** One-off celebration: stars and blobs fly out once and fade. Skipped when motion is calm. */
export function Confetti() {
  const calm = useCalmMotion()
  if (calm) return null

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-1/2 top-1/3">
        {PIECES.map((piece, index) => (
          <motion.span
            key={index}
            className={`absolute left-0 top-0 flex items-center justify-center ${
              piece.shape === 'star' ? 'text-cil-brown' : 'size-3 rounded-full bg-primary-pressed'
            }`}
            initial={{ x: 0, y: 0, rotate: 0, scale: 0.4, opacity: 1 }}
            animate={{ x: piece.x, y: piece.y, rotate: piece.rotate, scale: 1, opacity: 0 }}
            transition={{ duration: 1.5, ease: EASE_OUT }}
          >
            {piece.shape === 'star' && <Star className="size-5 fill-primary" />}
          </motion.span>
        ))}
      </div>
    </div>
  )
}
