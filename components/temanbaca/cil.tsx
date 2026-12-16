'use client'

import { useEffect, useState } from 'react'
import { motion, type MotionStyle, type Transition } from 'motion/react'
import { useCalmMotion } from '@/hooks/use-calm-motion'

export type CilState = 'idle' | 'listening' | 'thinking' | 'cheer' | 'encourage' | 'wave'
export type CilSize = 'sm' | 'md' | 'lg'
export type CilLook = 'left' | 'right' | 'center'

type CilProps = {
  state?: CilState
  /** sm 40px (reading dock), md 96px (home, practice sheet), lg 180px (completion). */
  size?: CilSize
  /** Where Cil's eyes point when the state does not set a gaze. Eyes only; the head stays front-on. */
  look?: CilLook
  /** Holds the state's still pose: no blink, no breathing. For screens where the child is reading. */
  still?: boolean
  /** Plays the pose once, then holds it: no blink, no breathing, no looping dots. For the landing page and the practice card. */
  once?: boolean
  className?: string
}

const SIZE_PX: Record<CilSize, number> = { sm: 40, md: 96, lg: 180 }

export const COAT = '#C8875A'
export const CREAM = '#F6E7D2'
export const INK = '#1F2933'
export const CHEEK = '#F2A9A0'
const SPARKLE = '#FFC83D'

/** Barely visible on purpose: about 1px at the largest size. */
const BREATH_SCALE = 1.012
const BREATH_S = 4.5

const BLINK_MIN_MS = 4000
const BLINK_SPREAD_MS = 2000
const BLINK_CLOSED_MS = 140

const POSE_SPRING: Transition = { type: 'spring', stiffness: 260, damping: 18 }
const STILL: Transition = { duration: 0 }

/** Eye offsets in viewBox units. A state gaze wins over the `look` prop. */
const LOOK_OFFSET: Record<CilLook, { x: number; y: number }> = {
  left: { x: -3, y: 0 },
  right: { x: 3, y: 0 },
  center: { x: 0, y: 0 },
}
const STATE_GAZE: Partial<Record<CilState, { x: number; y: number }>> = {
  listening: { x: 2, y: 3 },
  thinking: { x: 3, y: -3.5 },
}

/** How far a hoof travels up from below the bottom edge. */
const HOOF_RAISE = -38
const WAVE_RAISE = -44

const EYES = [
  { part: 'eye-left', cx: 46 },
  { part: 'eye-right', cx: 74 },
] as const
const EYE_Y = 58

const THINKING_DOTS = [
  { x: 99, y: 46, r: 2.2 },
  { x: 106, y: 39, r: 2.8 },
  { x: 113, y: 31, r: 3.4 },
]
const SPARKLES = [
  { x: 14, y: 50, scale: 1 },
  { x: 106, y: 52, scale: 1.1 },
  { x: 60, y: 10, scale: 0.8 },
]
/** Leaf-shaped ear drawn upright around x 40, base at y 38, then turned outward. */
export const EAR_OUTER = 'M40 3 C50 12 50 34 40 41 C30 34 30 12 40 3 Z'
export const EAR_INNER = 'M40 10 C45.5 16 45.5 30 40 35 C34.5 30 34.5 16 40 10 Z'
export const EAR_TURN = 35
const STAR_PATH = 'M0 -5 L1.4 -1.4 L5 0 L1.4 1.4 L0 5 L-1.4 1.4 L-5 0 L-1.4 -1.4 Z'

const VIEWBOX = 120

/**
 * Rotate and scale SVG parts around a point in viewBox units. Motion writes transform-origin itself
 * (overriding a plain transformOrigin), so the point goes in as originX/originY fractions of the view box.
 */
function pivot(x: number, y: number): MotionStyle {
  return { transformBox: 'view-box', originX: x / VIEWBOX, originY: y / VIEWBOX }
}

/** Blinks once every 4-6 seconds, at a random moment each time. */
function useBlink(enabled: boolean): boolean {
  const [closed, setClosed] = useState(false)

  useEffect(() => {
    if (!enabled) return
    let timer = 0
    const schedule = () => {
      timer = window.setTimeout(
        () => {
          setClosed(true)
          timer = window.setTimeout(() => {
            setClosed(false)
            schedule()
          }, BLINK_CLOSED_MS)
        },
        BLINK_MIN_MS + Math.random() * BLINK_SPREAD_MS,
      )
    }
    schedule()
    return () => {
      window.clearTimeout(timer)
      setClosed(false)
    }
  }, [enabled])

  return closed
}

