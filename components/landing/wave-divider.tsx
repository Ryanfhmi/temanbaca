type WaveDividerProps = {
  className?: string
}

/** The hill in front of Cil: the hero's bottom edge, in the colour of the section below. */
export function WaveDivider({ className }: WaveDividerProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 96"
      preserveAspectRatio="none"
      className={`pointer-events-none block h-16 w-full fill-background ${className ?? ''}`}
    >
      <path d="M0 48 C240 96 480 0 720 48 C960 96 1200 0 1440 48 L1440 96 L0 96 Z" />
    </svg>
  )
}
