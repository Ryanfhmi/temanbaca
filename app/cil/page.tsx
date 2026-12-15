import type { Metadata } from 'next'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Cil, type CilLook, type CilSize, type CilState } from '@/components/temanbaca/cil'

export const metadata: Metadata = {
  title: 'Cil: semua keadaan',
  robots: { index: false, follow: false },
}

const STATES: { state: CilState; note: string }[] = [
  { state: 'idle', note: 'Berkedip tiap 4 sampai 6 detik, bahu bernapas sangat pelan.' },
  { state: 'listening', note: 'Telinga tegak, satu miring ke mikrofon, mata ke bawah.' },
  { state: 'thinking', note: 'Mata ke kanan atas, tiga titik di samping kepala.' },
  { state: 'cheer', note: 'Mata ^ ^, senyum terbuka, telinga memantul, kuku naik sebentar.' },
  { state: 'encourage', note: 'Kepala miring 8°, alis naik, senyum lembut.' },
  { state: 'wave', note: 'Satu kuku naik dari tepi bawah dan melambai dua kali.' },
]
const SIZES: CilSize[] = ['sm', 'md', 'lg']
const LOOKS: CilLook[] = ['left', 'center', 'right']

/** Every Cil state at every size, for design review. Choose Gerakan: Tenang in the app's settings to see the still poses. */
export default function CilShowcasePage() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col gap-8 px-4 py-10 sm:px-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold leading-tight">Cil</h1>
        <p className="max-w-prose text-lg leading-relaxed text-muted-foreground">
          Semua keadaan dalam ukuran sm (40px), md (96px) dan lg (180px). Muat ulang halaman untuk memutar ulang gerakan
          sekali jalan (cheer, wave). Dengan Gerakan: Tenang atau reduced motion,
          tiap keadaan tampil diam.
        </p>
      </header>

      <ul className="grid gap-6 md:grid-cols-2">
        {STATES.map(({ state, note }) => (
          <li key={state}>
            <Card className="h-full">
              <CardHeader>
                <CardTitle>{state}</CardTitle>
                <CardDescription>{note}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap items-end gap-6">
                {SIZES.map((size) => (
                  <figure key={size} className="flex flex-col items-center gap-2">
                    <Cil state={state} size={size} />
                    <figcaption className="text-base text-muted-foreground">{size}</figcaption>
                  </figure>
                ))}
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>

      <Card as="section" aria-labelledby="look-heading">
        <CardHeader>
          <CardTitle id="look-heading">look (mata saja)</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap items-end gap-6">
          {LOOKS.map((look) => (
            <figure key={look} className="flex flex-col items-center gap-2">
              <Cil look={look} size="md" />
              <figcaption className="text-base text-muted-foreground">{look}</figcaption>
            </figure>
          ))}
        </CardContent>
      </Card>
    </main>
  )
}
