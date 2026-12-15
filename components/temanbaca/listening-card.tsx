'use client'

import { motion } from 'motion/react'
import { useCalmMotion } from '@/hooks/use-calm-motion'
import { Card, CardContent } from '@/components/ui/card'
import { DemoNote } from './demo-note'

const DOT_COUNT = 5

export function ListeningCard() {
  const calm = useCalmMotion()

  return (
    <Card as="section" role="status" aria-live="polite" className="min-h-80 justify-center">
      <CardContent className="flex flex-col items-center gap-8 text-center">
        <div aria-hidden="true" className="flex h-12 items-end gap-2">
          {Array.from({ length: DOT_COUNT }, (_, index) => (
            <motion.span
              key={index}
              className="size-3.5 rounded-full bg-cil-brown"
              animate={calm ? undefined : { y: [0, -14, 0] }}
              transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut', delay: index * 0.12 }}
            />
          ))}
        </div>
        <p className="text-lg font-semibold leading-relaxed">TemanBaca sedang mendengarkan bacaanmu…</p>
        <DemoNote className="justify-center">Hasilnya nanti contoh saja.</DemoNote>
      </CardContent>
    </Card>
  )
}
