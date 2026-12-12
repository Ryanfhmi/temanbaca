import { buttonClass } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

type MicrophoneNoticeProps = {
  status: 'denied' | 'unsupported'
  onEnableDemo?: () => void
}

export function MicrophoneNotice({ status, onEnableDemo }: MicrophoneNoticeProps) {
  return (
    <Card size="sm" role="alert">
      <CardContent className="flex flex-col gap-3 leading-relaxed">
        {status === 'unsupported' ? (
          <p>Perangkat ini belum bisa merekam suara. Kamu tetap bisa membaca dan mendengar contoh.</p>
        ) : (
          <>
            <p className="font-semibold">Mikrofon belum diizinkan.</p>
            <p>
              Klik ikon gembok di alamat browser, pilih Mikrofon, lalu pilih Izinkan. Setelah itu tekan Mulai baca lagi.
            </p>
          </>
        )}
        {onEnableDemo && (
          <button
            type="button"
            onClick={onEnableDemo}
            className={buttonClass('secondary', 'pill', 'self-start px-5 text-base focus-visible:outline-offset-4')}
          >
            Coba mode demo (tanpa mikrofon)
          </button>
        )}
      </CardContent>
    </Card>
  )
}