/** A foreleg that rises from below the bottom edge; the dark cap with a cleft is the hoof. */
function Hoof({ x }: { x: number }) {
  return (
    <>
      <rect x={x - 5.5} y={124} width={11} height={40} rx={5.5} fill={COAT} />
      <path
        d={`M${x - 6.5} 130 V124.5 Q${x - 6.5} 120 ${x - 3.2} 120 Q${x - 0.6} 120 ${x - 0.4} 123 L${x + 0.4} 123 Q${x + 0.6} 120 ${x + 3.2} 120 Q${x + 6.5} 120 ${x + 6.5} 124.5 V130 Z`}
        fill={INK}
      />
    </>
  )
}

export function Mouth({ state }: { state: CilState }) {
  switch (state) {
    case 'cheer':
      return (
        <>
          <path d="M51 77 Q60 90 69 77 Q60 80 51 77 Z" fill={INK} />
          <ellipse cx={60} cy={81.8} rx={3.5} ry={1.6} fill={CHEEK} />
        </>
      )
    case 'listening':
      return <ellipse cx={60} cy={80} rx={2} ry={2.4} fill={INK} />
    case 'thinking':
      return <path d="M55 79.5 Q60 82 65 79 Q60 80.8 55 79.5 Z" fill={INK} />
    case 'encourage':
      return <path d="M54.5 78.5 Q60 83 65.5 78.5 Q60 81 54.5 78.5 Z" fill={INK} />
    default:
      return <path d="M53 78 Q60 85 67 78 Q60 81.5 53 78 Z" fill={INK} />
  }
}

/**
 * Cil, an original kancil (mouse-deer) drawn front-on as a head-and-shoulders bust: a round head,
 * two tall ears, solid dark eyes with two highlights, a cream muzzle and peach cheeks. Every part
 * is its own group so it can move alone; all motion is transforms only. The hooves sit below the
 * bottom edge and only rise for cheer and wave. With calm motion or `still`, each state is a still pose.
 */
