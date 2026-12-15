import type { ReactNode } from 'react'
import { buttonClass } from '@/components/ui/button'

type LinkButtonProps = {
  href: string
  variant?: 'default' | 'secondary'
  size?: 'lg' | 'sm'
  children: ReactNode
}

/** With calm motion the button does not press down; it dims instead. */
const CALM_PRESS =
  'motion-reduce:pressed:translate-y-0 motion-reduce:pressed:border-b-4 motion-reduce:pressed:mb-0 motion-reduce:pressed:opacity-80'

const SIZES = {
  lg: { size: 'pill-lg', className: 'motion-reduce:pressed:min-h-14' },
  sm: { size: 'pill', className: 'px-4 text-base motion-reduce:pressed:min-h-12' },
} as const

/** Landing links reuse the app's tactile buttons. */
export function LinkButton({ href, variant = 'default', size = 'lg', children }: LinkButtonProps) {
  const { size: pill, className } = SIZES[size]

  return (
    <a href={href} className={buttonClass(variant, pill, `focus-visible:outline-offset-4 ${CALM_PRESS} ${className}`)}>
      {children}
    </a>
  )
}
