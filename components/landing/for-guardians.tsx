import { ExternalLink } from 'lucide-react'
import type { LandingCopy } from '@/lib/landing-copy'
import { CilOnScroll } from './cil-on-scroll'
import { Reveal } from './reveal'

type ForGuardiansProps = {
  copy: LandingCopy['guardians']
  stats: LandingCopy['stats']
}

/** Splits off the last word so it and the external-link icon wrap together. */
const labelHead = (label: string) => label.slice(0, label.lastIndexOf(' ') + 1)
const labelTail = (label: string) => label.slice(label.lastIndexOf(' ') + 1)

export function ForGuardians({ copy, stats }: ForGuardiansProps) {
  return (
    <section
      id="untuk-guru"
      aria-labelledby="untuk-guru-heading"
      className="scroll-mt-16 bg-cil-brown text-background [--ring:var(--background)]"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12 sm:px-8 md:py-16">
        <Reveal className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between md:gap-12">
          <div className="flex flex-col gap-3">
            <h2 id="untuk-guru-heading" className="text-balance text-3xl font-bold leading-tight md:text-display">
              {copy.title}
            </h2>
            <p className="max-w-[44ch] text-lg leading-relaxed">{copy.body}</p>
          </div>
          <div className="flex size-44 shrink-0 items-end justify-center self-center overflow-hidden rounded-full bg-senja-soft md:size-60">
            <CilOnScroll state="listening" className="size-36 md:size-48" />
          </div>
        </Reveal>

        <ul aria-label={stats.label} className="grid gap-8 border-t border-background/30 pt-10 md:grid-cols-3">
          {stats.items.map((item) => (
            <li key={item.source.href} className="flex flex-col gap-2">
              <p className="whitespace-nowrap text-6xl font-bold text-primary md:text-5xl lg:text-6xl xl:text-7xl">
                {new Intl.NumberFormat(stats.locale).format(item.value)}
                {item.suffix}
              </p>
              <p className="max-w-[34ch] text-lg leading-relaxed">{item.caption}</p>
              <a
                href={item.source.href}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start py-3 text-base leading-7 underline underline-offset-4 hover:decoration-2"
              >
                {stats.sourcePrefix} {labelHead(item.source.label)}
                <span className="whitespace-nowrap">
                  {labelTail(item.source.label)}
                  <ExternalLink aria-hidden="true" className="ml-1 inline size-4 align-[-0.125em]" />
                </span>
                <span className="sr-only"> {stats.newTab}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
