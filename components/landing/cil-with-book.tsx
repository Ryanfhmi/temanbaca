'use client'

import { useEffect, useState } from 'react'
import { motion, type MotionStyle, type Transition } from 'motion/react'
import { CHEEK, COAT, CREAM, EAR_INNER, EAR_OUTER, EAR_TURN, INK, Mouth } from '@/components/temanbaca/cil'

/** rest: holds the book. intro: ears wobble, one blink, one wave. react: a quick ear wiggle. */
export type CilPhase = 'rest' | 'intro' | 'react'

type CilWithBookProps = {
  phase?: CilPhase
  /** The big smile, without any movement of its own. */
  smiling?: boolean
  /** Blinks now and then. Off by default, so pictures further down the page stay still. */
  blinks?: boolean
  className?: string
}

const WIDTH = 120
const HEIGHT = 158

/** A darker coat for limbs, so they stand out from the body without outlines. */
const LIMB = '#B8774E'
const COVER = '#FF9E6D'
const PAGE = '#FBF7EE'
const SUN = '#FFC83D'

const INTRO_EARS_S = 0.7
const INTRO_BLINK_MS = 1000
const INTRO_WAVE_S = 1.05
const BLINK_CLOSED_MS = 130
const BLINK_MIN_MS = 7000
const BLINK_SPREAD_MS = 5000

const ARM_REST = 12
const ARM_UP = -128
const STILL: Transition = { duration: 0 }

const EYES = [46, 74]
const EYE_Y = 58

/** Motion wants the pivot as a fraction of the view box. */
function pivot(x: number, y: number): MotionStyle {
  return { transformBox: 'view-box', originX: x / WIDTH, originY: y / HEIGHT }
}

function useRareBlink(enabled: boolean, isIntro: boolean): boolean {
  const [closed, setClosed] = useState(false)

  useEffect(() => {
    if (!enabled) return
    let timer = 0
    const blinkAfter = (delay: number) => {
      timer = window.setTimeout(() => {
        setClosed(true)
        timer = window.setTimeout(() => {
          setClosed(false)
          blinkAfter(BLINK_MIN_MS + Math.random() * BLINK_SPREAD_MS)
        }, BLINK_CLOSED_MS)
      }, delay)
    }
    blinkAfter(isIntro ? INTRO_BLINK_MS : BLINK_MIN_MS + Math.random() * BLINK_SPREAD_MS)
    return () => {
      window.clearTimeout(timer)
      setClosed(false)
    }
  }, [enabled, isIntro])

  return closed
}

function earAnimation(phase: CilPhase, side: 1 | -1): { rotate: number | number[]; transition: Transition } {
  if (phase === 'intro') {
    return { rotate: [0, -11 * side, 9 * side, -5 * side, 0], transition: { duration: 0.45, delay: INTRO_EARS_S } }
  }
  if (phase === 'react') {
    return { rotate: [0, -14 * side, 10 * side, -8 * side, 0], transition: { duration: 0.6, ease: 'easeInOut' } }
  }
  return { rotate: 0, transition: STILL }
}

/** An arm hanging from the shoulder at (x, 104), ending in a hoof. */
function Arm({ x }: { x: number }) {
  return (
    <>
      <rect x={x - 6.5} y={97} width={13} height={34} rx={6.5} fill={LIMB} />
      <path
        d={`M${x - 6.5} 126 Q${x} 123.5 ${x + 6.5} 126 V130 Q${x + 6.5} 135 ${x + 3} 135 Q${x + 0.6} 135 ${x} 131.5 Q${x - 0.6} 135 ${x - 3} 135 Q${x - 6.5} 135 ${x - 6.5} 130 Z`}
        fill={INK}
      />
    </>
  )
}

/** A folded hind leg ends in a small cloven hoof. */
function HindHoof({ x }: { x: number }) {
  return (
    <path
      d={`M${x - 11} 157 V154 Q${x - 11} 147.5 ${x - 4.5} 147.5 Q${x - 0.8} 147.5 ${x - 0.6} 152 H${x + 0.6} Q${x + 0.8} 147.5 ${x + 4.5} 147.5 Q${x + 11} 147.5 ${x + 11} 154 V157 Z`}
      fill={INK}
    />
  )
}

