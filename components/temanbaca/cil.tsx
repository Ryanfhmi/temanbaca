'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import { motion, useReducedMotion, type Transition } from 'motion/react'

export type CilState = 'idle' | 'listening' | 'thinking' | 'cheer' | 'encourage' | 'wave'

type CilProps = {
  state?: CilState
  size?: number
  /** Which way Cil looks. Turn Cil toward the content it sits next to. */
  facing?: 'left' | 'right'
  className?: string
}

const COAT = '#C8875A'
const COAT_SHADE = '#AD6F45'
const BELLY = '#F6E7D2'
const INK = '#1F2933'
const BLUSH = '#F2A900'
const SPARKLE = '#FFC83D'

const BLINK_MIN_MS = 4000
const BLINK_SPREAD_MS = 2000
const BLINK_CLOSED_MS = 140

const POSE_SPRING: Transition = { type: 'spring', stiffness: 260, damping: 18 }
const STILL: Transition = { duration: 0 }

const THINKING_DOTS = [
  { x: 101, y: 20, r: 2.2 },
  { x: 108, y: 13, r: 2.7 },
  { x: 115.5, y: 6.5, r: 3.2 },
]
const SPARKLES = [
  { x: 14, y: 44, scale: 1 },
  { x: 30, y: 16, scale: 0.8 },
  { x: 110, y: 24, scale: 1.1 },
]
const STAR_PATH = 'M0 -5 L1.4 -1.4 L5 0 L1.4 1.4 L0 5 L-1.4 1.4 L-5 0 L-1.4 -1.4 Z'

