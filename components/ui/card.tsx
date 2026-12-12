import * as React from 'react'

import { cn } from '@/lib/utils'

/*
 * shadcn Card (base-nova), rethemed to TemanBaca tokens:
 * rounded-3xl, warm border, the single shadow-soft token, 24px spacing (16px for size="sm").
 */
type CardProps = React.ComponentProps<'div'> & {
  size?: 'default' | 'sm'
  /** Keep the surface's meaning: a card can be a section, article or header. */
  as?: 'div' | 'section' | 'article' | 'header'
}

function Card({ className, size = 'default', as: Element = 'div', ...props }: CardProps) {
  return (
    <Element
      data-slot="card"
      data-size={size}
      className={cn(
        'group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-3xl border border-warm-border bg-card py-(--card-spacing) text-base text-card-foreground shadow-soft [--card-spacing:--spacing(6)] data-[size=sm]:[--card-spacing:--spacing(4)]',
        className,
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        'grid auto-rows-min items-center gap-2 px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto]',
        className,
      )}
      {...props}
    />
  )
}

type CardTitleProps = React.ComponentProps<'h2'> & { as?: 'h1' | 'h2' | 'h3' }

function CardTitle({ className, as: Heading = 'h2', ...props }: CardTitleProps) {
  return <Heading data-slot="card-title" className={cn('text-lg leading-snug font-semibold', className)} {...props} />
}

function CardDescription({ className, ...props }: React.ComponentProps<'p'>) {
  return (
    <p
      data-slot="card-description"
      className={cn('text-base leading-relaxed text-muted-foreground', className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-action"
      className={cn('col-start-2 row-span-2 row-start-1 self-center justify-self-end', className)}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="card-content" className={cn('px-(--card-spacing)', className)} {...props} />
}

function CardFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div data-slot="card-footer" className={cn('flex items-center gap-4 px-(--card-spacing)', className)} {...props} />
  )
}

export { Card, CardHeader, CardFooter, CardTitle, CardAction, CardDescription, CardContent }
