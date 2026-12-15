import type { LandingCopy } from '@/lib/landing-copy'
import { CilOnScroll } from './cil-on-scroll'
import { LinkButton } from './link-button'
import { Reveal } from './reveal'
import { SunDisc } from './sun-disc'

type ClosingProps = {
  copy: LandingCopy['closing']
}

export function Closing({ copy }: ClosingProps) {
  return (
    <section aria-labelledby="closing-heading" className="relative overflow-hidden bg-primary-soft">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 px-4 pt-20 sm:px-8 md:pt-28">
        <Reveal className="relative z-10 flex flex-col items-center gap-4 text-center">
          <h2 id="closing-heading" className="text-balance text-3xl font-bold leading-tight md:text-display">
            {copy.title}
          </h2>
          <p className="max-w-[38ch] text-balance text-lg leading-relaxed text-muted-foreground">{copy.body}</p>
          <div className="pt-4">
            <LinkButton href="/app">{copy.button}</LinkButton>
          </div>
        </Reveal>
        <div className="relative flex justify-center">
          <SunDisc className="w-72 md:w-80" />
          <CilOnScroll state="cheer" className="size-56 md:size-64" />
        </div>
      </div>
    </section>
  )
}