/** Cil sitting with a small book: the whole upper body, drawn for the landing page. The face is the app's Cil. */
export function CilWithBook({ phase = 'rest', smiling = false, blinks = false, className }: CilWithBookProps) {
  const isBlinking = useRareBlink(blinks, phase === 'intro')

  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true" className={className}>
      <g data-part="body">
        <path
          d="M60 80 C38 80 29 96 26 114 C23 132 25 146 32 153 H88 C95 146 97 132 94 114 C91 96 82 80 60 80 Z"
          fill={COAT}
        />
        <path
          d="M60 92 C49 92 46 104 46 118 C46 134 50 146 60 146 C70 146 74 134 74 118 C74 104 71 92 60 92 Z"
          fill={CREAM}
        />
        <path d="M16 154 C14 142 22 133 34 133 C45 133 52 141 51 154 Z" fill={LIMB} />
        <path d="M104 154 C106 142 98 133 86 133 C75 133 68 141 69 154 Z" fill={LIMB} />
        <HindHoof x={34} />
        <HindHoof x={86} />
      </g>

      <g data-part="head">
        {([1, -1] as const).map((side) => {
          const { rotate, transition } = earAnimation(phase, side)
          return (
            <motion.g
              key={side}
              data-part="ear"
              initial={{ rotate: 0 }}
              animate={{ rotate }}
              transition={transition}
              style={pivot(side === 1 ? 42 : 78, 38)}
            >
              <g
                transform={`${side === 1 ? '' : 'translate(120 0) scale(-1 1) '}rotate(${-EAR_TURN} 42 38)`}
              >
                <path d={EAR_OUTER} fill={COAT} />
                <path d={EAR_INNER} fill={CREAM} />
              </g>
            </motion.g>
          )
        })}
        <ellipse cx={60} cy={60} rx={33} ry={31} fill={COAT} />
        <ellipse cx={37} cy={73} rx={5.5} ry={3.6} fill={CHEEK} />
        <ellipse cx={83} cy={73} rx={5.5} ry={3.6} fill={CHEEK} />
        <ellipse cx={60} cy={77} rx={14} ry={10} fill={CREAM} />
        <ellipse cx={60} cy={71} rx={4} ry={2.8} fill={INK} />
        {EYES.map((cx) =>
          smiling ? (
            <path key={cx} d={`M${cx - 8} 61 Q${cx} 50 ${cx + 8} 61 Q${cx} 55.5 ${cx - 8} 61 Z`} fill={INK} />
          ) : (
            <motion.g
              key={cx}
              data-part="eye"
              initial={false}
              animate={{ scaleY: isBlinking ? 0.1 : 1 }}
              transition={{ duration: 0.07 }}
              style={pivot(cx, EYE_Y)}
            >
              <circle cx={cx} cy={EYE_Y} r={8.5} fill={INK} />
              <circle cx={cx + 2.6} cy={EYE_Y - 2.8} r={2.8} fill={PAGE} />
              <circle cx={cx - 2.8} cy={EYE_Y + 3} r={1.3} fill={PAGE} />
            </motion.g>
          ),
        )}
        <path d="M39 47 Q46 42 53 46 Q46 44.5 39 47 Z" fill={INK} />
        <path d="M81 47 Q74 42 67 46 Q74 44.5 81 47 Z" fill={INK} />
        <Mouth state={smiling ? 'cheer' : 'idle'} />
      </g>

      <g data-part="book" strokeLinejoin="round" strokeWidth={3}>
        <path
          d="M35 109 Q48 107 60 112 Q72 107 85 109 V134 Q72 132 60 137 Q48 132 35 134 Z"
          fill={PAGE}
          stroke={PAGE}
        />
        <path d="M35 113 Q48 111 60 116 V140 Q48 135 35 137 Z" fill={COVER} stroke={COVER} />
        <path d="M85 113 Q72 111 60 116 V140 Q72 135 85 137 Z" fill={COVER} stroke={COVER} />
        <path d="M60 116 V140" stroke={LIMB} strokeWidth={2} />
        <circle cx={72} cy={125} r={4.5} fill={SUN} />
      </g>

      <g transform={`rotate(${-ARM_REST} 32 104)`}>
        <Arm x={32} />
      </g>
      <motion.g
        data-part="arm-right"
        initial={{ rotate: ARM_REST }}
        animate={{ rotate: phase === 'intro' ? [ARM_REST, ARM_UP, ARM_UP + 22, ARM_UP - 8, ARM_REST] : ARM_REST }}
        transition={
          phase === 'intro'
            ? { duration: 0.6, delay: INTRO_WAVE_S, times: [0, 0.3, 0.5, 0.7, 1], ease: 'easeInOut' }
            : STILL
        }
        style={pivot(88, 104)}
      >
        <Arm x={88} />
      </motion.g>
    </svg>
  )
}
