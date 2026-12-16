type HillEdgeProps = {
  /** Set the fill to the colour of the band below. */
  className: string
}

/** A soft hill along the bottom of a band, in the colour of the next one. */
export function HillEdge({ className }: HillEdgeProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 144"
      preserveAspectRatio="none"
      className={`pointer-events-none block w-full ${className}`}
    >
      <path d="M0 92 C220 132 420 120 640 74 C860 28 1120 14 1440 62 V144 H0 Z" />
    </svg>
  )
}
