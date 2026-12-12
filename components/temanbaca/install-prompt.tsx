'use client'

import { useEffect, useId, useState } from 'react'
import { readFlag, writeFlag } from '@/lib/local-storage'
import { buttonClass } from '@/components/ui/button'
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

const DISMISSED_KEY = 'temanbaca.installPromptDismissed'

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

function isRunningInstalled(): boolean {
  const iosStandalone = (navigator as Navigator & { standalone?: boolean }).standalone === true
  return iosStandalone || window.matchMedia('(display-mode: standalone)').matches
}

/** Android and desktop Chromium offer a native prompt; iOS Safari needs a manual hint. The card is mobile only. */
export function InstallPrompt() {
  const headingId = useId()
  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (isRunningInstalled() || readFlag(DISMISSED_KEY) === 'true') return

    const isIosDevice = /iphone|ipad|ipod/i.test(navigator.userAgent)
    setIsVisible(isIosDevice)

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault()
      setInstallEvent(event as BeforeInstallPromptEvent)
      setIsVisible(true)
    }
    const handleInstalled = () => setIsVisible(false)

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    window.addEventListener('appinstalled', handleInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
      window.removeEventListener('appinstalled', handleInstalled)
    }
  }, [])

  const dismiss = () => {
    writeFlag(DISMISSED_KEY, 'true')
    setIsVisible(false)
  }

  const install = async () => {
    if (!installEvent) return
    await installEvent.prompt()
    await installEvent.userChoice
    setInstallEvent(null)
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <Card as="section" aria-labelledby={headingId} className="md:hidden">
      <CardHeader>
        <CardTitle id={headingId}>Pasang di layar utama</CardTitle>
        <CardDescription>
          {installEvent
            ? 'Buka TemanBaca dari layar utama, seperti aplikasi biasa.'
            : 'Ketuk ikon Bagikan di Safari, lalu pilih Tambahkan ke Layar Utama.'}
        </CardDescription>
      </CardHeader>
      <CardFooter className="flex-col sm:flex-row">
        {installEvent ? (
          <button
            type="button"
            onClick={install}
            className={buttonClass('secondary', 'pill', 'flex-1 focus-visible:outline-offset-4')}
          >
            Pasang
          </button>
        ) : (
          <button
            type="button"
            onClick={dismiss}
            className={buttonClass('secondary', 'pill', 'flex-1 focus-visible:outline-offset-4')}
          >
            Mengerti
          </button>
        )}
        <button
          type="button"
          onClick={dismiss}
          className={buttonClass('ghost', 'pill', 'flex-1 focus-visible:outline-offset-4')}
        >
          Nanti saja
        </button>
      </CardFooter>
    </Card>
  )
}
