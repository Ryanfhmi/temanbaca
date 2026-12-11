import type { LandingCopy } from '@/lib/landing-copy'
import { Reveal } from './reveal'

type HowItWorksProps = {
  copy: LandingCopy['how']
}

export function HowItWorks({ copy }: HowItWorksProps) {
  return (
    <section
      id="cara-kerja"
      aria-labelledby="how-heading"
      className="mx-auto flex max-w-6xl scroll-mt-20 flex-col gap-10 px-5 py-20 sm:px-8"
    >
      <Reveal>
        <h2 id="how-heading" className="text-2xl font-semibold">
          {copy.title}
        </h2>
      </Reveal>

      <ol className="grid gap-6 md:grid-cols-3">
        {copy.steps.map((step, index) => (
          <li key={step.title}>
            <Reveal delay={index * 0.06} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-card shadow-soft">
                <div className="aspect-[4/3] w-full overflow-hidden bg-secondary">
                  <img src={step.image} alt="" loading="lazy" className="size-full object-cover" />
                </div>
                <div className="flex flex-col gap-2 p-6">
                  <h3 className="text-2xl font-semibold">{step.title}</h3>
                  <p className="text-lg leading-relaxed text-muted-foreground">{step.body}</p>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
