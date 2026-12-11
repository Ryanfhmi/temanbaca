import { motion } from 'motion/react'
import { Mic, Pause, Play, RotateCcw, Square, Volume2 } from 'lucide-react'

export type KaraokeState = 'idle' | 'playing' | 'paused'

type ReadingDockProps = {
  isRecording: boolean
  elapsedMs: number
  maxDurationMs: number
  level: number
  karaoke: KaraokeState
  progress: number
  onPlay: () => void
  onPause: () => void
  onResume: () => void
  onReplay: () => void
  onStartRecording: () => void
  onStopRecording: () => void
}

const LEVEL_FACTORS = [0.5, 0.9, 0.7, 1, 0.6]
const BAR_MAX_PX = 24
const RIPPLE_DELAYS = [0, 0.8]

function formatTime(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000)
  return `${Math.floor(totalSeconds / 60)}:${String(totalSeconds % 60).padStart(2, '0')}`
}

function MicLevelBars({ level }: { level: number }) {
  return (
    <div aria-hidden="true" className="flex h-6 items-end gap-1">
      {LEVEL_FACTORS.map((factor, index) => (
        <span
          key={index}
          className="w-1.5 rounded-full bg-foreground transition-[height] duration-100 motion-reduce:transition-none"
          style={{ height: `${Math.max(6, Math.round(level * factor * BAR_MAX_PX))}px` }}
        />
      ))}
    </div>
  )
}

export function ReadingDock({
  isRecording,
  elapsedMs,
  maxDurationMs,
  level,
  karaoke,
  progress,
  onPlay,
  onPause,
  onResume,
  onReplay,
  onStartRecording,
  onStopRecording,
}: ReadingDockProps) {
  const percent = Math.round(progress * 100)
  const hint = isRecording ? 'Baca pelan-pelan saja.' : 'Tekan Mulai baca, lalu bacakan bacaan dengan suaramu.'

  return (
    <section
      aria-label="Dengar dan rekam"
      className="fixed inset-x-0 bottom-0 z-10 rounded-t-3xl bg-card px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 shadow-[0_-8px_24px_rgba(31,41,51,0.08)]"
    >
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-4">
        <div
          role="progressbar"
          aria-label="Kemajuan dengar contoh"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          className="h-2 w-full overflow-hidden rounded-full bg-muted"
        >
          <div
            className="h-full rounded-full bg-foreground transition-[width] duration-200 motion-reduce:transition-none"
            style={{ width: `${percent}%` }}
          />
        </div>

        <div className="grid grid-cols-[1fr_auto] items-center gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {karaoke === 'idle' ? (
              <button
                type="button"
                onClick={onPlay}
                disabled={isRecording}
                className="flex min-h-12 items-center gap-2 rounded-full bg-secondary px-5 text-base font-semibold transition hover:bg-muted focus-visible:outline-offset-4 disabled:opacity-50"
              >
                <Volume2 aria-hidden="true" className="size-5 shrink-0" />
                Dengar contoh
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={karaoke === 'playing' ? onPause : onResume}
                  className="flex min-h-12 items-center gap-2 rounded-full bg-secondary px-5 text-base font-semibold transition hover:bg-muted focus-visible:outline-offset-4"
                >
                  {karaoke === 'playing' ? (
                    <Pause aria-hidden="true" className="size-5 shrink-0 fill-current" />
                  ) : (
                    <Play aria-hidden="true" className="size-5 shrink-0 fill-current" />
                  )}
                  {karaoke === 'playing' ? 'Jeda' : 'Lanjut'}
                </button>
                <button
                  type="button"
                  onClick={onReplay}
                  aria-label="Ulang dari awal"
                  className="flex size-12 items-center justify-center rounded-full bg-secondary transition hover:bg-muted focus-visible:outline-offset-4"
                >
                  <RotateCcw aria-hidden="true" className="size-5" />
                </button>
              </>
            )}
          </div>

          <div className="flex flex-col items-center gap-1">
            <motion.button
              type="button"
              onClick={isRecording ? onStopRecording : onStartRecording}
              aria-label={isRecording ? 'Selesai baca' : 'Mulai baca'}
              animate={isRecording ? { scale: 1 } : { scale: [1, 1.04, 1] }}
              transition={isRecording ? { duration: 0.2 } : { duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="relative flex size-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md transition-[filter] hover:brightness-95 focus-visible:outline-offset-4"
            >
              {isRecording &&
                RIPPLE_DELAYS.map((delay) => (
                  <motion.span
                    key={delay}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border-2 border-primary"
                    initial={{ scale: 1, opacity: 0.7 }}
                    animate={{ scale: 1.6, opacity: 0 }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut', delay }}
                  />
                ))}
              <span className="relative flex items-center justify-center">
                {isRecording ? (
                  <Square aria-hidden="true" className="size-7 fill-current" />
                ) : (
                  <Mic aria-hidden="true" className="size-9" />
                )}
              </span>
            </motion.button>
            <span className="text-base font-semibold">{isRecording ? 'Berhenti' : 'Mulai baca'}</span>
          </div>
        </div>

        <div className="flex min-h-6 items-center justify-center gap-3">
          {isRecording && (
            <>
              <MicLevelBars level={level} />
              <span className="text-base font-semibold tabular-nums">
                {formatTime(elapsedMs)} / {formatTime(maxDurationMs)}
              </span>
            </>
          )}
        </div>

        <p role="status" aria-live="polite" className="text-center text-base leading-relaxed text-muted-foreground">
          {hint}
        </p>
      </div>
    </section>
  )
}
