import type { Copy } from '.';

const copy: Copy = {
  title: 'Interlinear - Penerjemah web dwibahasa untuk Safari di iPhone dan iPad',
  description:
    'Dua bahasa di satu halaman. Interlinear adalah ekstensi Safari untuk iPhone dan iPad yang menerjemahkan halaman web dan menampilkan terjemahannya tepat di samping teks asli, untuk pasangan mana pun dari 16 bahasa. Baca dengan empat tampilan dan dengarkan teks aslinya. Terjemahan berjalan di perangkat, dan teks halaman tidak pernah dikirim.',
  badge: 'Download di App Store',
  nav: { views: 'Tampilan', pricing: 'Harga', support: 'Dukungan', lang: 'Bahasa' },
  headline: ['Dua bahasa', 'di satu halaman.'],
  tagline: ['Pasangan mana pun dari 16 bahasa,', 'diterjemahkan di perangkat Anda.'],
  what: 'Ekstensi Safari untuk iPhone dan iPad',
  free: 'Gratis diunduh. Tersedia pembelian dalam app.',
  video: { open: 'Tonton video', note: '50 detik, tanpa suara, berbahasa Inggris', label: 'Video pengenalan Interlinear', close: 'Tutup' },
  qr: { alt: 'Kode QR Interlinear di App Store', text: ['Pindai dengan kamera iPhone atau iPad', 'untuk membuka App Store'] },
  views: {
    title: 'Empat cara membaca.',
    text: ['Teks asli tetap di tempatnya,', 'dengan terjemahan tepat di sampingnya.'],
    label: 'Contoh keempat tampilan',
    alt: (view, pair) => `Safari di iPhone dengan “${view}” dipilih di menu dan halaman yang sudah diterjemahkan (${pair})`,
    items: [
      { name: 'Baris', desc: 'Terjemahan tiap baris tepat di bawahnya', pair: 'Spanyol → Indonesia' },
      { name: 'Kata', desc: 'Terjemahan kecil di atas kata', pair: 'Inggris → Indonesia' },
      { name: 'Paragraf', desc: 'Terjemahan setelah tiap paragraf', pair: 'Jepang → Indonesia' },
      { name: 'Semua', desc: 'Sedang buru-buru? Terjemahan saja', pair: 'Prancis → Indonesia' },
    ],
  },
  voice: {
    title: 'Dengarkan teks aslinya.',
    text: 'Pilih teks lalu ketuk speaker untuk mendengarnya dengan suara perangkat. Setiap kata disorot saat dibacakan.',
    alt: 'Teks bahasa Inggris dengan terjemahan bahasa Indonesia: kata bahasa Inggris yang sedang dibacakan dan terjemahannya disorot bergantian',
  },
  safe: {
    title: ['Privat', 'sejak dirancang.'],
    text: 'Terjemahan berjalan di iPhone atau iPad Anda. Teks yang Anda baca dan terjemahannya tidak pernah dikirim ke pengembang atau siapa pun, dan tidak pernah disimpan. Untuk peningkatan, app mengirim statistik penggunaan yang tidak mengidentifikasi Anda dan laporan crash. Statistik ini bisa dimatikan kapan saja.',
    items: [
      { title: ['Tanpa akun'], desc: ['Tanpa mendaftar,', 'tanpa login'] },
      { title: ['Tanpa iklan'], desc: ['Baik di app', 'maupun di ekstensi'] },
      { title: ['Teks tidak', 'pernah dikirim'], desc: ['Seluruhnya diterjemahkan', 'di perangkat Anda'] },
      { title: ['Terjemahan tanpa', 'AI generatif'], desc: ['Memakai terjemahan', 'bawaan Apple'] },
    ],
  },
  pricing: {
    title: 'Harga',
    plans: [
      { name: 'Gratis', terms: ['Tanpa batas selama 7 hari pertama', 'Lalu 1 halaman per hari'] },
      { name: 'Pro Bulanan', terms: ['Tanpa batas halaman', 'Diperpanjang tiap bulan'] },
      { name: 'Pro Tahunan', terms: ['Tanpa batas halaman', 'Diperpanjang tiap tahun'] },
      { name: 'Pro Seumur Hidup', terms: ['Tanpa batas halaman', 'Bayar sekali'] },
    ],
    maker: ['Interlinear dibuat oleh', 'pengembang independen di Jepang.', 'App ini tidak menampilkan iklan', 'dan terus berjalan berkat Pro.'],
    terms: [
      'Masa 7 hari dimulai dari halaman pertama yang Anda terjemahkan. Anda tidak akan ditagih kecuali memilih paket.',
      'Semua paket memiliki tampilan dan kontrol yang sama. Pro menghapus batas halaman dan menambahkan ikon app berbingkai emas.',
      'Paket Bulanan dan Tahunan diperpanjang otomatis sampai Anda membatalkannya. Untuk membatalkan, buka Pengaturan di iPhone atau iPad, ketuk nama Anda, lalu Langganan. Membeli paket Seumur Hidup tidak membatalkan langganan.',
      'Harga berbeda menurut negara atau wilayah. Periksa harga di App Store sebelum membeli.',
    ],
  },
  footer: {
    requires: 'Berfungsi di Safari pada iPhone (iOS 26.4 atau lebih baru) dan iPad (iPadOS 26.4 atau lebih baru)',
    label: 'Halaman terkait',
    privacy: 'Kebijakan Privasi (bahasa Inggris)',
    history: 'Riwayat versi',
    notes: [
      'Bahasa: Inggris, Jepang, Korea, Tionghoa (Sederhana), Tionghoa (Tradisional), Spanyol, Portugis (Brasil), Prancis, Jerman, Italia, Rusia, Turki, Polandia, Vietnam, Indonesia, dan Thai. Tampilan Kata tersedia untuk beberapa pasangan bahasa. App ini tidak tersedia di Tiongkok daratan.',
      'Halaman yang ditampilkan adalah contoh yang ditulis untuk situs ini. Terjemahannya benar-benar dihasilkan oleh Interlinear. Warna kuning muda di belakang terjemahan dan warna pada contoh pembacaan ditambahkan agar lebih mudah dilihat.',
      'Apple, iPhone, iPad, Safari, dan App Store adalah merek dagang Apple Inc.',
    ],
  },
};
export default copy;
