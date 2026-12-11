import type { ReactNode } from 'react'
import { buttonClass } from '@/components/ui/button'

type LinkButtonProps = {
  href: string
  variant?: 'primary' | 'secondary' | 'ink'
  size?: 'md' | 'sm'
  children: ReactNode
}

const INK_CLASSES =
  'inline-flex min-h-12 items-center justify-center rounded-full bg-foreground font-semibold text-background shadow-soft transition-[transform,filter] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:brightness-110 focus-visible:outline-offset-4 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100'

const SIZE_CLASSES = {
  md: 'px-6 text-lg',
  sm: 'px-4 text-base',
}

/** Primary and secondary links share the app's tactile button variants; ink stays flat. */
export function LinkButton({ href, variant = 'primary', size = 'md', children }: LinkButtonProps) {
  const className =
    variant === 'ink'
      ? `${INK_CLASSES} ${SIZE_CLASSES[size]}`
      : buttonClass(variant === 'primary' ? 'default' : 'secondary', 'pill', `focus-visible:outline-offset-4 ${SIZE_CLASSES[size]}`)

  return (
    <a href={href} className={className}>
      {children}
    </a>
  )
}
