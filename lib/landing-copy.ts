export type Lang = 'id' | 'en'

const copyId = {
  nav: {
    how: 'Cara kerja',
    guardians: 'Untuk guru & orang tua',
    privacy: 'Privasi',
    tryNow: 'Coba sekarang',
    language: 'Pilih bahasa',
  },
  hero: {
    title: 'Teman latihan membaca untuk anak disleksia',
    subtitle: 'Dengarkan, baca, lalu latih kata yang sulit — dalam bahasa Indonesia.',
    primary: 'Coba sekarang',
    secondary: 'Lihat cara kerja',
  },
  // PLACEHOLDER: replace these values and captions with sourced figures before launch.
  stats: {
    label: 'Fakta singkat',
    items: [
      { value: 10, suffix: '%', caption: 'Placeholder: fakta pertama' },
      { value: 3, suffix: '', caption: 'Placeholder: fakta kedua' },
      { value: 7, suffix: '', caption: 'Placeholder: fakta ketiga' },
    ],
  },
  how: {
    title: 'Cara kerja',
    steps: [
      {
        title: 'Dengar',
        body: 'Dengarkan contoh bacaan dengan suara yang jelas dan pelan.',
        image: '/landing/step-dengar.png',
      },
      {
        title: 'Baca',
        body: 'Baca keras-keras sambil merekam suaramu di perangkat.',
        image: '/landing/step-baca.png',
      },
      {
        title: 'Latih',
        body: 'Latih kata yang bergaris biru sampai terasa lancar.',
        image: '/landing/step-latih.png',
      },
    ],
  },
  guardians: {
    title: 'Untuk guru & orang tua',
    intro:
      'TemanBaca adalah pendamping latihan, bukan alat diagnosis. Anak berlatih dengan suaranya sendiri, dan Anda bisa melihat kata mana yang perlu diulang.',
    teacher: {
      title: 'Untuk guru',
      points: [
        'Bacaan tersedia dalam tiga tingkat: mudah, sedang, dan sulit.',
        'Kata latihan ditandai otomatis dari setiap bacaan.',
        'Ukuran dan jarak huruf bisa diatur untuk tiap anak.',
      ],
    },
    parent: {
      title: 'Untuk orang tua',
      points: [
        'Anak bisa berlatih sendiri tanpa akun atau poin.',
        'Tidak ada skor yang membuat anak merasa diuji.',
        'Bisa dipasang di layar utama ponsel seperti aplikasi.',
      ],
    },
    note: 'Catatan: TemanBaca tidak mendiagnosis disleksia. Jika ada kekhawatiran, konsultasikan dengan tenaga profesional.',
  },
  privacy: {
    title: 'Suaramu tidak disimpan',
    body: 'Rekaman hanya dipakai untuk latihan di layarmu. Tidak ada akun, tidak ada server penyimpanan suara, dan rekaman dibuang setelah latihan selesai.',
  },
  cta: {
    title: 'Siap mencoba bersama anak Anda?',
    body: 'Tidak perlu daftar. Cukup buka dan mulai dengan satu bacaan.',
    button: 'Mulai latihan pertama',
  },
  footer: {
    madeFor: 'Dibuat untuk AI for Human Impact 2027',
    team: 'Tim: [nama anggota 1], [nama anggota 2]',
    github: 'GitHub',
  },
}

export type LandingCopy = typeof copyId

const copyEn: LandingCopy = {
  nav: {
    how: 'How it works',
    guardians: 'For teachers & parents',
    privacy: 'Privacy',
    tryNow: 'Try it now',
    language: 'Choose language',
  },
  hero: {
    title: 'A reading practice companion for children with dyslexia',
    subtitle: 'Listen, read aloud, then practise the words that feel hard, in Indonesian.',
    primary: 'Try it now',
    secondary: 'See how it works',
  },
  // PLACEHOLDER: replace these values and captions with sourced figures before launch.
  stats: {
    label: 'Quick facts',
    items: [
      { value: 10, suffix: '%', caption: 'Placeholder: first fact' },
      { value: 3, suffix: '', caption: 'Placeholder: second fact' },
      { value: 7, suffix: '', caption: 'Placeholder: third fact' },
    ],
  },
  how: {
    title: 'How it works',
    steps: [
      {
        title: 'Listen',
        body: 'Hear the passage read aloud, clearly and slowly.',
        image: '/landing/step-dengar.png',
      },
      {
        title: 'Read',
        body: 'Read it out loud while your voice stays on your device.',
        image: '/landing/step-baca.png',
      },
      {
        title: 'Practise',
        body: 'Practise the blue-underlined words until they feel smooth.',
        image: '/landing/step-latih.png',
      },
    ],
  },
  guardians: {
    title: 'For teachers & parents',
    intro:
      'TemanBaca is a practice companion, not a diagnosis tool. Your child practises with their own voice, and you can see which words need another try.',
    teacher: {
      title: 'For teachers',
      points: [
        'Passages come in three levels: easy, medium, and hard.',
        'Practice words are marked automatically in each passage.',
        'Text size and spacing can be adjusted for each child.',
      ],
    },
    parent: {
      title: 'For parents',
      points: [
        'Your child can practise alone, with no account or points.',
        'There are no scores that make a child feel tested.',
        'It can be added to a phone home screen like an app.',
      ],
    },
    note: 'Note: TemanBaca does not diagnose dyslexia. If you are worried, talk to a qualified professional.',
  },
  privacy: {
    title: 'Your voice is not stored',
    body: 'Recordings are only used for practice on your screen. There are no accounts, no voice storage server, and recordings are discarded when practice ends.',
  },
  cta: {
    title: 'Ready to try it with your child?',
    body: 'No sign-up needed. Open it and start with one passage.',
    button: 'Start your first practice',
  },
  footer: {
    madeFor: 'Made for AI for Human Impact 2027',
    team: 'Team: [member name 1], [member name 2]',
    github: 'GitHub',
  },
}

export const LANDING_COPY: Record<Lang, LandingCopy> = { id: copyId, en: copyEn }
