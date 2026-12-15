import type { Metadata, Viewport } from 'next'
import { Lexend } from 'next/font/google'
import { MotionAttribute } from '@/components/motion-attribute'
import { PressState } from '@/components/press-state'
import './globals.css'

/** Downloaded at build time and served from our own domain, so the browser never asks Google for it. */
const lexend = Lexend({ subsets: ['latin'], variable: '--font-lexend' })

export const metadata: Metadata = {
  title: 'TemanBaca - Teman latihan membaca untuk anak disleksia',
  description:
    'Latihan membaca dalam bahasa Indonesia untuk anak disleksia usia 7 sampai 12 tahun: dengarkan, baca, lalu latih kata yang sulit.',
  generator: 'v0.app',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    title: 'TemanBaca',
    statusBarStyle: 'default',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#FFC83D',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`${lexend.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        <PressState />
        <MotionAttribute />
      </body>
    </html>
  )
}
