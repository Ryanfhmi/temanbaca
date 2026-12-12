import type { ReactNode } from 'react'
import { buttonClass } from '@/components/ui/button'

type LinkButtonProps = {
  href: string
  variant?: 'primary' | 'secondary' | 'ink'
  size?: 'md' | 'sm'
  children: ReactNode
}

const SIZE_CLASSES = {
  md: 'px-6 text-lg',
  sm: 'px-4 text-base',
}

/** Landing links reuse the app's button variants; ink is the one dark CTA on the yellow band. */
export function LinkButton({ href, variant = 'primary', size = 'md', children }: LinkButtonProps) {
  const className = buttonClass(
    variant === 'primary' ? 'default' : variant,
    'pill',
    `focus-visible:outline-offset-4 ${SIZE_CLASSES[size]}`,
  )

  return (
    <a href={href} className={className}>
      {children}
    </a>
  )
}
