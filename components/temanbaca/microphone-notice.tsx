type MicrophoneNoticeProps = {
  status: 'denied' | 'unsupported'
}

export function MicrophoneNotice({ status }: MicrophoneNoticeProps) {
  if (status === 'unsupported') {
    return (
      <div role="alert" className="rounded-2xl bg-card p-4 text-base leading-relaxed shadow-sm">
        Perangkat ini belum bisa merekam suara. Kamu tetap bisa membaca dan mendengar contoh.
      </div>
    )
  }

  return (
    <div role="alert" className="flex flex-col gap-2 rounded-2xl bg-card p-4 text-base leading-relaxed shadow-sm">
      <p className="font-semibold">Mikrofon belum diizinkan.</p>
      <p>
        Klik ikon gembok di alamat browser, pilih Mikrofon, lalu pilih Izinkan. Setelah itu tekan Mulai baca lagi.
      </p>
    </div>
  )
}
