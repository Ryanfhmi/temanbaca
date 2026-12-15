import type { ReactNode } from 'react'
import { Reveal } from './reveal'

type SplitSectionProps = {
  id: string
  title: string
  body: string
  /** Which side the picture is on from the md breakpoint up. On phones it always follows the text. */
  pictureSide: 'left' | 'right'
  picture: ReactNode
  className: string
  /** Cream text and a cream focus outline, for the Cil-brown band. */
  onDark?: boolean
  /** Extra content under the sentence, in the text column. */
  aside?: ReactNode
  /** Extra content across the full width, under both columns. */
  children?: ReactNode
}

/** One idea per section: a short headline, a sentence or two, and one picture of Cil. */
export function SplitSection({
  id,
  title,
  body,
  pictureSide,
  picture,
  className,
  onDark = false,
  aside,
  children,
}: SplitSectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`scroll-mt-16 ${onDark ? 'text-background [--ring:var(--background)]' : ''} ${className}`}>
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-4 py-20 sm:px-8 md:py-28">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <Reveal className="flex flex-col gap-4">
            <h2 id={`${id}-heading`} className="text-balance text-3xl font-bold leading-tight md:text-display">
              {title}
            </h2>
            <p className={`max-w-[38ch] text-lg leading-relaxed ${onDark ? '' : 'text-muted-foreground'}`}>{body}</p>
            {aside}
          </Reveal>
          <Reveal className={pictureSide === 'left' ? 'md:order-first' : undefined}>{picture}</Reveal>
        </div>
        {children}
      </div>
    </section>
  )
}