export function Cil({ state = 'idle', size = 'md', look = 'center', still = false, once = false, className }: CilProps) {
  const calm = useCalmMotion()
  const animated = !calm && !still
  const loops = animated && !once
  const pose = animated ? POSE_SPRING : STILL
  const isBlinking = useBlink(loops)
  const px = SIZE_PX[size]

  const isListening = state === 'listening'
  const isThinking = state === 'thinking'
  const isCheering = state === 'cheer'
  const isEncouraging = state === 'encourage'
  const isWaving = state === 'wave'

  const gaze = STATE_GAZE[state] ?? LOOK_OFFSET[look]
  const browLift = isEncouraging ? -3.5 : isThinking ? -2 : isListening ? -1.5 : 0
  const earPerk = isListening ? -2 : 0

  return (
    <svg viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} width={px} height={px} aria-hidden="true" className={className}>
      {/* Shoulders and cream chest, cut off by the bottom edge. Idle breathes slowly. */}
      <motion.g
        data-part="shoulders"
        initial={{ scale: 1 }}
        animate={loops && state === 'idle' ? { scale: [1, BREATH_SCALE, 1] } : { scale: 1 }}
        transition={loops && state === 'idle' ? { duration: BREATH_S, repeat: Infinity, ease: 'easeInOut' } : pose}
        style={pivot(60, 120)}
      >
        <path d="M10 120 C12 100 30 92 60 92 C90 92 108 100 110 120 Z" fill={COAT} />
        <ellipse cx={60} cy={110} rx={17} ry={13} fill={CREAM} />
      </motion.g>

      {/* Everything above the neck tilts together for encourage. */}
      <motion.g
        data-part="face"
        initial={{ rotate: 0 }}
        animate={{ rotate: isEncouraging ? -8 : 0 }}
        transition={pose}
        style={pivot(60, 92)}
      >
        <motion.g
          data-part="ear-left"
          initial={{ rotate: 0, y: 0 }}
          animate={isCheering && animated ? { rotate: 0, y: [0, -5, 0] } : { rotate: isListening ? 18 : 0, y: earPerk }}
          transition={isCheering && animated ? { duration: 0.5, ease: 'easeOut' } : pose}
          style={pivot(42, 38)}
        >
          <g transform={`rotate(${-EAR_TURN} 42 38)`}>
            <path d={EAR_OUTER} fill={COAT} />
            <path d={EAR_INNER} fill={CREAM} />
          </g>
        </motion.g>
        <motion.g
          data-part="ear-right"
          initial={{ rotate: 0, y: 0 }}
          animate={isCheering && animated ? { rotate: 0, y: [0, -5, 0] } : { rotate: isListening ? 14 : 0, y: earPerk }}
          transition={isCheering && animated ? { duration: 0.5, ease: 'easeOut', delay: 0.06 } : pose}
          style={pivot(78, 38)}
        >
          <g transform={`translate(120 0) scale(-1 1) rotate(${-EAR_TURN} 42 38)`}>
            <path d={EAR_OUTER} fill={COAT} />
            <path d={EAR_INNER} fill={CREAM} />
          </g>
        </motion.g>

        <g data-part="head">
          <ellipse cx={60} cy={60} rx={33} ry={31} fill={COAT} />
        </g>

        <g data-part="cheeks">
          <ellipse cx={37} cy={73} rx={5.5} ry={3.6} fill={CHEEK} />
          <ellipse cx={83} cy={73} rx={5.5} ry={3.6} fill={CHEEK} />
        </g>

        <g data-part="muzzle">
          <ellipse cx={60} cy={77} rx={14} ry={10} fill={CREAM} />
          <ellipse cx={60} cy={71} rx={4} ry={2.8} fill={INK} />
        </g>

        {EYES.map(({ part, cx }) => (
          <g key={part} data-part={part}>
            {isCheering ? (
              <path d={`M${cx - 8} 61 Q${cx} 50 ${cx + 8} 61 Q${cx} 55.5 ${cx - 8} 61 Z`} fill={INK} />
            ) : (
              <motion.g initial={{ x: 0, y: 0 }} animate={gaze} transition={pose}>
                <motion.g
                  initial={{ scaleY: 1 }}
                  animate={{ scaleY: isBlinking ? 0.1 : 1 }}
                  transition={{ duration: 0.07 }}
                  style={pivot(cx, EYE_Y)}
                >
                  <circle cx={cx} cy={EYE_Y} r={8.5} fill={INK} />
                  <circle cx={cx + 2.6} cy={EYE_Y - 2.8} r={2.8} fill="#FBF7EE" />
                  <circle cx={cx - 2.8} cy={EYE_Y + 3} r={1.3} fill="#FBF7EE" />
                </motion.g>
              </motion.g>
            )}
          </g>
        ))}

        <motion.g data-part="brows" initial={{ y: 0 }} animate={{ y: browLift }} transition={pose}>
          <path d="M39 47 Q46 42 53 46 Q46 44.5 39 47 Z" fill={INK} />
          <path d="M81 47 Q74 42 67 46 Q74 44.5 81 47 Z" fill={INK} />
        </motion.g>

        <g data-part="mouth">
          <Mouth state={state} />
        </g>
      </motion.g>

      {THINKING_DOTS.map((dot, index) => (
        <motion.circle
          key={dot.x}
          data-part="thinking-dot"
          cx={dot.x}
          cy={dot.y}
          r={dot.r}
          fill={INK}
          initial={{ scale: 0 }}
          animate={isThinking ? (loops ? { scale: [0.7, 1.1, 0.7] } : { scale: 1 }) : { scale: 0 }}
          transition={
            isThinking && loops ? { duration: 1.2, repeat: Infinity, delay: index * 0.2 } : { duration: 0.2 }
          }
          style={pivot(dot.x, dot.y)}
        />
      ))}

      {SPARKLES.map((sparkle, index) => (
        <g key={index} transform={`translate(${sparkle.x} ${sparkle.y}) scale(${sparkle.scale})`}>
          <motion.path
            data-part="sparkle"
            d={STAR_PATH}
            fill={SPARKLE}
            initial={{ scale: 0 }}
            animate={isCheering ? (animated ? { scale: [0, 1.25, 1] } : { scale: 1 }) : { scale: 0 }}
            transition={isCheering && animated ? { duration: 0.6, delay: 0.15 + index * 0.15 } : STILL}
          />
        </g>
      ))}

      {/* Hooves wait below the bottom edge: both rise briefly for cheer, the right one waves. */}
      <motion.g
        data-part="hoof-left"
        initial={{ y: 0 }}
        animate={isCheering ? (animated ? { y: [0, HOOF_RAISE, HOOF_RAISE, 0] } : { y: HOOF_RAISE }) : { y: 0 }}
        transition={isCheering && animated ? { duration: 1.4, times: [0, 0.25, 0.75, 1] } : pose}
      >
        <Hoof x={22} />
      </motion.g>
      <motion.g
        data-part="hoof-right"
        initial={{ y: 0, rotate: 0 }}
        animate={
          isWaving
            ? animated
              ? {
                  y: [0, WAVE_RAISE, WAVE_RAISE, WAVE_RAISE, WAVE_RAISE, WAVE_RAISE, 0],
                  rotate: [0, 0, -15, 10, -15, 0, 0],
                }
              : { y: WAVE_RAISE, rotate: 0 }
            : isCheering
              ? animated
                ? { y: [0, HOOF_RAISE, HOOF_RAISE, 0], rotate: 0 }
                : { y: HOOF_RAISE, rotate: 0 }
              : { y: 0, rotate: 0 }
        }
        transition={
          isWaving && animated
            ? { duration: 2.4, times: [0, 0.15, 0.3, 0.45, 0.6, 0.8, 1], ease: 'easeInOut' }
            : isCheering && animated
              ? { duration: 1.4, times: [0, 0.25, 0.75, 1], delay: 0.08 }
              : pose
        }
        style={pivot(98, 164)}
      >
        <Hoof x={98} />
      </motion.g>
    </svg>
  )
}
