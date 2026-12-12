import { ExternalLink } from 'lucide-react'
import type { LandingCopy } from '@/lib/landing-copy'
import { CountUp } from './count-up'
import { Reveal } from './reveal'

/** Splits off the last word so it and the external-link icon wrap together. */
const labelHead = (label: string) => label.slice(0, label.lastIndexOf(' ') + 1)
const labelTail = (label: string) => label.slice(label.lastIndexOf(' ') + 1)

type StatsStripProps = {
  copy: LandingCopy['stats']
}

export function StatsStrip({ copy }: StatsStripProps) {
  return (
    <section aria-label={copy.label} className="border-y border-border bg-card">
      <ul className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-3 sm:px-8">
        {copy.items.map((item, index) => (
          <li key={item.source.href}>
            <Reveal delay={index * 0.06} className="flex flex-col gap-2">
              <p className="text-display font-semibold">
                <CountUp to={item.value} suffix={item.suffix} locale={copy.locale} />
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">{item.caption}</p>
              <a
                href={item.source.href}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start py-2 text-base leading-7 text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                {copy.sourcePrefix} {labelHead(item.source.label)}
                <span className="whitespace-nowrap">
                  {labelTail(item.source.label)}
                  <ExternalLink aria-hidden="true" className="ml-1 inline size-4 align-[-0.125em]" />
                </span>
                <span className="sr-only"> {copy.newTab}</span>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