/** Rotate and scale SVG parts around a point in viewBox units. */
function pivot(x: number, y: number): CSSProperties {
  return { transformBox: 'view-box', transformOrigin: `${x}px ${y}px` }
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

function Leg({ x, fill }: { x: number; fill: string }) {
  return (
    <g>
      <rect x={x} y={86} width={5.5} height={26} rx={2.75} fill={fill} />
      <rect x={x} y={107} width={5.5} height={5} rx={2} fill={INK} opacity={0.75} />
    </g>
  )
}

function Mouth({ state }: { state: CilState }) {
  switch (state) {
    case 'cheer':
      return <path d="M97.5 55.5 Q102.5 62.5 107.5 55.5 Z" fill={INK} />
    case 'listening':
      return <ellipse cx={102.5} cy={57.5} rx={1.6} ry={2} fill={INK} />
    case 'encourage':
      return <path d="M99.5 57.5 Q102.5 59.5 105.5 57" fill="none" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    default:
      return <path d="M99 56.5 Q102.5 60 106 56.5" fill="none" stroke={INK} strokeWidth={2} strokeLinecap="round" />
  }
}

/**
 * Cil, an original kancil (mouse-deer): slim legs with little hooves, a long snout, big eyes and
 * cream throat chevrons. Body, tail, head, ears and eyes are separate groups so each can move alone.
 * Under reduced motion every state is a still pose.
 */
export function Cil({ state = 'idle', size = 120, facing = 'right', className }: CilProps) {
  const reduceMotion = useReducedMotion() ?? false
  const animated = !reduceMotion
  const pose = animated ? POSE_SPRING : STILL
  const isBlinking = useBlink(animated)

  const isListening = state === 'listening'
  const isThinking = state === 'thinking'
  const isCheering = state === 'cheer'
  const isEncouraging = state === 'encourage'
  const isWaving = state === 'wave'

  const headPose = isListening
    ? { rotate: 7, x: 3 }
    : isEncouraging
      ? { rotate: -9, x: 0 }
      : isThinking
        ? { rotate: -5, x: 0 }
        : { rotate: 0, x: 0 }
  const earsUp = isListening || isCheering
  const pupilOffset = isThinking ? { x: -0.8, y: -2.6 } : { x: 0, y: 0 }

  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true" className={className}>
      <g transform={facing === 'left' ? 'translate(120 0) scale(-1 1)' : undefined}>
        <ellipse cx={58} cy={113} rx={34} ry={3.5} fill={INK} opacity={0.08} />

        {/* Whole-body hop for cheer. */}
        <motion.g
          animate={animated && isCheering ? { y: [0, -9, 0] } : { y: 0 }}
          transition={
            animated && isCheering
              ? { duration: 0.55, repeat: Infinity, repeatDelay: 0.9, ease: 'easeOut' }
              : { duration: 0.2 }
          }
        >
          {/* Body: legs, torso and belly, breathing slowly. */}
          <motion.g
            data-part="body"
            animate={animated && !isCheering ? { scaleY: [1, 1.03, 1] } : { scaleY: 1 }}
            transition={animated && !isCheering ? { duration: 3.2, repeat: Infinity, ease: 'easeInOut' } : STILL}
            style={pivot(58, 112)}
          >
            <Leg x={44} fill={COAT_SHADE} />
            <Leg x={77} fill={COAT_SHADE} />

            <motion.g
              data-part="tail"
              animate={animated && isCheering ? { rotate: [0, -22, 0] } : { rotate: 0 }}
              transition={animated && isCheering ? { duration: 0.4, repeat: Infinity, repeatDelay: 1 } : pose}
              style={pivot(26, 72)}
            >
              <ellipse cx={21} cy={65} rx={4} ry={7.5} transform="rotate(-35 21 65)" fill={COAT} />
              <ellipse cx={20} cy={66.5} rx={2} ry={5} transform="rotate(-35 20 66.5)" fill={BELLY} />
            </motion.g>

            <circle cx={38} cy={77} r={16} fill={COAT} />
            <ellipse cx={58} cy={80} rx={28} ry={16} fill={COAT} />
            <circle cx={76} cy={77} r={13} fill={COAT} />
            <ellipse cx={58} cy={90} rx={19} ry={5.5} fill={BELLY} />

            <Leg x={31} fill={COAT} />
            <motion.g
              data-part="wave-leg"
              initial={{ rotate: 0 }}
              animate={
                isWaving ? (animated ? { rotate: [0, -58, -38, -58, 0] } : { rotate: -48 }) : { rotate: 0 }
              }
              transition={
                animated && isWaving ? { duration: 1.6, repeat: Infinity, repeatDelay: 1.4, ease: 'easeInOut' } : pose
              }
              style={pivot(70.75, 88)}
            >
              <Leg x={68} fill={COAT} />
            </motion.g>
          </motion.g>

          {/* Head on its neck: leans in to listen, tilts to encourage, looks up to think. */}
          <motion.g data-part="head" animate={headPose} transition={pose} style={pivot(78, 72)}>
            <ellipse cx={80} cy={61} rx={9} ry={15} transform="rotate(25 80 61)" fill={COAT} />
            <path d="M80.5 62 Q84.5 59 88 62" fill="none" stroke={BELLY} strokeWidth={2.2} strokeLinecap="round" />
            <path d="M78.5 68 Q82.5 65 86 68" fill="none" stroke={BELLY} strokeWidth={2.2} strokeLinecap="round" />

            <motion.g data-part="ears">
              <motion.g animate={{ rotate: earsUp ? -6 : -34 }} transition={pose} style={pivot(75, 32)}>
                <ellipse cx={74} cy={22} rx={5} ry={10.5} fill={COAT_SHADE} />
              </motion.g>
              <motion.g animate={{ rotate: earsUp ? 6 : -24 }} transition={pose} style={pivot(84, 31)}>
                <ellipse cx={83} cy={20} rx={5.5} ry={11.5} fill={COAT} />
                <ellipse cx={83} cy={21.5} rx={2.6} ry={7.5} fill={BELLY} />
              </motion.g>
            </motion.g>

            <ellipse cx={86} cy={42} rx={16} ry={14} fill={COAT} />
            <ellipse cx={100.5} cy={49} rx={10.5} ry={7} transform="rotate(18 100.5 49)" fill={COAT} />
            <ellipse cx={102.5} cy={51.5} rx={7} ry={4.4} transform="rotate(18 102.5 51.5)" fill={BELLY} />
            <ellipse cx={109} cy={51.5} rx={2.9} ry={2.3} fill={INK} />
            <circle cx={91.5} cy={50} r={3.4} fill={BLUSH} opacity={0.35} />

            <motion.g
              data-part="eyes"
              animate={{ scaleY: isBlinking ? 0.1 : 1 }}
              transition={{ duration: 0.07 }}
              style={pivot(84, 40)}
            >
              <circle cx={90} cy={39.5} r={6.4} fill={BELLY} />
              <circle cx={77} cy={39.5} r={5} fill={BELLY} />
              <motion.g animate={pupilOffset} transition={pose}>
                <circle cx={91} cy={40.5} r={4.6} fill={INK} />
                <circle cx={92.6} cy={38.8} r={1.5} fill="#FFFFFF" />
                <circle cx={77.8} cy={40.5} r={3.6} fill={INK} />
                <circle cx={79} cy={39.2} r={1.1} fill="#FFFFFF" />
              </motion.g>
            </motion.g>

            <Mouth state={state} />
          </motion.g>

          {THINKING_DOTS.map((dot, index) => (
            <motion.circle
              key={dot.x}
              cx={dot.x}
              cy={dot.y}
              r={dot.r}
              fill={INK}
              initial={{ opacity: 0 }}
              animate={isThinking ? (animated ? { opacity: [0.25, 1, 0.25] } : { opacity: 1 }) : { opacity: 0 }}
              transition={
                isThinking && animated ? { duration: 1.2, repeat: Infinity, delay: index * 0.2 } : { duration: 0.2 }
              }
            />
          ))}

          {SPARKLES.map((sparkle, index) => (
            <g key={index} transform={`translate(${sparkle.x} ${sparkle.y}) scale(${sparkle.scale})`}>
              <motion.path
                d={STAR_PATH}
                fill={SPARKLE}
                initial={{ scale: 0, opacity: 0 }}
                animate={
                  isCheering
                    ? animated
                      ? { scale: [0, 1, 0], opacity: [0, 1, 0] }
                      : { scale: 1, opacity: 1 }
                    : { scale: 0, opacity: 0 }
                }
                transition={
                  isCheering && animated
                    ? { duration: 0.9, repeat: Infinity, repeatDelay: 0.6, delay: index * 0.2 }
                    : STILL
                }
              />
            </g>
          ))}
        </motion.g>
      </g>
    </svg>
  )
}
