import type { CilState } from '@/components/temanbaca/cil'
import { DemoNote } from '@/components/temanbaca/demo-note'
import type { LandingCopy } from '@/lib/landing-copy'
import { CilOnScroll } from './cil-on-scroll'
import { Reveal } from './reveal'

type HowItWorksProps = {
  copy: LandingCopy['how']
}

/** Same poses as in the app: listening while reading, thinking while results are prepared, encouraging in practice. */
const STEP_POSES: CilState[] = ['listening', 'thinking', 'encourage']

/** The steps zigzag on phones and walk down to the right on wider screens, so the order reads as a path. */
export function HowItWorks({ copy }: HowItWorksProps) {
  return (
    <section id="cara-kerja" aria-labelledby="how-heading" className="scroll-mt-16 bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-20 sm:px-8 md:py-28">
        <Reveal>
          <h2 id="how-heading" className="text-balance text-3xl font-bold leading-tight md:text-display">
            {copy.title}
          </h2>
        </Reveal>

        <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
          {copy.steps.map((step, index) => (
            <li key={step.title} className="md:nth-2:mt-14 md:nth-3:mt-28">
              <Reveal
                delay={index * 0.06}
                className={`flex items-center gap-6 md:flex-col md:items-start ${index % 2 === 1 ? 'max-md:flex-row-reverse' : ''}`}
              >
                <div className="flex size-32 shrink-0 items-end justify-center overflow-hidden rounded-3xl bg-primary-soft md:h-52 md:w-full">
                  <CilOnScroll state={STEP_POSES[index]} className="size-28 md:size-44" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-cil-brown text-xl font-bold text-background">
                      {index + 1}
                    </span>
                    <h3 className="text-2xl font-semibold leading-snug">{step.title}</h3>
                  </div>
                  <p className="text-lg leading-relaxed text-muted-foreground">{step.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <DemoNote label={copy.demoLabel}>{copy.demoNote}</DemoNote>
      </div>
    </section>
  )
}
