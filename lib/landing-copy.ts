export type Lang = 'id' | 'en'

// Sources for the landing stats, shared by both languages.
const PISA_2022_INDONESIA =
  'https://www.oecd.org/en/publications/pisa-2022-results-volume-i-and-ii-country-notes_ed6fbcc5-en/indonesia_c2e1ae0e-en.html'
const UNESA_DYSLEXIA = 'https://ejournal.unesa.ac.id/index.php/jurnal-pendidikan-khusus/article/view/63244/48005'
const UNARS_GPK = 'https://www.unars.ac.id/ojs/index.php/SENADIKA/article/download/5869/4422'

const copyId = {
  nav: {
    how: 'Cara kerja',
    safe: 'Aman untuk anak',
    guardians: 'Untuk guru dan orang tua',
    start: 'Mulai membaca',
    language: 'Pilih bahasa',
  },
  hero: {
    title: 'Baca bersama',
    highlight: 'Cil',
    subtitle:
      'Latihan membaca untuk anak disleksia usia 7 sampai 12 tahun. Pelan, tenang, dan dalam bahasa Indonesia.',
    primary: 'Mulai membaca',
    secondary: 'Untuk guru dan orang tua',
    greet: 'Sapa Cil',
    greeted: 'Cil tersenyum.',
    pause: 'Jeda gerakan',
    resume: 'Lanjutkan gerakan',
  },
  demo: {
    title: 'Satu kata, pelan-pelan',
    body: 'Kata yang perlu dilatih diberi garis biru. Suku katanya bisa dilihat dan didengar pelan-pelan.',
    hint: 'Ketuk kata bergaris biru',
    syllablesOf: 'Suku kata dari',
    noVoice: 'Perangkat ini belum punya suara bahasa Indonesia. Suku katanya tetap bisa dibaca.',
  },
  how: {
    title: 'Tiga langkah singkat',
    steps: [
      { title: 'Baca', body: 'Dengarkan contohnya, lalu baca keras-keras.' },
      { title: 'Lihat kata latihan', body: 'Paling banyak tiga kata diberi garis biru.' },
      { title: 'Latih per suku kata', body: 'Dengar pelan, lalu ucapkan lagi.' },
    ],
    demoLabel: 'Mode demo',
    demoNote: 'Aplikasi ini belum memeriksa suara. Kata latihannya masih contoh.',
  },
  safe: {
    title: 'Aman untuk anak',
    body: 'Anak boleh mencoba lagi sesering yang ia mau, tanpa dinilai.',
    items: [
      { title: 'Tanpa warna merah', line: 'Kata latihan diberi garis biru.' },
      { title: 'Tanpa skor', line: 'Ada stiker untuk usaha, bukan nilai.' },
      { title: 'Ragu? Tidak ditandai', line: 'Lebih baik terlewat daripada salah tandai.' },
      { title: 'Suara aman', line: 'Rekaman hanya dipakai untuk memeriksa bacaan.' },
    ],
    more: 'Selengkapnya',
    details: [
      { title: 'Kalau belum pas', body: 'Cil berkata: Hampir! Dengar sekali lagi. Tidak ada nilai, peringkat, atau poin.' },
      {
        title: 'Kalau ragu',
        body: 'Ini aturan untuk pemeriksa suara yang masih kami siapkan. Lebih baik satu kata terlewat daripada bacaan yang benar ditandai.',
      },
      {
        title: 'Rekaman suara',
        body: 'Di versi ini, rekaman tetap di perangkat dan tidak dikirim ke mana pun. Nanti, pemeriksa suara akan memproses rekaman tanpa menyimpannya.',
      },
    ],
  },
  guardians: {
    title: 'Untuk guru dan orang tua',
    body: 'TemanBaca adalah teman latihan, bukan alat diagnosis. Jika Anda khawatir, bicaralah dengan tenaga profesional.',
  },
  stats: {
    label: 'Fakta singkat',
    locale: 'id-ID',
    sourcePrefix: 'Sumber:',
    newTab: '(membuka tab baru)',
    items: [
      {
        value: 25,
        suffix: '%',
        caption: 'siswa Indonesia mencapai level 2+ membaca (rata-rata OECD 74%)',
        source: { label: 'OECD PISA 2022', href: PISA_2022_INDONESIA },
      },
      {
        value: 5,
        suffix: ' juta',
        caption: 'perkiraan anak sekolah dengan disleksia di Indonesia',
        source: { label: 'Asosiasi Disleksia Indonesia, via Jurnal Unesa', href: UNESA_DYSLEXIA },
      },
      {
        value: 18654,
        suffix: '',
        caption: 'kekurangan guru pendamping khusus di sekolah inklusif (2024)',
        source: { label: 'Dapodik Kemdikbud, via Jurnal Unars', href: UNARS_GPK },
      },
    ],
  },
  closing: {
    title: 'Siap membaca?',
    body: 'Tidak perlu daftar. Pilih satu bacaan, lalu mulai.',
    button: 'Mulai membaca',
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
    safe: 'Safe for children',
    guardians: 'For teachers and parents',
    start: 'Start reading',
    language: 'Choose language',
  },
  hero: {
    title: 'Read with',
    highlight: 'Cil',
    subtitle: 'Reading practice for children aged 7 to 12 with dyslexia. Slow, calm, and in Indonesian.',
    primary: 'Start reading',
    secondary: 'For teachers and parents',
    greet: 'Say hello to Cil',
    greeted: 'Cil smiles.',
    pause: 'Pause motion',
    resume: 'Resume motion',
  },
  demo: {
    title: 'One word, slowly',
    body: 'A word to practise gets a blue underline. You can see its syllables and hear them slowly.',
    hint: 'Tap a word with a blue underline',
    syllablesOf: 'Syllables of',
    noVoice: 'This device has no Indonesian voice yet. You can still read the syllables.',
  },
  how: {
    title: 'Three short steps',
    steps: [
      { title: 'Read', body: 'Listen to the example, then read it out loud.' },
      { title: 'See the practice words', body: 'At most three words get a blue underline.' },
      { title: 'Practise by syllable', body: 'Hear it slowly, then say it again.' },
    ],
    demoLabel: 'Demo mode',
    demoNote: 'The app does not check voices yet. The practice words are examples.',
  },
  safe: {
    title: 'Safe for children',
    body: 'Children can try again as often as they like, without being graded.',
    items: [
      { title: 'No red', line: 'Practice words get a blue underline.' },
      { title: 'No scores', line: 'Stickers for effort, not grades.' },
      { title: 'Not sure? No mark', line: 'Better to miss a word than mark it wrongly.' },
      { title: 'Voices stay safe', line: 'Recordings are only used to check reading.' },
    ],
    more: 'Read more',
    details: [
      {
        title: 'When a word is not there yet',
        body: 'Cil says: Almost! Listen once more. There are no grades, rankings or points.',
      },
      {
        title: 'When in doubt',
        body: 'This rule is for the voice checker we are still preparing. Missing one word is better than marking correct reading.',
      },
      {
        title: 'Voice recordings',
        body: 'In this version, recordings stay on the device and are not sent anywhere. Later, the voice checker will process recordings without storing them.',
      },
    ],
  },
  guardians: {
    title: 'For teachers and parents',
    body: 'TemanBaca is a practice companion, not a diagnosis tool. If you are worried, talk to a qualified professional.',
  },
  stats: {
    label: 'Quick facts',
    locale: 'en-GB',
    sourcePrefix: 'Source:',
    newTab: '(opens in a new tab)',
    items: [
      {
        value: 25,
        suffix: '%',
        caption: 'of Indonesian students reach reading level 2+ (OECD average 74%)',
        source: { label: 'OECD PISA 2022', href: PISA_2022_INDONESIA },
      },
      {
        value: 5,
        suffix: ' million',
        caption: 'estimated school children with dyslexia in Indonesia',
        source: { label: 'Asosiasi Disleksia Indonesia, via Jurnal Unesa', href: UNESA_DYSLEXIA },
      },
      {
        value: 18654,
        suffix: '',
        caption: 'shortage of special-needs support teachers in inclusive schools (2024)',
        source: { label: 'Dapodik Kemdikbud, via Jurnal Unars', href: UNARS_GPK },
      },
    ],
  },
  closing: {
    title: 'Ready to read?',
    body: 'No sign-up needed. Pick one passage and start.',
    button: 'Start reading',
  },
  footer: {
    madeFor: 'Made for AI for Human Impact 2027',
    team: 'Team: [member name 1], [member name 2]',
    github: 'GitHub',
  },
}

export const LANDING_COPY: Record<Lang, LandingCopy> = { id: copyId, en: copyEn }
