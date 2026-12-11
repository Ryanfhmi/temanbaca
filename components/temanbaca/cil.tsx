'use client'

import { motion, useReducedMotion } from 'motion/react'

export type CilMood = 'idle' | 'listening' | 'thinking' | 'cheer' | 'encourage' | 'wave'

type CilProps = {
  mood?: CilMood
  size?: number
  className?: string
}

const COAT = '#C8875A'
const BELLY = '#FBF7EE'
const INK = '#1F2933'
const BLUSH = '#F2A900'
const SPARKLE = '#FFC83D'

const SPARKLE_POSITIONS = [
  { x: 12, y: 30 },
  { x: 106, y: 28 },
  { x: 98, y: 8 },
]
const THINKING_DOT_X = [84, 94, 104]
const STAR_PATH = 'M0 -5 L1.4 -1.4 L5 0 L1.4 1.4 L0 5 L-1.4 1.4 L-5 0 L-1.4 -1.4 Z'

/** Cil, an original mouse-deer (kancil) built from rounded shapes so each part can move on its own. */
export function Cil({ mood = 'idle', size = 120, className }: CilProps) {
  const reduceMotion = useReducedMotion()
  const animated = !reduceMotion
  const isListening = mood === 'listening'
  const isThinking = mood === 'thinking'
  const isCheering = mood === 'cheer'
  const isEncouraging = mood === 'encourage'
  const isWaving = mood === 'wave'

  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true" className={className}>
      <motion.g
        animate={animated && isCheering ? { y: [0, -10, 0] } : { y: 0 }}
        transition={{ duration: 0.6, repeat: isCheering && animated ? Infinity : 0, repeatDelay: 0.9, ease: 'easeOut' }}
      >
        <motion.g
          animate={animated && mood === 'idle' ? { scaleY: [1, 1.025, 1] } : { scaleY: 1 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformBox: 'view-box', transformOrigin: '60px 112px' }}
        >
          <rect x="40" y="98" width="11" height="15" rx="5.5" fill={COAT} />
          <rect x="69" y="98" width="11" height="15" rx="5.5" fill={COAT} />
          <ellipse cx="60" cy="84" rx="32" ry="25" fill={COAT} />
          <ellipse cx="60" cy="90" rx="17" ry="13" fill={BELLY} />
        </motion.g>

        <motion.g
          animate={animated && isWaving ? { rotate: [0, 22, -6, 22, 0] } : { rotate: 0 }}
          transition={{ duration: 1.8, repeat: isWaving && animated ? Infinity : 0, repeatDelay: 1.2, ease: 'easeInOut' }}
          style={{ transformBox: 'view-box', transformOrigin: '84px 84px' }}
        >
          <ellipse cx="88" cy="84" rx="6" ry="11" fill={COAT} transform="rotate(20 88 84)" />
        </motion.g>

        <motion.g
          animate={animated && isEncouraging ? { rotate: [0, -10, 0] } : { rotate: isListening ? -4 : 0 }}
          transition={{ duration: 0.9, repeat: isEncouraging && animated ? Infinity : 0, repeatDelay: 1, ease: 'easeInOut' }}
          style={{ transformBox: 'view-box', transformOrigin: '60px 76px' }}
        >
          <motion.g
            animate={{ rotate: isListening ? -18 : 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            style={{ transformBox: 'view-box', transformOrigin: '44px 42px' }}
          >
            <ellipse cx="38" cy="26" rx="8" ry="16" transform="rotate(-18 38 26)" fill={COAT} />
            <ellipse cx="38" cy="27" rx="3.6" ry="9" transform="rotate(-18 38 27)" fill={BELLY} />
          </motion.g>
          <motion.g
            animate={{ rotate: isListening ? 18 : 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            style={{ transformBox: 'view-box', transformOrigin: '76px 42px' }}
          >
            <ellipse cx="82" cy="26" rx="8" ry="16" transform="rotate(18 82 26)" fill={COAT} />
            <ellipse cx="82" cy="27" rx="3.6" ry="9" transform="rotate(18 82 27)" fill={BELLY} />
          </motion.g>

          <circle cx="60" cy="50" r="27" fill={COAT} />
          <ellipse cx="60" cy="63" rx="12" ry="9" fill={BELLY} />
          <ellipse cx="60" cy="59" rx="3.6" ry="2.6" fill={INK} />
          <circle cx="40" cy="60" r="4.5" fill={BLUSH} opacity="0.45" />
          <circle cx="80" cy="60" r="4.5" fill={BLUSH} opacity="0.45" />

          <motion.g
            animate={animated ? { scaleY: [1, 1, 0.1, 1, 1] } : { scaleY: 1 }}
            transition={{ duration: 5, repeat: Infinity, times: [0, 0.9, 0.93, 0.96, 1], ease: 'easeInOut' }}
            style={{ transformBox: 'view-box', transformOrigin: '60px 46px' }}
          >
            <circle cx="47" cy="46" r="8" fill={BELLY} />
            <circle cx="73" cy="46" r="8" fill={BELLY} />
            <motion.g animate={{ y: isThinking ? -3 : 0 }} transition={{ duration: 0.3 }}>
              <circle cx="48.5" cy="46.5" r="4.5" fill={INK} />
              <circle cx="74.5" cy="46.5" r="4.5" fill={INK} />
            </motion.g>
          </motion.g>

          {isCheering ? (
            <path d="M50 66 Q60 77 70 66" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          ) : isEncouraging ? (
            <path d="M54 68 Q60 64 66 68" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          ) : isListening ? (
            <ellipse cx="60" cy="69" rx="2.5" ry="3" fill={INK} />
          ) : (
            <path d="M55 66 Q60 70 65 66" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          )}
        </motion.g>

        {THINKING_DOT_X.map((x, index) => (
          <motion.circle
            key={x}
            cx={x}
            cy={14}
            r={3}
            fill={INK}
            initial={{ opacity: 0 }}
            animate={
              isThinking
                ? animated
                  ? { opacity: [0.2, 1, 0.2] }
                  : { opacity: 1 }
                : { opacity: 0 }
            }
            transition={{ duration: 1.2, repeat: isThinking && animated ? Infinity : 0, delay: index * 0.2 }}
          />
        ))}

        {SPARKLE_POSITIONS.map((position, index) => (
          <g key={index} transform={`translate(${position.x} ${position.y})`}>
            <motion.path
              d={STAR_PATH}
              fill={SPARKLE}
              initial={{ scale: 0, opacity: 0 }}
              animate={
                isCheering && animated ? { scale: [0, 1, 0], opacity: [0, 1, 0] } : { scale: 0, opacity: 0 }
              }
              transition={{ duration: 0.9, repeat: isCheering && animated ? Infinity : 0, repeatDelay: 0.6, delay: index * 0.2 }}
            />
          </g>
        ))}
      </motion.g>
    </svg>
  )
}
