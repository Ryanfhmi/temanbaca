import { USES_MOCK_RESULTS } from '@/lib/api'
import { Badge } from '@/components/ui/badge'

type DemoNoteProps = {
  children: string
  className?: string
  label?: string
}

/** Says in words that a result is made up. Disappears once lib/api.ts calls the real endpoints. */
export function DemoNote({ children, className = '', label = 'Mode demo' }: DemoNoteProps) {
  if (!USES_MOCK_RESULTS) return null

  return (
    <p className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-base leading-relaxed ${className}`}>
      <Badge variant="secondary">{label}</Badge>
      {children}
    </p>
  )
}
