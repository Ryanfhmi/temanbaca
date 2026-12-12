'use client'

import { useEffect, useId, useState } from 'react'
import { Headphones, Mic, Pencil, ShieldCheck, type LucideIcon } from 'lucide-react'
import { readFlag, writeFlag } from '@/lib/local-storage'
import { buttonClass } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

const COLLAPSED_KEY = 'temanbaca.stepsCollapsed'
const COLLAPSED = 'collapsed'
const EXPANDED = 'expanded'

const STEPS: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: Headphones, title: 'Dengar', description: 'Dengarkan contoh bacaan dulu.' },
  { icon: Mic, title: 'Baca', description: 'Baca keras-keras sambil merekam suaramu.' },
  { icon: Pencil, title: 'Latih', description: 'Latih kata yang bergaris biru.' },
]

export function OnboardingSteps() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const headingId = useId()
  const contentId = useId()

  useEffect(() => {
    const stored = readFlag(COLLAPSED_KEY)
    if (stored === null) {
      // First visit: show the steps expanded and collapse them from the next visit on.
      writeFlag(COLLAPSED_KEY, COLLAPSED)
      return
    }
    setIsCollapsed(stored === COLLAPSED)
  }, [])

  const toggle = () => {
    const next = !isCollapsed
    setIsCollapsed(next)
    writeFlag(COLLAPSED_KEY, next ? COLLAPSED : EXPANDED)
  }

  return (
    <Card as="section" aria-labelledby={headingId}>
      <CardHeader>
        <CardTitle id={headingId}>Cara membaca</CardTitle>
        <CardAction>
          <button
            type="button"
            aria-expanded={!isCollapsed}
            aria-controls={contentId}
            onClick={toggle}
            className={buttonClass('secondary', 'pill', 'px-5 text-base focus-visible:outline-offset-4')}
          >
            {isCollapsed ? 'Lihat' : 'Sembunyikan'}
          </button>
        </CardAction>
      </CardHeader>

      <CardContent id={contentId} hidden={isCollapsed}>
        <ol className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {STEPS.map((step, index) => {
            const Icon = step.icon
            return (
              <li key={step.title} className="flex items-start gap-3 rounded-2xl bg-background p-4">
                <span
                  aria-hidden="true"
                  className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"
                >
                  <Icon className="size-6" />
                </span>
                <span className="flex flex-col gap-1">
                  <span className="text-lg font-semibold">
                    {index + 1}. {step.title}
                  </span>
                  <span className="text-base leading-relaxed text-muted-foreground">{step.description}</span>
                </span>
              </li>
            )
          })}
        </ol>
      </CardContent>

      <CardFooter>
        <p className="flex items-center gap-2 text-base text-muted-foreground">
          <ShieldCheck aria-hidden="true" className="size-5 shrink-0" />
          Suaramu tidak disimpan.
        </p>
      </CardFooter>
    </Card>
  )
}
