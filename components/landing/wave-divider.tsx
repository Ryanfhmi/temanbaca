type WaveDividerProps = {
  className?: string
}

/** Soft wavy edge that melts the hero's sky gradient into the card-colored section below. */
export function WaveDivider({ className }: WaveDividerProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 96"
      preserveAspectRatio="none"
      className={`pointer-events-none block h-16 w-full fill-card ${className ?? ''}`}
    >
      <path d="M0 48 C240 96 480 0 720 48 C960 96 1200 0 1440 48 L1440 96 L0 96 Z" />
    </svg>
  )
}
