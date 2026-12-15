type SunDiscProps = {
  /** Action yellow belongs to the hero; every other sun is soft yellow, so the button stays the loudest thing. */
  tone?: 'action' | 'soft'
  className?: string
}

/** The sun rising behind Cil. Sits on the bottom edge of its positioned parent. */
export function SunDisc({ tone = 'soft', className = '' }: SunDiscProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-0 left-1/2 aspect-square -translate-x-1/2 translate-y-1/4 rounded-full ${tone === 'action' ? 'bg-primary' : 'bg-primary-soft'} ${className}`}
    />
  )
}
