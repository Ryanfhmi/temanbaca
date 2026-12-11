import type { ReactNode } from 'react'

type LinkButtonProps = {
  href: string
  variant?: 'primary' | 'secondary' | 'ink'
  size?: 'md' | 'sm'
  children: ReactNode
}

const BASE_CLASSES =
  'inline-flex min-h-12 items-center justify-center rounded-full font-semibold transition-[transform,background-color,filter] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-offset-4 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100'

const SIZE_CLASSES = {
  md: 'px-6 text-lg',
  sm: 'px-4 text-base',
}

const VARIANT_CLASSES = {
  primary: 'bg-primary text-primary-foreground shadow-soft hover:brightness-95 active:bg-primary-pressed',
  secondary: 'bg-card text-foreground shadow-soft ring-1 ring-border hover:bg-secondary',
  ink: 'bg-foreground text-background shadow-soft hover:brightness-110',
}

export function LinkButton({ href, variant = 'primary', size = 'md', children }: LinkButtonProps) {
  return (
    <a href={href} className={`${BASE_CLASSES} ${SIZE_CLASSES[size]} ${VARIANT_CLASSES[variant]}`}>
      {children}
    </a>
  )
}
