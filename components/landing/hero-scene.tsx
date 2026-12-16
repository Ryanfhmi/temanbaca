'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Pause, Play } from 'lucide-react'
import { motion, useInView } from 'motion/react'
import { useCalmMotion } from '@/hooks/use-calm-motion'
import type { LandingCopy } from '@/lib/landing-copy'
import { isMotionCalm } from '@/lib/motion-preference'
import { DURATION, EASE_OUT } from '@/lib/motion-tokens'
import { CilWithBook, type CilPhase } from './cil-with-book'
import { SyllableTile, type TileTone } from './syllable-tile'

type HeroSceneProps = {
  copy: LandingCopy['hero']
}

type Drift = { x: number; y: number; seconds: number }

const TILES: { text: string; tone: TileTone; place: string; drift: Drift }[] = [
  { text: 'ba', tone: 'cream', place: 'left-[1%] top-[20%]', drift: { x: 6, y: -12, seconds: 7 } },
  { text: 'ca', tone: 'senja', place: 'right-[6%] top-[3%]', drift: { x: -8, y: 10, seconds: 8 } },
  { text: 'ma', tone: 'senja-soft', place: 'left-0 top-[50%]', drift: { x: 8, y: 10, seconds: 9 } },
  { text: 'ta', tone: 'cream', place: 'right-0 top-[33%]', drift: { x: -6, y: -12, seconds: 7.5 } },
  { text: 'ri', tone: 'senja', place: 'left-[14%] -top-[3%]', drift: { x: -8, y: 8, seconds: 8.5 } },
  { text: 'ku', tone: 'senja-soft', place: 'right-[1%] top-[62%]', drift: { x: 6, y: 10, seconds: 9.5 } },
]

const INTRO_MS = 1700
const REACTION_MS = 700
const CIL_DELAY_S = 0.2
const TILES_DELAY_S = 0.5
const SUN_SPRING = { type: 'spring', duration: 0.6, bounce: 0.25 } as const
const CIL_SPRING = { type: 'spring', duration: 0.65, bounce: 0.35, delay: CIL_DELAY_S } as const
const FADE = { duration: DURATION.slow, ease: EASE_OUT }
const STILL = { duration: 0 }

/**
 * The sun rises, then Cil pops up, wobbles both ears, blinks and waves, once. After that only the tiles drift,
 * and they stop when the hero is off screen or paused. With calm motion the scene fades in and stays still.
 * The section's hill sits between the sun (z-0) and Cil (z-20), so this must not become a stacking context.
 */
export function HeroScene({ copy }: HeroSceneProps) {
  const ref = useRef<HTMLDivElement>(null)
  const calm = useCalmMotion()
  const isInView = useInView(ref)
  const [isShown, setIsShown] = useState(false)
  const [phase, setPhase] = useState<CilPhase>('rest')
  const [isSmiling, setIsSmiling] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    setIsShown(true)
    if (isMotionCalm()) return
    setPhase('intro')
    const timer = window.setTimeout(() => setPhase('rest'), INTRO_MS)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!isSmiling) return
    const timer = window.setTimeout(() => {
      setIsSmiling(false)
      setPhase('rest')
    }, REACTION_MS)
    return () => window.clearTimeout(timer)
  }, [isSmiling])

  const react = () => {
    if (isSmiling || phase === 'intro') return
    setIsSmiling(true)
    if (!calm) setPhase('react')
  }

  const isMoving = isInView && !isPaused && !calm

  return (
    <div ref={ref} className="relative mx-auto flex w-full max-w-[20rem] justify-center sm:max-w-[24rem] lg:max-w-[30rem]">
      <noscript>
        <style>{'.hero-piece{opacity:1!important;transform:none!important}'}</style>
      </noscript>

      <motion.div
        aria-hidden="true"
        className="hero-piece absolute inset-x-[8%] bottom-[6%] z-0 aspect-square origin-bottom rounded-full bg-primary"
        initial={{ opacity: 0, scale: 0 }}
        animate={isShown ? { opacity: 1, scale: 1 } : undefined}
        transition={calm ? { scale: STILL, opacity: FADE } : { scale: SUN_SPRING, opacity: { duration: 0.1 } }}
      />

      <motion.div
        className="hero-piece relative z-20 w-[68%]"
        initial={{ opacity: 0, y: '115%' }}
        animate={isShown ? { opacity: 1, y: 0 } : undefined}
        transition={calm ? { y: STILL, opacity: FADE } : { y: CIL_SPRING, opacity: { duration: 0.05, delay: CIL_DELAY_S } }}
      >
        <button
          type="button"
          onClick={react}
          aria-label={copy.greet}
          className="press-3d block w-full rounded-3xl focus-visible:outline-offset-4"
        >
          <CilWithBook phase={phase} smiling={isSmiling} blinks={isMoving} className="block h-auto w-full" />
        </button>
        <span role="status" className="sr-only">
          {isSmiling ? copy.greeted : ''}
        </span>
      </motion.div>

      <div aria-hidden="true">
        {TILES.map(({ text, tone, place, drift }, index) => (
          <motion.span
            key={text}
            className={`hero-piece pointer-events-none absolute z-20 ${place}`}
            initial={{ opacity: 0 }}
            animate={isShown ? { opacity: 1 } : undefined}
            transition={{ ...FADE, delay: calm ? 0 : TILES_DELAY_S + index * 0.08 }}
          >
            <span
              className={calm ? 'block' : 'tile-drift block'}
              style={
                {
                  '--drift-x': `${drift.x}px`,
                  '--drift-y': `${drift.y}px`,
                  '--drift-s': `${drift.seconds}s`,
                  animationPlayState: isMoving ? 'running' : 'paused',
                } as CSSProperties
              }
            >
              <SyllableTile tone={tone} className="lg:min-h-14 lg:min-w-16 lg:text-3xl">
                {text}
              </SyllableTile>
            </span>
          </motion.span>
        ))}
      </div>

      <button
        type="button"
        aria-label={isPaused ? copy.resume : copy.pause}
        onClick={() => setIsPaused(!isPaused)}
        className="absolute -right-2 bottom-0 z-20 flex size-12 items-center justify-center rounded-full bg-background hover:bg-secondary focus-visible:outline-offset-4 motion-reduce:hidden"
      >
        {isPaused ? <Play aria-hidden="true" className="size-5" /> : <Pause aria-hidden="true" className="size-5" />}
      </button>
    </div>
  )
}
