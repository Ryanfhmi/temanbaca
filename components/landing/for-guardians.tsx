import { ExternalLink } from 'lucide-react'
import type { LandingCopy } from '@/lib/landing-copy'
import { CilOnScroll } from './cil-on-scroll'
import { SplitSection } from './split-section'
import { SunDisc } from './sun-disc'

type ForGuardiansProps = {
  copy: LandingCopy['guardians']
  stats: LandingCopy['stats']
}

/** Splits off the last word so it and the external-link icon wrap together. */
const labelHead = (label: string) => label.slice(0, label.lastIndexOf(' ') + 1)
const labelTail = (label: string) => label.slice(label.lastIndexOf(' ') + 1)

/** An open book on the bottom edge, for Cil to read. */
function OpenBook() {
  return (
    <svg viewBox="0 0 200 76" aria-hidden="true" className="absolute bottom-0 left-1/2 w-56 -translate-x-1/2">
      <path d="M4 20 H196 V76 H4 Z" className="fill-primary-pressed" />
      <path d="M100 22 C80 8 40 6 12 12 V76 H100 Z" className="fill-card" />
      <path d="M100 22 C120 8 160 6 188 12 V76 H100 Z" className="fill-secondary" />
      <g fill="none" strokeWidth={4} strokeLinecap="round" className="stroke-border">
        <path d="M28 30 Q56 26 82 36" />
        <path d="M28 46 Q56 42 82 52" />
        <path d="M172 30 Q144 26 118 36" />
        <path d="M172 46 Q144 42 118 52" />
      </g>
    </svg>
  )
}

export function ForGuardians({ copy, stats }: ForGuardiansProps) {
  return (
    <SplitSection
      id="untuk-guru"
      title={copy.title}
      body={copy.body}
      pictureSide="left"
      className="bg-card"
      picture={
        <div className="relative mx-auto flex w-full max-w-md md:max-w-none justify-center overflow-hidden rounded-3xl bg-primary-soft pt-10">
          <SunDisc className="w-64" />
          <CilOnScroll state="listening" className="mb-6 size-56" />
          <OpenBook />
        </div>
      }
    >
      <ul aria-label={stats.label} className="grid gap-10 border-t border-warm-border pt-12 md:grid-cols-3 md:gap-8">
        {stats.items.map((item) => (
          <li key={item.source.href} className="flex flex-col gap-2">
            <p className="text-display font-bold">
              {new Intl.NumberFormat(stats.locale).format(item.value)}
              {item.suffix}
            </p>
            <p className="max-w-[34ch] text-lg leading-relaxed text-muted-foreground">{item.caption}</p>
            <a
              href={item.source.href}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start py-3 text-base leading-7 text-muted-foreground underline underline-offset-4 hover:text-foreground"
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
    </SplitSection>
  )
}
