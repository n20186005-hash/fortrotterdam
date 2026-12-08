import { placeTopics } from './place-topics';
import type { Visit } from './places';

// Lapisan data untuk halaman topik (long-tail) fortrotterdam.com.
// Semua konten berbahasa Indonesia (satu bahasa, sesuai pangsa lalu lintas GSC).
// Topik dengan `ready: true` dibangun menjadi halaman; sisanya tercatat di
// DRAFT_PLAN sebagai cetak biru 38 halaman dan dapat diisi secara bertahap.

export type TopicGroup = 'attraction' | 'visit' | 'around' | 'itinerary';

export interface TopicSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: string[];
  links?: { label: string; href: string }[];
  callout?: string;
}

export interface TopicFaq {
  q: string;
  a: string;
}

export interface Topic {
  slug: string;
  group: TopicGroup;
  ready: boolean;
  title: string;
  description: string;
  h1: string;
  lead: string;
  updated: string;
  image?: string;
  info?: Visit;
  photoSource?: string;
  about?: { text: string; source: string; background: string };
  sections: TopicSection[];
  faqs: TopicFaq[];
  related: string[];
}

export const GROUP_LABELS: Record<TopicGroup, string> = {
  attraction: 'Tentang Benteng',
  visit: 'Rencana Kunjungan',
  around: 'Sekitar Makassar',
  itinerary: 'Rute & Itinerari',
};

// Foto yang tersedia di public/photos (diputar per topik).
const PHOTOS = {
  koridor: '/photos/koridor-benteng.webp',
  tengah: '/photos/halaman-tengah.webp',
  fasad: '/photos/fasad-kolonial.webp',
  acara: '/photos/halaman-acara.webp',
} as const;

export const topics: Record<string, Topic> = {
  // ─────────────────────────────────────────────────────────────
  // Prioritas 1 — transportasi (inti niat "cara ke sana")
  // ─────────────────────────────────────────────────────────────
  'cara-ke-benteng-rotterdam': {
    slug: 'cara-ke-benteng-rotterdam',
    group: 'visit',
    ready: true,
    title: 'Cara ke Benteng Rotterdam dari Bandara & Pusat Kota',
    description:
      'Panduan rute ke Benteng Rotterdam Makassar: taksi resmi bandara, Trans Sulsel, angkutan kota, dan kendaraan pribadi dari Bandara Sultan Hasanuddin. Tujuan "Benteng Rotterdam, Jl. Ujung Pandang".',
    h1: 'Cara ke Benteng Rotterdam',
    lead: 'Benteng berada di tepi barat pusat Makassar, dekat kawasan Losari. Pilih moda berdasarkan waktu tiba, bagasi, dan kenyamanan Anda.',
    updated: '19 Oktober 2026',
    image: PHOTOS.fasad,
    sections: [
      {
        heading: 'Dari Bandara Sultan Hasanuddin',
        paragraphs: [
          'Pilihan paling langsung adalah taksi resmi dari area penjemputan bandara atau transportasi berbasis aplikasi menuju "Benteng Rotterdam, Jl. Ujung Pandang".',
          'Bandara berada di luar pusat kota, sehingga waktu tempuh sangat dipengaruhi lalu lintas. Kami tidak menetapkan angka menit pasti karena bervariasi menurut jam dan hari.',
        ],
        callout: 'Sebutkan tujuan lengkap "Benteng Rotterdam, Jalan Ujung Pandang" agar pengemudi tidak menukarnya dengan objek lain di Makassar.',
      },
      {
        heading: 'Transportasi umum regional',
        paragraphs: [
          'Layanan bus regional, Trans Sulsel, atau angkutan kota dapat berubah rute dan jadwal. Pastikan layanan yang aktif menuju pusat Makassar, lalu lanjutkan dengan berjalan kaki atau angkutan jarak pendek.',
        ],
        bullets: [
          'Tidak ada jalur langsung yang kami jamin sampai ke gerbang benteng.',
          'Cek informasi transportasi bandara dan terminal pada hari perjalanan.',
        ],
      },
      {
        heading: 'Taksi & angkutan aplikasi dalam kota',
        paragraphs: [
          'Sebutkan "Benteng Rotterdam di Jalan Ujung Pandang". Minta turun di area akses utama tanpa menghalangi arus jalan, dan perhatikan titik penjemputan saat pulang.',
        ],
      },
      {
        heading: 'Kendaraan pribadi',
        paragraphs: [
          'Pusat kota Makassar dapat padat pada akhir pekan atau saat ada kegiatan. Datang lebih awal, ikuti rambu parkir resmi, dan jangan mengandalkan bahu jalan.',
        ],
        bullets: [
          'Lihat halaman parkir untuk ketersediaan dan biaya yang harus dikonfirmasi di lokasi.',
          'Gunakan peta dari halaman lokasi untuk menyiapkan rute sebelum berangkat.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Berapa lama perjalanan dari bandara ke benteng?',
        a: 'Waktu tempuh bervariasi menurut lalu lintas dan bukan jaminan layanan; kami tidak menetapkan angka pasti. Gunakan aplikasi navigasi pada hari perjalanan dan sediakan cadangan waktu.',
      },
      {
        q: 'Apakah ada transportasi umum langsung ke gerbang benteng?',
        a: 'Bus regional atau Trans Sulsel umumnya berhenti di pusat kota; dari sana dilanjutkan dengan berjalan kaki atau angkutan jarak pendek. Rute dan jadwal dapat berubah, jadi periksa informasi resmi pada hari perjalanan.',
      },
      {
        q: 'Bolehkah menggunakan angkutan aplikasi?',
        a: 'Ya. Tulis atau sebutkan tujuan "Benteng Rotterdam, Jl. Ujung Pandang" agar pengemudi memahami lokasi dengan tepat.',
      },
      {
        q: 'Di mana titik turun terdekat?',
        a: 'Akses utama berada di sekitar Jl. Ujung Pandang, Kec. Ujung Pandang. Minta pengemudi menurunkan di area akses utama kompleks, bukan di tengah jalan utama.',
      },
    ],
    related: ['jam-buka-benteng-rotterdam', 'parkir-benteng-rotterdam', 'harga-tiket-benteng-rotterdam', 'pantai-losari'],
  },

  // ─────────────────────────────────────────────────────────────
  // Prioritas 2 — tiket (inti niat komersial)
  // ─────────────────────────────────────────────────────────────
  'harga-tiket-benteng-rotterdam': {
    slug: 'harga-tiket-benteng-rotterdam',
    group: 'visit',
    ready: true,
    title: 'Harga Tiket Benteng Rotterdam & Museum La Galigo (2026)',
    description:
      'Referensi tarif Benteng Rotterdam: berita Disbudpar Sulsel 2023 mencatat kawasan gratis dan Museum La Galigo Rp5.000. Tarif 2026, kategori pengunjung, dan biaya parkir/kegiatan harus dikonfirmasi di lokasi.',
    h1: 'Harga Tiket & Biaya',
    lead: 'Panduan ini tidak menjual tiket dan tidak menetapkan harga. Gunakan referensi berikut untuk merencanakan, lalu konfirmasikan setiap biaya kepada pengelola masing-masing.',
    updated: '19 Oktober 2026',
    image: PHOTOS.tengah,
    sections: [
      {
        heading: 'Referensi tarif 2023',
        paragraphs: [
          'Berita Dinas Kebudayaan dan Pariwisata (Disbudpar) Sulawesi Selatan tahun 2023 menyebut kawasan benteng gratis dan tiket Museum La Galigo Rp5.000, dengan pengelolaan berbeda.',
          'Itu adalah referensi historis, bukan konfirmasi tarif 2026. Jangan menganggap angka tersebut berlaku otomatis pada hari kunjungan.',
        ],
        callout: 'Tanyakan biaya kawasan, museum, parkir, dan kegiatan secara terpisah sebelum membayar.',
      },
      {
        heading: 'Bedanya kawasan, museum, dan kegiatan',
        paragraphs: [
          'Kawasan benteng, Museum La Galigo, dan kegiatan tertentu dapat dikelola pihak berbeda. Oleh karena itu biayanya pun dapat berbeda dan harus ditanyakan masing-masing.',
        ],
        bullets: [
          'Kawasan benteng: referensi 2023 menyebut gratis.',
          'Museum La Galigo: referensi 2023 Rp5.000.',
          'Parkir & kegiatan: tergantung penyelenggara dan hari.',
        ],
      },
      {
        heading: 'Kategori pengunjung',
        paragraphs: [
          'Kami tidak memiliki data diskon resmi 2026 untuk pelajar, lansia, atau kelompok. Tanyakan kategori dan bukti yang dibutuhkan langsung kepada petugas di loket.',
        ],
      },
      {
        heading: 'Tips menghindari biaya tak terduga',
        paragraphs: [
          'Hanya membayar melalui loket resmi, minta bukti pembayaran, dan jangan menyerahkan uang di luar area resmi. Panduan ini tidak bekerja sama dengan penjual apa pun.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Berapa tiket masuk Benteng Rotterdam?',
        a: 'Referensi berita provinsi 2023 mencatat kawasan benteng gratis. Tarif 2026 belum kami konfirmasi; tanyakan kepada pengelola kawasan saat kedatangan.',
      },
      {
        q: 'Berapa tiket Museum La Galigo?',
        a: 'Referensi 2023 mencatat Rp5.000. Karena pengelolaan museum berbeda dari kawasan benteng, konfirmasikan harga terkini di loket museum.',
      },
      {
        q: 'Apakah ada tiket terusan?',
        a: 'Kami tidak menemukan informasi tiket terusan resmi. Tanyakan kepada pengelola apakah ada paket gabungan antara kawasan dan museum.',
      },
      {
        q: 'Anak atau pelajar gratis?',
        a: 'Kategori tarif khusus tidak kami tetapkan. Tanyakan langsung ke petugas beserta bukti yang diperlukan (kartu pelajar, KTP, dll).',
      },
    ],
    related: ['jam-buka-benteng-rotterdam', 'cara-ke-benteng-rotterdam', 'parkir-benteng-rotterdam', 'museum-la-galigo'],
  },

  // ─────────────────────────────────────────────────────────────
  // Prioritas 3 — jam buka (inti niat "jam buka")
  // ─────────────────────────────────────────────────────────────
  'jam-buka-benteng-rotterdam': {
    slug: 'jam-buka-benteng-rotterdam',
    group: 'visit',
    ready: true,
    title: 'Jam Buka Benteng Rotterdam & Museum La Galigo',
    description:
      'Jam buka Benteng Rotterdam (Maps 19 Okt 2026): setiap hari 08.00–18.00. Museum La Galigo per data pemerintah 08.00–15.00. Dua listing berbeda fasilitas; konfirmasikan masing-masing.',
    h1: 'Jam Buka & Waktu Kunjung',
    lead: 'Fort dan museum memiliki jam operasional berbeda. Perhatikan keduanya agar tidak mendapati ruang tertentu sudah tertutup.',
    updated: '19 Oktober 2026',
    image: PHOTOS.koridor,
    sections: [
      {
        heading: 'Kawasan benteng',
        paragraphs: [
          'Google Maps, diperiksa 19 Oktober 2026, mencantumkan benteng setiap hari 08.00–18.00. Listing ini khusus untuk kawasan benteng, bukan jaminan layanan pada hari kunjungan Anda.',
        ],
      },
      {
        heading: 'Museum La Galigo',
        paragraphs: [
          'Basis data kebudayaan pemerintah mencantumkan Museum La Galigo Senin–Minggu 08.00–15.00. Jam ini berbeda fasilitas dari kawasan benteng.',
        ],
        callout: 'Dahulukan museum bila waktunya lebih pendek, lalu lanjutkan menjelajah kawasan benteng.',
      },
      {
        heading: 'Mengapa jam berbeda',
        paragraphs: [
          'Benteng dan museum dikelola pihak berbeda, sehingga jam operasionalnya tidak sama. Konfirmasikan masing-masing fasilitas kepada pengelolanya.',
        ],
      },
      {
        heading: 'Waktu terbaik dalam sehari',
        paragraphs: [
          'Pagi cenderung lebih sejuk; sore membantu mengurangi paparan panas tropis. Bawa air, topi, dan pelindung matahari.',
        ],
      },
      {
        heading: 'Hari libur & Ramadan',
        paragraphs: [
          'Jam dapat berubah pada hari libur nasional atau selama Ramadan. Cek pengumuman resmi atau tanyakan pengelola sebelum berangkat.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Jam berapa Benteng Rotterdam buka?',
        a: 'Berdasarkan Maps yang diperiksa 19 Oktober 2026, kawasan benteng buka setiap hari 08.00–18.00. Ini khusus benteng, bukan jaminan layanan pada hari kunjungan.',
      },
      {
        q: 'Jam berapa Museum La Galigo buka?',
        a: 'Data pemerintah mencantumkan 08.00–15.00 setiap hari. Karena pengelolaannya berbeda, konfirmasikan jam museum terpisah dari kawasan benteng.',
      },
      {
        q: 'Jam berapa tutup?',
        a: 'Benteng tutup pukul 18.00; museum tutup pukul 15.00 menurut data pemerintah. Jangan menyamakan keduanya.',
      },
      {
        q: 'Boleh datang sore hari?',
        a: 'Ya, kawasan benteng masih terbuka hingga 18.00, tetapi Museum La Galigo kemungkinan sudah tutup pada 15.00. Sesuaikan urutan kunjungan Anda.',
      },
    ],
    related: ['harga-tiket-benteng-rotterdam', 'cara-ke-benteng-rotterdam', 'museum-la-galigo', 'waktu-terbaik-ke-benteng-rotterdam'],
  },

  // ─────────────────────────────────────────────────────────────
  // Prioritas 4 — Museum La Galigo (konten unik, pilar otoritas)
  // ─────────────────────────────────────────────────────────────
  'museum-la-galigo': {
    slug: 'museum-la-galigo',
    group: 'attraction',
    ready: true,
    title: 'Museum La Galigo di Benteng Rotterdam: Koleksi & Jam Kunjung',
    description:
      'Museum La Galigo berada di dalam kawasan Benteng Rotterdam. Pelajari koleksi arkeologi, etnografi, tradisi maritim, dan kebudayaan Bugis–Makassar, serta bedanya dengan jam benteng.',
    h1: 'Museum La Galigo',
    lead: 'Museum ini membantu membaca lapisan sejarah Sulawesi Selatan di dalam benteng. Dahulukan kunjungan karena jam operasionalnya lebih pendek.',
    updated: '19 Oktober 2026',
    image: PHOTOS.tengah,
    sections: [
      {
        heading: 'Di mana dan apa itu',
        paragraphs: [
          'Museum La Galigo berada di dalam kompleks Benteng Rotterdam, Makassar. Ruang pamer ini menyajikan koleksi yang membantu menjelaskan arkeologi, etnografi, tradisi maritim, serta kebudayaan Bugis–Makassar.',
        ],
      },
      {
        heading: 'Koleksi utama',
        paragraphs: [
          'Secara umum koleksi meliputi benda arkeologi, artefak budaya, serta materi yang menjelaskan tradisi maritim dan kehidupan masyarakat Bugis–Makassar.',
        ],
        bullets: [
          'Artefak arkeologi dari Sulawesi Selatan.',
          'Benda etnografi Bugis–Makassar.',
          'Materi yang menghubungkan benteng dengan identitas maritim Makassar.',
        ],
        callout: 'Kami tidak mencantumkan nomor inventaris tertentu; koleksi dapat berubah menurut penataan pameran.',
      },
      {
        heading: 'La Galigo sebagai konteks budaya',
        paragraphs: [
          'La Galigo adalah epik budaya besar dari Sulawesi Selatan. Museum menggunakan nama ini untuk merangkai konteks sejarah dan budaya kawasan, bukan sebagai klaim keaslian naskah tertentu.',
        ],
      },
      {
        heading: 'Jam, tiket, dan etika',
        paragraphs: [
          'Jam museum lebih pendek daripada kawasan benteng (lihat halaman jam buka). Tiket dikelola terpisah (lihat halaman tiket). Di dalam ruang pamer, jaga suara, jangan menyentuh koleksi, dan patuhi larangan fotografi.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Apa isi Museum La Galigo?',
        a: 'Koleksi yang menjelaskan arkeologi, etnografi, tradisi maritim, dan kebudayaan Bugis–Makassar di Sulawesi Selatan. Penataan pameran dapat berubah.',
      },
      {
        q: 'Berapa lama waktu untuk melihat museum?',
        a: 'Sebagai saran perencanaan, alokasikan sekitar 30–60 menit, tergantung minat dan waktu membaca koleksi. Ini bukan durasi kunjungan resmi.',
      },
      {
        q: 'Boleh memotret di museum?',
        a: 'Fotografi pribadi umumnya diperbolehkan di area yang diizinkan, tetapi ruang pamer tertentu atau koleksi dapat dilarang. Patuhi rambu dan tanyakan petugas.',
      },
      {
        q: 'Apakah tiket museum sudah termasuk tiket benteng?',
        a: 'Pengelolaan museum berbeda dari kawasan benteng, sehingga tanyakan apakah ada tiket gabungan atau keduanya dikenakan biaya terpisah.',
      },
    ],
    related: ['jam-buka-benteng-rotterdam', 'harga-tiket-benteng-rotterdam', 'sejarah-benteng-rotterdam', 'cara-ke-benteng-rotterdam'],
  },

  // ─────────────────────────────────────────────────────────────
  // Prioritas 5 — sejarah (pilar otoritas)
  // ─────────────────────────────────────────────────────────────
  'sejarah-benteng-rotterdam': {
    slug: 'sejarah-benteng-rotterdam',
    group: 'attraction',
    ready: true,
    title: 'Sejarah Benteng Rotterdam: Dari Kerajaan Gowa ke Cagar Budaya',
    description:
      'Sejarah Benteng Rotterdam Makassar: benteng Ujung Pandang 1545 pada masa Gowa, Perjanjian Bungaya 1667, pengambilalihan VOC, pengasingan Diponegoro, hingga cagar budaya hari ini.',
    h1: 'Sejarah Benteng Rotterdam',
    lead: 'Fortifikasi ini adalah arsip batu Makassar: dari kerajaan maritim Gowa–Tallo, konflik dagang abad ke-17, pusat VOC, masa pengasingan, hingga museum hari ini.',
    updated: '19 Oktober 2026',
    image: PHOTOS.koridor,
    sections: [
      {
        heading: '1545 · Kerajaan Gowa',
        paragraphs: [
          'Sumber pariwisata nasional mencatat pembangunan benteng pada 1545 pada masa Kerajaan Gowa, dengan nama awal Ujung Pandang.',
          'Penomoran raja berbeda antar sumber pemerintah, sehingga panduan ini tidak menetapkan satu nomor raja tertentu.',
        ],
      },
      {
        heading: '1667 · Perjanjian Bungaya',
        paragraphs: [
          'Setelah Perang Gowa, Perjanjian Bungaya menempatkan Benteng Ujung Pandang di bawah kendali VOC. Fortifikasi lain diwajibkan dihancurkan, sementara benteng ini dipertahankan dan menjadi pusat strategis baru.',
        ],
      },
      {
        heading: 'Akhir abad ke-17 · VOC & nama Rotterdam',
        paragraphs: [
          'Cornelis Speelman menamai ulang benteng "Rotterdam" dan VOC membangun kembali kompleks dengan bahasa arsitektur Eropa, membentuk tata kota kolonial di sekitarnya.',
        ],
      },
      {
        heading: 'Abad ke-19 · Pengasingan Diponegoro',
        paragraphs: [
          'Setelah Perang Jawa, Pangeran Diponegoro diasingkan ke Makassar. Benteng berkaitan erat dengan masa penahanannya pada 1833–1855.',
        ],
      },
      {
        heading: 'Masa kini · Cagar budaya',
        paragraphs: [
          'Kompleks berfungsi sebagai ruang publik sejarah dan kebudayaan, dengan Museum La Galigo di dalamnya menjelaskan arkeologi, etnografi, tradisi maritim, dan kebudayaan Bugis–Makassar.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Kapan Benteng Rotterdam dibangun?',
        a: 'Sumber pariwisata nasional mencatat pembangunan pada 1545 pada masa Kerajaan Gowa, dengan nama awal Ujung Pandang.',
      },
      {
        q: 'Siapa yang membangun benteng ini?',
        a: 'Benteng awalnya dibangun pada masa Kerajaan Gowa sebelum berpindah ke kendali VOC menyusul Perjanjian Bungaya 1667.',
      },
      {
        q: 'Mengapa disebut Rotterdam?',
        a: 'Cornelis Speelman menamai ulang benteng "Rotterdam" pada akhir abad ke-17 saat VOC membangun kembali kompleks dengan gaya arsitektur Eropa.',
      },
      {
        q: 'Apa hubungannya dengan Pangeran Diponegoro?',
        a: 'Setelah Perang Jawa, Pangeran Diponegoro diasingkan ke Makassar dan benteng berkaitan dengan masa penahanannya pada 1833–1855.',
      },
    ],
    related: ['museum-la-galigo', 'benteng-panyua-julukan', 'perjanjian-bungaya', 'pangeran-diponegoro-benteng-rotterdam'],
  },

  // ─────────────────────────────────────────────────────────────
  // Silo A — arsitektur & konten atraksi (lanjutan)
  // ─────────────────────────────────────────────────────────────
  'arsitektur-benteng-rotterdam': {
    slug: 'arsitektur-benteng-rotterdam',
    group: 'attraction',
    ready: true,
    title: 'Arsitektur Benteng Rotterdam: Bentuk Penyu & Gaya Kolonial',
    description:
      'Bentuk penyu, bastion, lapisan VOC, atap pelana, dan hubungan benteng dengan garis pantai serta kota lama Makassar.',
    h1: 'Arsitektur Benteng Rotterdam',
    lead: 'Benteng ini bukan sekadar dinding batu: tata letak, bentuk pertahanan, dan bahan bangunan menceritakan lapisan Gowa, VOC, dan kota kolonial Makassar.',
    updated: '19 Oktober 2026',
    image: PHOTOS.fasad,
    sections: [
      {
        heading: 'Denah bentuk penyu',
        paragraphs: [
          'Benteng Ujung Pandang awal berdenah segi empat. Julukan "Panyua" (penyu) merujuk pada lekuk denah dan posisinya di tepi laut.',
          'Catatan lama tentang denah bervariasi, sehingga kami tidak menetapkan ukuran atau koordinat bastion tertentu.',
        ],
        callout: 'Bentuk penyu adalah julukan, bukan penamaan administratif resmi.',
      },
      {
        heading: 'Bastion & pertahanan',
        paragraphs: [
          'Sudut benteng dilengkapi bastion untuk bidang tembak silang — ciri khas benteng abad ke-17.',
          'Sebagai benda cagar budaya, beberapa area seperti tangga curam atau atas bastion mungkin tidak terbuka untuk umum.',
        ],
        bullets: [
          'Baca rambu sebelum naik struktur.',
          'Tanya pengelola bagian mana yang boleh diinjak.',
        ],
      },
      {
        heading: 'Lapisan VOC & gaya kolonial',
        paragraphs: [
          'Setelah 1667, VOC membangun kembali kompleks dengan batu, atap pelana, dan bukaan bergaya Eropa — berbeda dari struktur awal masa Gowa.',
        ],
      },
      {
        heading: 'Benteng & garis pantai / kota lama',
        paragraphs: [
          'Dulu benteng lebih dekat ke laut. Reklamasi dan pertumbuhan kota menggeser tepi pantai; hari ini ia berbatasan dengan jalan kota dan kawasan Losari.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Mengapa bentuknya seperti penyu?',
        a: 'Julukan Panyua merujuk pada lekuk denah dan posisi tepi laut, bukan penamaan resmi yang terdaftar di peta.',
      },
      {
        q: 'Apa itu bastion?',
        a: 'Sudut menonjol yang memberi bidang tembak silang; sebagian mungkin tertutup demi pelestarian.',
      },
      {
        q: 'Atap pelana itu dari masa VOC?',
        a: 'Ya, gaya atap Eropa masuk saat VOC membangun ulang kompleks pasca-1667.',
      },
      {
        q: 'Boleh naik ke bastion?',
        a: 'Ikuti rambu; sebagian struktur ditutup untuk menjaga kelestarian benda cagar budaya.',
      },
    ],
    related: ['benteng-panyua-julukan', 'sejarah-benteng-rotterdam', 'bastion-benteng-rotterdam', 'kota-lama-makassar'],
  },

  'koleksi-museum-la-galigo': {
    slug: 'koleksi-museum-la-galigo',
    group: 'attraction',
    ready: true,
    title: 'Koleksi Museum La Galigo: Naskah, Artefak & Budaya Bugis-Makassar',
    description:
      'La Galigo, artefak arkeologi, etnografi, dan tradisi maritim yang dijelaskan di museum dalam benteng.',
    h1: 'Koleksi Museum La Galigo',
    lead: 'Halaman ini menarik benang tentang apa yang biasanya dipamerkan, tanpa mendikte nomor inventaris atau klaim keaslian naskah tertentu.',
    updated: '19 Oktober 2026',
    image: PHOTOS.tengah,
    sections: [
      {
        heading: 'Apa itu La Galigo',
        paragraphs: [
          'La Galigo adalah epik budaya Sulawesi Selatan, salah satu karya sastra terpanjang di dunia. Museum memakai nama ini sebagai payung narasi budaya.',
        ],
      },
      {
        heading: 'Kelompok koleksi',
        bullets: [
          'Naskah dan teks (epigrafi) terkait budaya lokal.',
          'Artefak arkeologi dari Sulawesi Selatan.',
          'Benda etnografi Bugis–Makassar.',
          'Materi tradisi maritim dan kehidupan masyarakat pesisir.',
        ],
      },
      {
        heading: 'Cara menikmati pameran',
        paragraphs: [
          'Baca label, ikuti alur ruang, dan ajukan pertanyaan ke pamong. Durasi saran 30–60 menit tergantung minat membaca.',
        ],
      },
      {
        heading: 'Catatan keaslian',
        callout: 'Kami tidak menyatakan naskah tertentu sebagai "asli La Galigo"; penataan pameran dapat berubah.',
      },
    ],
    faqs: [
      {
        q: 'Apakah ada naskah La Galigo asli?',
        a: 'Museum menyajikan konteks budaya; kami tidak mengklaim keaslian naskah tertentu agar tidak menyesatkan pengunjung.',
      },
      {
        q: 'Berapa lama melihat koleksi?',
        a: 'Sekitar 30–60 menit sebagai saran perencanaan, bukan durasi kunjungan resmi.',
      },
      {
        q: 'Boleh memotret koleksi?',
        a: 'Area tertentu dilarang; patuhi rambu dan tanyakan petugas.',
      },
      {
        q: 'Gratis atau berbayar?',
        a: 'Tiket museum dikelola terpisah — lihat halaman tiket benteng.',
      },
    ],
    related: ['museum-la-galigo', 'sejarah-benteng-rotterdam', 'jam-buka-benteng-rotterdam', 'harga-tiket-benteng-rotterdam'],
  },

  'pangeran-diponegoro-benteng-rotterdam': {
    slug: 'pangeran-diponegoro-benteng-rotterdam',
    group: 'attraction',
    ready: true,
    title: 'Jejak Pangeran Diponegoro di Benteng Rotterdam (1833–1855)',
    description: 'Pengasingan Diponegoro ke Makassar dan ruang penahanan di benteng.',
    h1: 'Jejak Pangeran Diponegoro',
    lead: 'Setelah Perang Jawa (1825–1830), Pangeran Diponegoro dibuang ke Makassar dan ditahan di benteng ini hingga wafat pada 1855.',
    updated: '19 Oktober 2026',
    image: PHOTOS.koridor,
    sections: [
      {
        heading: 'Latar belakang pengasingan',
        paragraphs: [
          'Pasca-Perang Jawa, pihak kolonial membuang tokoh ini ke Sulawesi Selatan. Benteng menjadi salah satu tempat penahanan selama pengasingannya.',
        ],
      },
      {
        heading: 'Masa di benteng (1833–1855)',
        paragraphs: [
          'Ia hidup dalam lingkungan yang terbatas di dalam benteng. Catatan sejarah mencatat wafatnya pada 1855.',
        ],
      },
      {
        heading: 'Penanda hari ini',
        paragraphs: [
          'Dalam kompleks terdapat ruang atau plakat yang mengingatkan masa tersebut sebagai bagian pelestarian cagar budaya.',
        ],
      },
      {
        heading: 'Konteks sumber',
        callout: 'Tahun dan detail penahanan bervariasi antar catatan; kami merujuk rentang 1833–1855 secara umum.',
      },
    ],
    faqs: [
      {
        q: 'Mengapa Diponegoro diasingkan ke Makassar?',
        a: 'Pasca-Perang Jawa, pihak kolonial membuangnya ke Sulawesi Selatan, dan benteng menjadi tempat penahanan.',
      },
      {
        q: 'Berapa lama ia di benteng?',
        a: 'Sekitar 1833–1855 menurut catatan sejarah umum.',
      },
      {
        q: 'Apakah ruang penahanannya dibuka?',
        a: 'Tergantung penataan kompleks; tanyakan kepada pengelola saat berkunjung.',
      },
      {
        q: 'Apa hubungannya dengan benteng?',
        a: 'Benteng adalah tempat penahanan selama masa pengasingannya di Makassar.',
      },
    ],
    related: ['sejarah-benteng-rotterdam', 'museum-la-galigo', 'perjanjian-bungaya', 'benteng-panyua-julukan'],
  },

  'perjanjian-bungaya': {
    slug: 'perjanjian-bungaya',
    group: 'attraction',
    ready: true,
    title: 'Perjanjian Bungaya 1667 & Jatuhnya Benteng ke VOC',
    description: 'Latar belakang perang Gowa, perjanjian, dan pengambilalihan benteng oleh VOC.',
    h1: 'Perjanjian Bungaya',
    lead: 'Perjanjian Bungaya 1667 adalah titik balik: benteng yang dibangun Gowa berpindah ke kendali VOC dan menjadi pusat kolonial baru.',
    updated: '19 Oktober 2026',
    image: PHOTOS.fasad,
    sections: [
      {
        heading: 'Latar Perang Gowa',
        paragraphs: [
          'Ketegangan dagang dan politik antara Gowa–Tallo dengan VOC memuncak. Benteng Ujung Pandang awalnya milik Gowa.',
        ],
      },
      {
        heading: 'Isi pokok perjanjian',
        paragraphs: [
          'Perjanjian 1667 menempatkan benteng di bawah VOC. Fortifikasi lain diwajibkan dihancurkan, sementara benteng ini dipertahankan dan menjadi pangkalan strategis.',
        ],
      },
      {
        heading: 'Dampak bagi Makassar',
        paragraphs: [
          'Pelabuhan dan tata perdagangan diatur ulang; benteng menjadi pusat kendali VOC di Sulawesi Selatan.',
        ],
      },
      {
        heading: 'Sumber & catatan',
        callout: 'Detail pasal bervariasi antar catatan; kami merujuk tahun 1667 secara umum, bukan klaim tanggal pasti.',
      },
    ],
    faqs: [
      {
        q: 'Kapan Perjanjian Bungaya?',
        a: 'Tahun 1667, menurut catatan sejarah umum Makassar.',
      },
      {
        q: 'Mengapa benteng tidak dihancurkan?',
        a: 'VOC mempertahankannya sebagai pusat kendali setelah perjanjian.',
      },
      {
        q: 'Siapa pihak yang terlibat?',
        a: 'Gowa–Tallo di satu sisi dan VOC di sisi lain.',
      },
      {
        q: 'Hubungannya dengan nama Rotterdam?',
        a: 'Pasca-perjanjian, VOC membangun ulang dan menamai benteng "Rotterdam".',
      },
    ],
    related: ['sejarah-benteng-rotterdam', 'benteng-panyua-julukan', 'museum-la-galigo', 'arsitektur-benteng-rotterdam'],
  },

  'benteng-panyua-julukan': {
    slug: 'benteng-panyua-julukan',
    group: 'attraction',
    ready: true,
    title: 'Mengapa Disebut Benteng Panyua? Arti Julukan Penyu',
    description: 'Julukan Ujung Pandang, Panyua, dan Rotterdam serta makna simbol penyu.',
    h1: 'Benteng Panyua & Julukannya',
    lead: 'Selain "Rotterdam", benteng dikenal dengan nama Ujung Pandang dan julukan Panyua (penyu). Mari bedah mana nama resmi dan mana julukan.',
    updated: '19 Oktober 2026',
    image: PHOTOS.fasad,
    sections: [
      {
        heading: 'Ujung Pandang (nama awal)',
        paragraphs: [
          'Nama asal dari masa Kerajaan Gowa yang masih dipakai warga setempat hingga hari ini.',
        ],
      },
      {
        heading: 'Panyua (penyu)',
        paragraphs: [
          'Julukan yang merujuk pada lekuk denah dan posisi tepi laut. Ini bukan penamaan administratif resmi.',
        ],
      },
      {
        heading: 'Rotterdam (penamaan VOC)',
        paragraphs: [
          'Nama yang diberikan VOC pasca-1667 dan paling umum dipakai di peta serta rambu saat ini.',
        ],
      },
      {
        heading: 'Mana yang benar dipakai?',
        callout: 'Ketiganya merujuk objek sama. Di peta resmi gunakan "Benteng Rotterdam" agar mudah ditemukan navigaasi.',
      },
    ],
    faqs: [
      {
        q: 'Mengapa disebut Panyua?',
        a: 'Julukan penyu dari bentuk denah dan posisi tepi laut, bukan nama resmi.',
      },
      {
        q: 'Apakah Panyua nama resmi?',
        a: 'Bukan; nama resmi di peta adalah Benteng Rotterdam.',
      },
      {
        q: 'Apa beda Ujung Pandang dan Rotterdam?',
        a: 'Nama awal masa Gowa versus penamaan VOC pasca-1667.',
      },
      {
        q: 'Mana yang dipakai peta?',
        a: 'Benteng Rotterdam adalah nama yang terdaftar di peta dan rambu resmi.',
      },
    ],
    related: ['sejarah-benteng-rotterdam', 'arsitektur-benteng-rotterdam', 'perjanjian-bungaya', 'benteng-rotterdam-vs-lainnya'],
  },

  'bastion-benteng-rotterdam': {
    slug: 'bastion-benteng-rotterdam',
    group: 'attraction',
    ready: true,
    title: 'Bastion & Pertahanan Benteng Rotterdam',
    description: 'Bentuk pertahanan, bastion, dan area yang dapat dijelajahi pengunjung.',
    h1: 'Bastion & Pertahanan',
    lead: 'Benteng dirancang sebagai sistem pertahanan berbenteng sudut (bastion). Kenali bagian yang bisa dijelajahi dan yang dijaga pelestarian.',
    updated: '19 Oktober 2026',
    image: PHOTOS.koridor,
    sections: [
      {
        heading: 'Apa itu bastion',
        paragraphs: [
          'Sudut menonjol yang memberi bidang tembak silang — ciri khas benteng abad ke-17 di Nusantara.',
        ],
      },
      {
        heading: 'Denah & sisi',
        paragraphs: [
          'Benteng berdenah segi empat dengan bastion di sudut; satu sisi menghadap jalan kota dan dahulu menghadap laut.',
        ],
      },
      {
        heading: 'Area yang bisa dijelajahi',
        paragraphs: [
          'Halaman dalam dan ruang pamer umumnya terbuka. Tangga curam dan atas bastion tertentu mungkin ditutup demi keselamatan.',
        ],
      },
      {
        heading: 'Etika pengunjung',
        bullets: [
          'Ikuti rambu sebelum naik struktur.',
          'Jangan naik bagian yang dibatasi.',
          'Jaga jarak dari tepi bastion.',
        ],
        callout: 'Struktur tua rentan; nikmati dari jarak aman.',
      },
    ],
    faqs: [
      {
        q: 'Apa itu bastion?',
        a: 'Sudut pertahanan yang memberi tembakan silang antar sisi.',
      },
      {
        q: 'Boleh naik ke atas bastion?',
        a: 'Ikuti rambu; sebagian struktur ditutup agar tidak rusak.',
      },
      {
        q: 'Berapa banyak bastion?',
        a: 'Kami tidak menetapkan jumlah pasti; lihat denah di lokasi.',
      },
      {
        q: 'Area apa yang terbuka?',
        a: 'Halaman dalam dan ruang pamer umumnya terbuka untuk pengunjung.',
      },
    ],
    related: ['arsitektur-benteng-rotterdam', 'sejarah-benteng-rotterdam', 'tips-berkunjung-benteng-rotterdam', 'aksesibilitas-benteng-rotterdam'],
  },

  'foto-benteng-rotterdam': {
    slug: 'foto-benteng-rotterdam',
    group: 'attraction',
    ready: true,
    title: 'Spot Foto Benteng Rotterdam & Tips Tanpa Melanggar Aturan',
    description: 'Titik foto estetik, cahaya terbaik, dan aturan drone serta tripod.',
    h1: 'Spot Foto & Aturan',
    lead: 'Benteng memberi latar kuat untuk foto: dinding batu, koridor, dan halaman dalam. Ambil dengan menghormati cagar budaya dan aturan.',
    updated: '19 Oktober 2026',
    image: PHOTOS.acara,
    sections: [
      {
        heading: 'Titik foto populer',
        bullets: [
          'Fasad batu dari arah jalan.',
          'Koridor atau teras benteng.',
          'Halaman dalam yang luas.',
          'Kontras siang tajam versus senja hangat.',
        ],
        callout: 'Jangan masuk area yang dibatasi hanya demi satu frame foto.',
      },
      {
        heading: 'Cahaya terbaik',
        paragraphs: [
          'Pagi dan sore memberi cahaya lembut; siang tajam untuk detail tekstur batu.',
        ],
      },
      {
        heading: 'Tripod & alat',
        paragraphs: [
          'Tripod umumnya boleh di area terbuka; di ruang pamer mungkin dibatasi agar tak mengganggu. Tanyakan pamong.',
        ],
      },
      {
        heading: 'Drone',
        paragraphs: [
          'Lihat halaman aturan drone. Terbang tanpa koordinasi umumnya dilarang demi keselamatan dan privasi.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Di mana spot foto terbaik?',
        a: 'Fasad, koridor, dan halaman dalam memberi latar paling kuat.',
      },
      {
        q: 'Boleh pakai tripod?',
        a: 'Area terbuka umumnya boleh; ruang pamer tanyakan pamong.',
      },
      {
        q: 'Boleh terbang drone?',
        a: 'Lihat aturan drone benteng; umumnya perlu izin dan tidak boleh terbang bebas.',
      },
      {
        q: 'Kapan cahaya terbaik?',
        a: 'Pagi dan sore hari untuk hasil paling lembut.',
      },
    ],
    related: ['aturan-drone-benteng-rotterdam', 'arsitektur-benteng-rotterdam', 'tips-berkunjung-benteng-rotterdam', 'waktu-terbaik-ke-benteng-rotterdam'],
  },

  'acara-di-benteng-rotterdam': {
    slug: 'acara-di-benteng-rotterdam',
    group: 'attraction',
    ready: true,
    title: 'Acara & Kegiatan Budaya di Benteng Rotterdam',
    description: 'Penggunaan ruang halaman untuk kegiatan budaya dan cara memverifikasi jadwal.',
    h1: 'Acara & Kegiatan',
    lead: 'Halaman dalam benteng kerap dipakai untuk kegiatan budaya dan komunitas. Jadwal tidak tetap, jadi verifikasi sebelum datang.',
    updated: '19 Oktober 2026',
    image: PHOTOS.acara,
    sections: [
      {
        heading: 'Jenis kegiatan',
        paragraphs: [
          'Pagelaran seni, pameran, dan kegiatan warga dapat menggunakan halaman atau ruang benteng sebagai latar.',
        ],
      },
      {
        heading: 'Mengapa di benteng',
        paragraphs: [
          'Ruang terbuka bernilai sejarah cocok untuk pertemuan budaya dan mengenang warisan kota.',
        ],
      },
      {
        heading: 'Cara verifikasi jadwal',
        callout: 'Cek pengumuman pengelola atau sumber resmi setempat, atau tanyakan sebelum berangkat. Kami tidak mencantumkan jadwal pasti.',
      },
      {
        heading: 'Saat ada kegiatan',
        paragraphs: [
          'Jalan di sekitar bisa lebih padat; datang lebih awal dan gunakan transportasi umum bila memungkinkan.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Apakah ada acara rutin?',
        a: 'Jadwal tidak tetap; verifikasi ke pengelola atau sumber resmi setempat.',
      },
      {
        q: 'Gratis atau berbayar?',
        a: 'Tergantung penyelenggara; tanyakan di lokasi.',
      },
      {
        q: 'Kapan halaman dipakai?',
        a: 'Bervariasi menurut agenda; cek pengumuman resmi.',
      },
      {
        q: 'Apakah acara menutup akses benteng?',
        a: 'Mungkin memengaruhi parkir dan jalan; datang lebih awal untuk antisipasi.',
      },
    ],
    related: ['museum-la-galigo', 'tips-berkunjung-benteng-rotterdam', 'pantai-losari', 'waktu-terbaik-ke-benteng-rotterdam'],
  },

  'jalur-wisata-budaya-benteng': {
    slug: 'jalur-wisata-budaya-benteng',
    group: 'attraction',
    ready: true,
    title: 'Jalur Wisata Budaya Benteng Rotterdam (Panduan Jalan Kaki)',
    description: 'Urutan jalan kaki dan hubungan benteng dengan kota lama.',
    h1: 'Jalur Wisata Budaya',
    lead: 'Susun jalan kaki agar halaman, museum, dan bastion terbaca dalam satu alur tanpa bolak-balik.',
    updated: '19 Oktober 2026',
    image: PHOTOS.tengah,
    sections: [
      {
        heading: 'Urutan saran',
        bullets: [
          'Gerbang atau akses utama (Jl. Ujung Pandang).',
          'Halaman dalam benteng.',
          'Museum La Galigo.',
          'Koridor atau teras.',
          'Sisi bastion, lalu keluar ke jalan kota / Losari.',
        ],
      },
      {
        heading: 'Waktu & istirahat',
        paragraphs: [
          'Alokasikan 90–120 menit. Gunakan naungan dan bawa air minum.',
        ],
      },
      {
        heading: 'Sambung ke kota lama',
        paragraphs: [
          'Dari benteng bisa berjalan ke koridor kolonial dan pecinan; jarak bervariasi, cek peta sebelum berangkat.',
        ],
      },
      {
        heading: 'Tips jalan kaki',
        callout: 'Siang hari panas; pakai alas kaki nyaman dan topi.',
      },
    ],
    faqs: [
      {
        q: 'Berapa lama keliling benteng?',
        a: 'Sekitar 90–120 menit sebagai saran perencanaan.',
      },
      {
        q: 'Boleh jalan kaki ke kota lama?',
        a: 'Ya, koridor kolonial dan pecinan dekat; cek jarak pada peta.',
      },
      {
        q: 'Mulai dari mana?',
        a: 'Akses utama di Jl. Ujung Pandang, Kec. Ujung Pandang.',
      },
      {
        q: 'Ada peta jalan kaki?',
        a: 'Lihat halaman peta wisata Makassar untuk titik dan jarak.',
      },
    ],
    related: ['kota-lama-makassar', 'museum-la-galigo', 'tips-berkunjung-benteng-rotterdam', 'waktu-terbaik-ke-benteng-rotterdam'],
  },

  'benteng-rotterdam-vs-lainnya': {
    slug: 'benteng-rotterdam-vs-lainnya',
    group: 'attraction',
    ready: true,
    title: 'Benteng Rotterdam vs Benteng Makassar Lainnya',
    description: 'Perbedaan dengan benteng lain di Sulawesi Selatan dan mengapa yang ini paling lengkap.',
    h1: 'Benteng Rotterdam vs Lainnya',
    lead: 'Makassar punya beberapa benteng bersejarah. Halaman ini membandingkan secara umum tanpa mendikte peringkat resmi.',
    updated: '19 Oktober 2026',
    image: PHOTOS.fasad,
    sections: [
      {
        heading: 'Lanskap benteng Sulsel',
        paragraphs: [
          'Beberapa benteng peninggalan Gowa dan VOC tersebar di Sulawesi Selatan; sebagian kini tinggal reruntuhan.',
        ],
      },
      {
        heading: 'Mengapa Rotterdam paling utuh',
        paragraphs: [
          'Karena dipertahankan VOC sebagai pusat kendali, lalu terus dipelihara sebagai cagar budaya dan museum.',
        ],
      },
      {
        heading: 'Perbedaan pengalaman',
        bullets: [
          'Rotterdam: kompleks utuh plus Museum La Galigo.',
          'Benteng lain: mungkin reruntuhan atau area terbuka tanpa ruang pamer.',
        ],
      },
      {
        heading: 'Pilihan pengunjung',
        callout: 'Pilih berdasarkan minat; kami tidak memberi peringkat "terbaik".',
      },
    ],
    faqs: [
      {
        q: 'Benteng mana yang paling utuh?',
        a: 'Rotterdam paling terjaga karena peran pusat dan pemeliharaan berkelanjutan.',
      },
      {
        q: 'Apakah benteng lain layak dikunjungi?',
        a: 'Sebagian berupa reruntuhan atau area terbuka; sesuaikan dengan minat Anda.',
      },
      {
        q: 'Apa keunggulan Rotterdam?',
        a: 'Kompleks utuh dan adanya Museum La Galigo di dalamnya.',
      },
      {
        q: 'Apakah masuknya gratis?',
        a: 'Lihat halaman tiket benteng untuk status kawasan dan museum.',
      },
    ],
    related: ['sejarah-benteng-rotterdam', 'museum-la-galigo', 'arsitektur-benteng-rotterdam', 'harga-tiket-benteng-rotterdam'],
  },

  // ─────────────────────────────────────────────────────────────
  // Silo B — rencana kunjungan (lanjutan)
  // ─────────────────────────────────────────────────────────────
  'parkir-benteng-rotterdam': {
    slug: 'parkir-benteng-rotterdam',
    group: 'visit',
    ready: true,
    title: 'Parkir di Benteng Rotterdam: Lokasi, Kapasitas & Biaya',
    description: 'Lokasi parkir resmi, kapasitas, biaya, dan tips akhir pekan.',
    h1: 'Parkir di Benteng Rotterdam',
    lead: 'Bawa kendaraan? Siapkan parkir di sekitar kompleks. Kapasitas dan biaya dapat berubah, jadi konfirmasikan di lokasi.',
    updated: '19 Oktober 2026',
    image: PHOTOS.fasad,
    sections: [
      {
        heading: 'Di mana parkir',
        paragraphs: [
          'Area parkir berada di sekitar kompleks; ikuti rambu dan petugas.',
        ],
        callout: 'Kami tidak menetapkan kapasitas atau jumlah slot pasti; kondisi harian bervariasi.',
      },
      {
        heading: 'Biaya',
        paragraphs: [
          'Tarif parkir bukan yang kami tetapkan. Tanyakan retribusi resmi kepada petugas saat masuk.',
        ],
      },
      {
        heading: 'Akhir pekan & acara',
        paragraphs: [
          'Area lebih padat pada Sabtu–Minggu dan saat ada kegiatan. Datang lebih awal untuk tempat yang lebih mudah.',
        ],
      },
      {
        heading: 'Tips',
        bullets: [
          'Catat titik parkir agar mudah kembali.',
          'Jangan parkir di bahu jalan.',
          'Bawa uang kecil untuk retribusi.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Di mana parkir terdekat?',
        a: 'Di sekitar kompleks; ikuti rambu dan arah petugas.',
      },
      {
        q: 'Berapa biaya parkir?',
        a: 'Konfirmasi retribusi resmi di lokasi karena tarif dapat berubah.',
      },
      {
        q: 'Apakah kapasitasnya besar?',
        a: 'Bervariasi; datang lebih awal saat ramai untuk antisipasi.',
      },
      {
        q: 'Boleh parkir di bahu jalan?',
        a: 'Tidak disarankan; gunakan area parkir resmi di sekitar kompleks.',
      },
    ],
    related: ['cara-ke-benteng-rotterdam', 'harga-tiket-benteng-rotterdam', 'jam-buka-benteng-rotterdam', 'fasilitas-benteng-rotterdam'],
  },

  'waktu-terbaik-ke-benteng-rotterdam': {
    slug: 'waktu-terbaik-ke-benteng-rotterdam',
    group: 'visit',
    ready: true,
    title: 'Waktu Terbaik Kunjungi Benteng Rotterdam (Pagi/Sore/Musim)',
    description: 'Iklim tropis, kenyamanan pagi/sore, dan pengaruh musim hujan.',
    h1: 'Waktu Terbaik Kunjung',
    lead: 'Makassar beriklim tropis. Pilih pagi atau sore untuk kenyamanan, dan perhatikan pola hujan.',
    updated: '19 Oktober 2026',
    image: PHOTOS.koridor,
    sections: [
      {
        heading: 'Dalam sehari',
        paragraphs: [
          'Pagi sejuk dan nyaman untuk jalan kaki; sore membantu menghindari panas puncak.',
        ],
        bullets: [
          'Bawa air minum.',
          'Gunakan topi dan pelindung matahari.',
        ],
      },
      {
        heading: 'Musim',
        paragraphs: [
          'Tahun dibagi kemarau dan hujan; hujan bisa turun tiba-tiba.',
        ],
        callout: 'Pantau prakiraan cuaca pada hari perjalanan.',
      },
      {
        heading: 'Berapa lama',
        paragraphs: [
          'Siapkan 90–150 menit untuk benteng dan museum.',
        ],
      },
      {
        heading: 'Menyesuaikan jam buka',
        paragraphs: [
          'Ingat museum tutup lebih awal (15.00); dahulukan museum sebelum halaman terbuka.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Kapan paling nyaman?',
        a: 'Pagi atau sore hari menghindari panas tropis puncak.',
      },
      {
        q: 'Apakah musim hujan buruk?',
        a: 'Hujan dapat turun tiba-tiba; bawa payung atau jas hujan.',
      },
      {
        q: 'Berapa lama ideal?',
        a: 'Sekitar 90–150 menit untuk benteng dan Museum La Galigo.',
      },
      {
        q: 'Bagaimana dengan museum?',
        a: 'Dahulukan karena Museum La Galigo tutup lebih awal, pukul 15.00.',
      },
    ],
    related: ['jam-buka-benteng-rotterdam', 'museum-la-galigo', 'tips-berkunjung-benteng-rotterdam', 'foto-benteng-rotterdam'],
  },

  'panduan-keluarga-benteng-rotterdam': {
    slug: 'panduan-keluarga-benteng-rotterdam',
    group: 'visit',
    ready: true,
    title: 'Panduan Keluarga ke Benteng Rotterdam: Anak & Lansia',
    description: 'Rute ramah anak, naungan, air minum, dan tips menjelaskan sejarah.',
    h1: 'Panduan Keluarga',
    lead: 'Benteng terbuka dan datar di banyak bagian, cocok untuk keluarga. Siapkan naungan, cairan, dan penjelasan sederhana untuk anak.',
    updated: '19 Oktober 2026',
    image: PHOTOS.tengah,
    sections: [
      {
        heading: 'Rute ramah',
        paragraphs: [
          'Halaman dalam dan koridor datar lebih mudah diakses anak dan lansia; hindari tangga curam atau atas bastion.',
        ],
      },
      {
        heading: 'Kenyamanan',
        bullets: [
          'Bawa air minum.',
          'Gunakan naungan saat siang.',
          'Istirahat berkala.',
          'Pakai alas kaki nyaman.',
        ],
      },
      {
        heading: 'Menjelaskan sejarah ke anak',
        paragraphs: [
          'Fokus cerita singkat — benteng tua, kapal, budaya Bugis — daripada tanggal yang rumit.',
        ],
      },
      {
        heading: 'Lansia',
        callout: 'Cek halaman aksesibilitas untuk kursi roda dan titik istirahat teduh.',
      },
    ],
    faqs: [
      {
        q: 'Apakah ramah anak?',
        a: 'Ya, halaman datar cocok; awasi tangga dan area terbatas.',
      },
      {
        q: 'Boleh bawa kereta bayi?',
        a: 'Area datar umumnya bisa; hindari tangga curam.',
      },
      {
        q: 'Apakah ada naungan?',
        a: 'Sebagian koridor dan ruang teduh; siapkan topi sebagai cadangan.',
      },
      {
        q: 'Bagaimana menjelaskan ke anak?',
        a: 'Gunakan cerita singkat dan benda visual, bukan detail tahun.',
      },
    ],
    related: ['aksesibilitas-benteng-rotterdam', 'tips-berkunjung-benteng-rotterdam', 'waktu-terbaik-ke-benteng-rotterdam', 'fasilitas-benteng-rotterdam'],
  },

  'aksesibilitas-benteng-rotterdam': {
    slug: 'aksesibilitas-benteng-rotterdam',
    group: 'visit',
    ready: true,
    title: 'Aksesibilitas Benteng Rotterdam untuk Kursi Roda',
    description: 'Halaman yang rata versus tangga/bastion dan rute yang disarankan.',
    h1: 'Aksesibilitas',
    lead: 'Sebagai cagar budaya, benteng punya lantai datar di halaman namun juga tangga dan ambang batu. Kenali rute yang bisa diakses.',
    updated: '19 Oktober 2026',
    image: PHOTOS.tengah,
    sections: [
      {
        heading: 'Area datar',
        paragraphs: [
          'Halaman dalam umumnya rata dan bisa diakses kursi roda; ruang pamer di lantai dasar biasanya dapat dijangkau.',
        ],
      },
      {
        heading: 'Tantangan',
        paragraphs: [
          'Tangga curam, ambang batu, dan atas bastion tidak ramah kursi roda.',
        ],
      },
      {
        heading: 'Rute saran',
        bullets: [
          'Akses utama → halaman dalam → ruang pamer dasar.',
          'Hindari sisi bastion atas dan tangga curam.',
        ],
      },
      {
        heading: 'Verifikasi',
        callout: 'Tanya pengelola tentang fasilitas bantu dan akses hari ini; kondisi dapat berubah.',
      },
    ],
    faqs: [
      {
        q: 'Apakah bisa diakses kursi roda?',
        a: 'Halaman datar sebagian besar ya; beberapa struktur tua tidak.',
      },
      {
        q: 'Bagian mana yang sulit?',
        a: 'Tangga dan atas bastion serta ambang batu.',
      },
      {
        q: 'Apakah museum accessible?',
        a: 'Ruang dasar umumnya; tanyakan pamong untuk detail.',
      },
      {
        q: 'Ada fasilitas bantu?',
        a: 'Tanyakan pengelola di lokasi mengenai ketersediaan hari ini.',
      },
    ],
    related: ['panduan-keluarga-benteng-rotterdam', 'tips-berkunjung-benteng-rotterdam', 'parkir-benteng-rotterdam', 'fasilitas-benteng-rotterdam'],
  },

  'fasilitas-benteng-rotterdam': {
    slug: 'fasilitas-benteng-rotterdam',
    group: 'visit',
    ready: true,
    title: 'Fasilitas di Benteng Rotterdam: Toilet, Warung & ATM',
    description: 'Jenis fasilitas di dalam dan di sekitar kompleks, netral dan tanpa rekomendasi bisnis.',
    h1: 'Fasilitas di Sekitar',
    lead: 'Panduan ini menyebut jenis fasilitas yang biasanya tersedia di sekitar objek wisata kota, tanpa merekomendasikan usaha tertentu.',
    updated: '19 Oktober 2026',
    image: PHOTOS.acara,
    sections: [
      {
        heading: 'Di dalam kompleks',
        paragraphs: [
          'Benteng umumnya menyediakan area istirahat dan ruang pamer; fasilitas dasar seperti toilet dapat tersedia.',
        ],
        callout: 'Ketersediaan bervariasi; tanyakan pengelola saat kedatangan.',
      },
      {
        heading: 'Di sekitar',
        bullets: [
          'Warung atau tempat minuman.',
          'Minimarket.',
          'Fasilitas perbankan / ATM.',
          'Area parkir.',
        ],
      },
      {
        heading: 'Air & istirahat',
        paragraphs: [
          'Bawa air sendiri sebagai cadangan dan manfaatkan naungan yang ada.',
        ],
      },
      {
        heading: 'Netralitas',
        callout: 'Kami tidak mempromosikan usaha mana pun; cari fasilitas sesuai kebutuhan Anda.',
      },
    ],
    faqs: [
      {
        q: 'Apakah ada toilet?',
        a: 'Biasanya tersedia di dalam kompleks; tanyakan pengelola.',
      },
      {
        q: 'Ada tempat beli minum?',
        a: 'Jenis warung atau minimarket di sekitar kota; tanpa rekomendasi tertentu.',
      },
      {
        q: 'Ada ATM?',
        a: 'Fasilitas perbankan tersebar di sekitar kota; cek pada peta.',
      },
      {
        q: 'Apakah ada musala?',
        a: 'Tergantung kompleks; tanyakan pengelola untuk kepastian.',
      },
    ],
    related: ['aksesibilitas-benteng-rotterdam', 'parkir-benteng-rotterdam', 'tips-berkunjung-benteng-rotterdam', 'panduan-keluarga-benteng-rotterdam'],
  },

  'tips-berkunjung-benteng-rotterdam': {
    slug: 'tips-berkunjung-benteng-rotterdam',
    group: 'visit',
    ready: true,
    title: 'Tips Berkunjung Benteng Rotterdam: Etika Cagar Budaya',
    description: 'Enam prinsip etika cagar budaya saat berkunjung.',
    h1: 'Tips & Etika Berkunjung',
    lead: 'Benteng adalah cagar budaya hidup. Enam prinsip berikut menjaga nilai sejarahnya bagi pengunjung berikutnya.',
    updated: '19 Oktober 2026',
    image: PHOTOS.koridor,
    sections: [
      {
        heading: 'Jangan sentuh atau naik struktur rapuh',
        paragraphs: [
          'Dinding dan bastion tua rentan; nikmati dari jarak aman.',
        ],
      },
      {
        heading: 'Jaga kebersihan & suara',
        paragraphs: [
          'Buang sampah pada tempatnya dan jaga volume suara di ruang pamer.',
        ],
      },
      {
        heading: 'Patuhi rambu & area tertutup',
        paragraphs: [
          'Area dibatasi demi pelestarian; hormati setiap penutupan.',
        ],
      },
      {
        heading: 'Foto dengan sopan',
        paragraphs: [
          'Di ruang pamer ikuti aturan; jangan mengganggu pengunjung lain.',
        ],
      },
      {
        heading: 'Hormati upacara atau kegiatan',
        paragraphs: [
          'Bila ada acara, ikuti alur yang diizinkan pengelola.',
        ],
      },
      {
        heading: 'Laporkan kerusakan',
        callout: 'Bila melihat kerusakan, beri tahu pengelola daripada membiarkannya.',
      },
    ],
    faqs: [
      {
        q: 'Boleh naik ke dinding?',
        a: 'Tidak; jaga struktur cagar budaya agar awet.',
      },
      {
        q: 'Boleh bawa makan di halaman?',
        a: 'Boleh di area ditentukan; pastikan sampah dibuang.',
      },
      {
        q: 'Boleh selfie di bastion?',
        a: 'Di area terbuka boleh; jangan di area yang ditutup.',
      },
      {
        q: 'Apa dilakukan bila lihat kerusakan?',
        a: 'Laporkan ke pengelola kompleks.',
      },
    ],
    related: ['aturan-drone-benteng-rotterdam', 'foto-benteng-rotterdam', 'aksesibilitas-benteng-rotterdam', 'fasilitas-benteng-rotterdam'],
  },

  'aturan-drone-benteng-rotterdam': {
    slug: 'aturan-drone-benteng-rotterdam',
    group: 'visit',
    ready: true,
    title: 'Aturan Drone & Foto Komersial di Benteng Rotterdam',
    description: 'Batasan foto pribadi, tripod, dan izin drone komersial.',
    h1: 'Aturan Drone & Foto',
    lead: 'Foto pribadi umumnya longgar di area terbuka, tetapi drone dan foto komersial butuh koordinasi. Ketahui batasnya.',
    updated: '19 Oktober 2026',
    image: PHOTOS.fasad,
    sections: [
      {
        heading: 'Foto pribadi',
        paragraphs: [
          'Di halaman terbuka umumnya diperbolehkan; di ruang pamer ikuti rambu atau larangan yang dipasang.',
        ],
      },
      {
        heading: 'Tripod & alat',
        paragraphs: [
          'Tripod di area terbuka biasanya boleh; di ruang pamer mungkin dibatasi agar tak mengganggu pengunjung.',
        ],
      },
      {
        heading: 'Drone',
        callout: 'Terbang tanpa koordinasi umumnya dilarang; butuh izin dan perhatikan aturan ruang udara serta keselamatan.',
      },
      {
        heading: 'Foto komersial',
        paragraphs: [
          'Pengambilan gambar komersial atau syuting perlu izin pengelola; ajukan sebelum datang.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Boleh terbang drone?',
        a: 'Umumnya tidak tanpa izin; koordinasikan dengan pengelola dan perhatikan aturan ruang udara.',
      },
      {
        q: 'Boleh foto pribadi?',
        a: 'Ya di area terbuka; ruang pamer ikuti rambu yang dipasang.',
      },
      {
        q: 'Apakah tripod boleh?',
        a: 'Area terbuka umumnya boleh; ruang pamer tanyakan pamong.',
      },
      {
        q: 'Foto komersial butuh izin?',
        a: 'Ya, ajukan izin ke pengelola sebelum melakukan pengambilan gambar.',
      },
    ],
    related: ['foto-benteng-rotterdam', 'tips-berkunjung-benteng-rotterdam', 'jam-buka-benteng-rotterdam', 'harga-tiket-benteng-rotterdam'],
  },
  // ─────────────────────────────────────────────────────────────
  // Silo C — sekitar Makassar (wisata pendukung)
  // ─────────────────────────────────────────────────────────────
  'kuliner-dekat-benteng-rotterdam': {
    slug: 'kuliner-dekat-benteng-rotterdam',
    group: 'around',
    ready: true,
    title: 'Kuliner Dekat Benteng Rotterdam: Coto, Konro & Pisang Epe',
    description: 'Jenis hidangan khas Makassar dekat benteng, jarak jalan kaki, dan cara menyambungkan ke rute makan malam.',
    h1: 'Kuliner Dekat Benteng Rotterdam',
    lead: 'Setelah menjelajah benteng, Makassar menawarkan masakan khas Sulawesi Selatan. Halaman ini merangkum jenis hidangan dan area umum — tanpa menyebut warung tertentu.',
    updated: '19 Oktober 2026',
    image: PHOTOS.tengah,
    sections: [
      {
        heading: 'Hidangan khas yang biasa dicari',
        bullets: [
          'Coto Makassar (sop jeroan berbumbu rempah).',
          'Konro (iga sapi berkuah atau saus hitam kelapa).',
          'Pisang Epe (pisang bakar saus gula merah).',
          'Sop Saudara dan Pallubasa.',
        ],
        callout: 'Nama hidangan umum di Makassar, bukan rekomendasi satu tempat tertentu.',
      },
      {
        heading: 'Area makan dekat benteng',
        paragraphs: [
          'Di sekitar benteng dan Losari banyak warung serta kedai; jarak bervariasi (beberapa menit jalan kaki ke arah pantai).',
        ],
        bullets: [
          'Losari dan sekitar pantai.',
          'Koridor kota tua.',
          'Area pecinan.',
        ],
        callout: 'Jarak bersifat umum; cek peta saat kedatangan.',
      },
      {
        heading: 'Menyambungkan ke rute makan',
        paragraphs: [
          'Susun makan malam setelah kunjungan sore; Losari dekat untuk menikmati sunset lalu makan.',
        ],
      },
      {
        heading: 'Tips memilih',
        bullets: [
          'Cari tempat bersih dan ramai pengunjung lokal.',
          'Tanya harga sebelum memesan.',
          'Perhatikan kebersihan penyajian.',
        ],
        callout: 'Kami netral dan tidak mempromosikan usaha tertentu.',
      },
    ],
    faqs: [
      {
        q: 'Hidangan wajib coba apa?',
        a: 'Coto, Konro, dan Pisang Epe sering disebut sebagai identitas kuliner Makassar.',
      },
      {
        q: 'Di mana area kuliner dekat benteng?',
        a: 'Sekitar Losari dan kota tua; jarak bervariasi, cek peta.',
      },
      {
        q: 'Apakah ada pisang epe di dekat benteng?',
        a: 'Ini jenis hidangan umum di area Losari; cari kedai setempat.',
      },
      {
        q: 'Berapa kisaran harga?',
        a: 'Bervariasi; tanyakan harga sebelum memesan.',
      },
    ],
    related: ['pantai-losari', 'kota-lama-makassar', 'tips-berkunjung-benteng-rotterdam', 'waktu-terbaik-ke-benteng-rotterdam'],
  },

  'kafe-dekat-benteng-rotterdam': {
    slug: 'kafe-dekat-benteng-rotterdam',
    group: 'around',
    ready: true,
    title: 'Kafe Dekat Benteng Rotterdam untuk Istirahat Siang',
    description: 'Kultur kopi Makassar dan tempat istirahat setelah menjelajah benteng.',
    h1: 'Kafe Dekat Benteng Rotterdam',
    lead: 'Makassar punya kultur kopi yang hidup. Halaman ini membahas jenis tempat istirahat umum — tanpa menyebut kedai tertentu.',
    updated: '19 Oktober 2026',
    image: PHOTOS.tengah,
    sections: [
      {
        heading: 'Kultur kopi Makassar',
        paragraphs: [
          'Kopi lokal (misal kopi Sulawesi/Toraja) umum ditemui; warung kopi tradisional dan kedai modern berdampingan.',
        ],
      },
      {
        heading: 'Jenis tempat istirahat',
        bullets: [
          'Warung kopi tradisional.',
          'Kedai kopi kekinian.',
          'Kafe dengan makanan ringan.',
          'Tempat duduk teduh untuk istirahat.',
        ],
      },
      {
        heading: 'Menyambungkan ke rute',
        paragraphs: [
          'Setelah keliling benteng, kafe di sekitar jalan kota atau Losari cocok untuk istirahat siang.',
        ],
      },
      {
        heading: 'Tips',
        bullets: [
          'Pilih tempat ber-AC jika siang panas.',
          'Sediakan waktu istirahat 30–45 menit.',
        ],
        callout: 'Kami netral, tidak mempromosikan usaha tertentu.',
      },
    ],
    faqs: [
      {
        q: 'Apakah ada kafe dekat benteng?',
        a: 'Ya, jenis warung kopi dan kedai di sekitar jalan kota serta Losari.',
      },
      {
        q: 'Cocok untuk istirahat siang?',
        a: 'Pilih tempat teduh atau ber-AC agar nyaman.',
      },
      {
        q: 'Apakah ada wifi?',
        a: 'Bervariasi; tanyakan kepada kedai.',
      },
      {
        q: 'Kopi khas Makassar apa?',
        a: 'Kopi Sulawesi/Toraja umum ditemui di kota ini.',
      },
    ],
    related: ['kuliner-dekat-benteng-rotterdam', 'pantai-losari', 'waktu-terbaik-ke-benteng-rotterdam', 'fasilitas-benteng-rotterdam'],
  },

  'pantai-losari': {
    slug: 'pantai-losari',
    group: 'around',
    ready: true,
    title: 'Pantai Losari Makassar: Sunset & Wisata Tepi Laut',
    description: 'Hubungan Losari dengan benteng, waktu sunset, dan urutan kunjungan.',
    h1: 'Pantai Losari Makassar',
    lead: 'Losari adalah tepi laut ikonik Makassar, dekat dengan benteng. Cocok sebagai lanjutan kunjungan sore.',
    updated: '19 Oktober 2026',
    image: PHOTOS.acara,
    sections: [
      {
        heading: 'Losari & benteng',
        paragraphs: [
          'Losari berjarak dekat dari benteng (jalan kaki singkat atau berkendara sebentar); keduanya sering dikunjungi bersama.',
        ],
      },
      {
        heading: 'Waktu sunset',
        paragraphs: [
          'Waktu matahari terbenam Makassar bervariasi per musim; pantau prakiraan hari perjalanan.',
        ],
        callout: 'Waktu terbenam bervariasi, bukan jadwal tetap.',
      },
      {
        heading: 'Urutan kunjungan',
        bullets: [
          'Kunjungi benteng di siang atau sore.',
          'Lanjut ke Losari untuk sunset.',
          'Makan malam di sekitar pantai.',
        ],
      },
      {
        heading: 'Apa yang ada di Losari',
        paragraphs: [
          'Area promenade, jajanan pantai, dan pemandangan laut; ramai saat senja.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Berapa jauh Losari dari benteng?',
        a: 'Dekat; jalan kaki singkat atau berkendara sebentar.',
      },
      {
        q: 'Kapan waktu sunset terbaik?',
        a: 'Bervariasi per musim; cek prakiraan cuaca.',
      },
      {
        q: 'Apakah gratis?',
        a: 'Area pantai umumnya terbuka; cek ketentuan setempat.',
      },
      {
        q: 'Boleh berenang?',
        a: 'Losari lebih untuk promenade dan kuliner; tanya keselamatan setempat.',
      },
    ],
    related: ['kuliner-dekat-benteng-rotterdam', 'kota-lama-makassar', 'waktu-terbaik-ke-benteng-rotterdam', 'itinera-setengah-hari-makassar'],
  },

  'museum-kota-makassar': {
    slug: 'museum-kota-makassar',
    group: 'around',
    ready: true,
    title: 'Museum Kota Makassar: Melanjutkan Cerita Kota',
    description: 'Koleksi yang melengkapi narasi sejarah benteng.',
    h1: 'Museum Kota Makassar',
    lead: 'Museum ini melengkapi cerita tentang sejarah dan budaya kota, sebagai pelengkap kunjungan benteng.',
    updated: '19 Oktober 2026',
    image: PHOTOS.koridor,
    sections: [
      {
        heading: 'Mengapa melengkapi benteng',
        paragraphs: [
          'Setelah benteng, museum kota memberi konteks budaya dan sejarah perkotaan Makassar.',
        ],
      },
      {
        heading: 'Jenis koleksi (umum)',
        bullets: [
          'Artefak sejarah kota.',
          'Etnografi Bugis–Makassar.',
          'Foto dan dokumen masa kolonial.',
          'Benda budaya maritim.',
        ],
      },
      {
        heading: 'Tips kunjungan',
        paragraphs: [
          'Alokasikan 45–90 menit; cek jam buka terpisah dari benteng karena biasanya lebih awal tutup.',
        ],
      },
      {
        heading: 'Netralitas',
        callout: 'Kami tidak menyebut koleksi spesifik sebagai "asli" tanpa rujukan; penataan dapat berubah.',
      },
    ],
    faqs: [
      {
        q: 'Berapa lama di museum kota?',
        a: 'Sekitar 45–90 menit sebagai saran.',
      },
      {
        q: 'Apakah dekat benteng?',
        a: 'Di dalam kota Makassar; jarak bervariasi, cek peta.',
      },
      {
        q: 'Apakah gratis?',
        a: 'Tergantung pengelola; tanyakan di lokasi.',
      },
      {
        q: 'Boleh memotret?',
        a: 'Ikuti rambu ruang pamer.',
      },
    ],
    related: ['museum-la-galigo', 'sejarah-benteng-rotterdam', 'kota-lama-makassar', 'wisata-sejarah-makassar'],
  },

  'kota-lama-makassar': {
    slug: 'kota-lama-makassar',
    group: 'around',
    ready: true,
    title: 'Kota Lama & Pecinan Makassar: Koridor Bersejarah',
    description: 'Koridor kolonial dan cara menyambungkannya dengan benteng.',
    h1: 'Kota Lama & Pecinan Makassar',
    lead: 'Koridor kolonial dan pecinan menyimpan jejak arsitektur masa lalu, dekat dengan benteng.',
    updated: '19 Oktober 2026',
    image: PHOTOS.fasad,
    sections: [
      {
        heading: 'Koridor kolonial',
        paragraphs: [
          'Bangunan tua bergaya kolonial tersebar di pusat kota; beberapa dekat jalan menuju benteng.',
        ],
      },
      {
        heading: 'Pecinan',
        paragraphs: [
          'Area pecinan punya warna tersendiri; toko, kelenteng, dan kuliner berdampingan.',
        ],
      },
      {
        heading: 'Menyambungkan ke benteng',
        bullets: [
          'Jalan kaki dari benteng ke koridor kota tua (jarak bervariasi).',
          'Sewa kendaraan untuk menjangkau area lebih luas.',
        ],
        callout: 'Jarak umum, bukan pengukuran pasti.',
      },
      {
        heading: 'Tips jalan kaki',
        bullets: [
          'Siang hari panas; bawa air.',
          'Nikmati arsitektur tanpa masuk properti privat.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Apakah dekat benteng?',
        a: 'Koridor kota tua dan pecinan ada di pusat kota; jarak bervariasi.',
      },
      {
        q: 'Boleh jalan kaki?',
        a: 'Ya untuk koridor dekat; cek peta.',
      },
      {
        q: 'Ada kelenteng?',
        a: 'Area pecinan umumnya punya kelenteng; tanya warga setempat.',
      },
      {
        q: 'Kapan terbaik?',
        a: 'Pagi atau sore menghindari panas.',
      },
    ],
    related: ['benteng-rotterdam-vs-lainnya', 'museum-kota-makassar', 'pantai-losari', 'wisata-sejarah-makassar'],
  },

  'pelabuhan-paotere': {
    slug: 'pelabuhan-paotere',
    group: 'around',
    ready: true,
    title: 'Pelabuhan Paotere: Identitas Maritim Makassar',
    description: 'Pelabuhan tradisional dan konteks maritim Sulawesi Selatan.',
    h1: 'Pelabuhan Paotere',
    lead: 'Paotere adalah pelabuhan tradisional yang menjaga identitas maritim Makassar dan Sulawesi Selatan.',
    updated: '19 Oktober 2026',
    image: PHOTOS.fasad,
    sections: [
      {
        heading: 'Identitas maritim',
        paragraphs: [
          'Makassar sejak lama adalah bandar perdagangan dan pelayaran; Paotere mencerminkan kehidupan pelabuhan tradisional.',
        ],
      },
      {
        heading: 'Apa yang terlihat',
        bullets: [
          'Kapal layar tradisional (phinisi).',
          'Aktivitas bongkar muat.',
          'Kehidupan nelayan dan pedagang.',
        ],
      },
      {
        heading: 'Hubungan dengan sejarah',
        paragraphs: [
          'Tradisi maritim ini sejalan dengan masa pelayaran Gowa–Makassar pra kolonial.',
        ],
      },
      {
        heading: 'Tips kunjungan',
        paragraphs: [
          'Datang pagi untuk aktivitas paling hidup; hormati area operasional pelabuhan.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Apakah dekat benteng?',
        a: 'Berjarak dari pusat; gunakan kendaraan, cek rute.',
      },
      {
        q: 'Kapan terbaik?',
        a: 'Pagi hari saat aktivitas pelabuhan hidup.',
      },
      {
        q: 'Boleh memotret?',
        a: 'Ya di area umum; hormati privasi pekerja.',
      },
      {
        q: 'Apa itu phinisi?',
        a: 'Kapal layar tradisional Sulawesi Selatan.',
      },
    ],
    related: ['sejarah-benteng-rotterdam', 'kota-lama-makassar', 'masjid-raya-makassar', 'pantai-losari'],
  },

  'oleh-oleh-makassar': {
    slug: 'oleh-oleh-makassar',
    group: 'around',
    ready: true,
    title: 'Oleh-oleh Khas Makassar Dekat Benteng',
    description: 'Jenis oleh-oleh, tidak menyebut nama toko tertentu.',
    h1: 'Oleh-oleh Khas Makassar',
    lead: 'Makassar punya beragam oleh-oleh khas. Halaman ini merangkum jenis umum — tanpa menyebut toko tertentu.',
    updated: '19 Oktober 2026',
    image: PHOTOS.tengah,
    sections: [
      {
        heading: 'Jenis oleh-oleh',
        bullets: [
          'Kue kering khas.',
          'Kerajinan tangan Sulawesi Selatan.',
          'Produk kelapa dan sagu.',
          'Bumbu serta makanan kering.',
        ],
        callout: 'Kami sebut jenis, bukan toko tertentu.',
      },
      {
        heading: 'Di mana mencari',
        paragraphs: [
          'Pusat oleh-oleh umumnya di sekitar jalan utama kota dan dekat area wisata; cek peta setempat.',
        ],
      },
      {
        heading: 'Tips membeli',
        bullets: [
          'Bandingkan harga.',
          'Cek tanggal kedaluwarsa.',
          'Minta kemasan tertutup untuk dibawa jauh.',
        ],
      },
      {
        heading: 'Netralitas',
        callout: 'Panduan netral; pilih sesuai kebutuhan Anda.',
      },
    ],
    faqs: [
      {
        q: 'Oleh-oleh khas apa?',
        a: 'Kue khas, kerajinan, produk kelapa/sagu, dan bumbu.',
      },
      {
        q: 'Di mana area oleh-oleh?',
        a: 'Sekitar jalan utama dan area wisata; tanpa toko tertentu.',
      },
      {
        q: 'Boleh dibawa pesawat?',
        a: 'Ikuti aturan maskapai dan kemasan.',
      },
      {
        q: 'Apakah dekat benteng?',
        a: 'Area pusat kota; jarak bervariasi.',
      },
    ],
    related: ['kuliner-dekat-benteng-rotterdam', 'kota-lama-makassar', 'taman-benteng-rotterdam', 'tips-berkunjung-benteng-rotterdam'],
  },

  'masjid-raya-makassar': {
    slug: 'masjid-raya-makassar',
    group: 'around',
    ready: true,
    title: 'Masjid Raya Makassar: Marka Kota & Arsitektur',
    description: 'Bangunan ikonik dan hubungannya dengan warisan kota.',
    h1: 'Masjid Raya Makassar',
    lead: 'Masjid Raya adalah marka kota dengan arsitektur menonjol, bagian dari warisan urban Makassar.',
    updated: '19 Oktober 2026',
    image: PHOTOS.fasad,
    sections: [
      {
        heading: 'Marka kota',
        paragraphs: [
          'Masjid ini menjadi salah satu bangunan keagamaan ikonik di pusat Makassar.',
        ],
      },
      {
        heading: 'Arsitektur',
        paragraphs: [
          'Gaya yang memadukan unsur lokal dan Islam; kubah serta menara sebagai titik orientasi kota.',
        ],
      },
      {
        heading: 'Hubungan dengan sejarah kota',
        paragraphs: [
          'Sejalan dengan perkembangan pusat kota pasca masa kolonial.',
        ],
      },
      {
        heading: 'Tips kunjungan',
        bullets: [
          'Hormati aturan berpakaian dan waktu ibadah.',
          'Kunjungi di luar waktu shalat untuk melihat arsitektur.',
        ],
        callout: 'Bukan objek wisata komersial; jaga etika.',
      },
    ],
    faqs: [
      {
        q: 'Apakah boleh dikunjungi wisatawan?',
        a: 'Ya, dengan menghormati aturan dan waktu ibadah.',
      },
      {
        q: 'Dekat benteng?',
        a: 'Di pusat kota; jarak bervariasi, cek peta.',
      },
      {
        q: 'Apakah gratis?',
        a: 'Area masjid umumnya terbuka; tanyakan pengelola.',
      },
      {
        q: 'Kapan terbaik?',
        a: 'Di luar waktu shalat berjamaah.',
      },
    ],
    related: ['kota-lama-makassar', 'museum-kota-makassar', 'pelabuhan-paotere', 'wisata-sejarah-makassar'],
  },

  'taman-benteng-rotterdam': {
    slug: 'taman-benteng-rotterdam',
    group: 'around',
    ready: true,
    title: 'Taman & Halaman Benteng Rotterdam: Ruang Terbuka',
    description: 'Fungsi halaman dalam untuk orientasi dan istirahat.',
    h1: 'Taman & Halaman Benteng',
    lead: 'Halaman dalam benteng adalah ruang terbuka yang membantu orientasi dan istirahat selama kunjungan.',
    updated: '19 Oktober 2026',
    image: PHOTOS.tengah,
    sections: [
      {
        heading: 'Fungsi halaman',
        paragraphs: [
          'Sebagai titik orientasi sebelum masuk ruang pamer; tempat istirahat sejuk.',
        ],
      },
      {
        heading: 'Ruang terbuka',
        bullets: [
          'Taman atau halaman tengah.',
          'Koridor teduh.',
          'Area berkumpul saat acara.',
        ],
      },
      {
        heading: 'Tips',
        paragraphs: [
          'Gunakan sebagai titik temu; bawa air dan topi saat siang.',
        ],
      },
      {
        heading: 'Etika',
        callout: 'Jaga kebersihan halaman cagar budaya.',
      },
    ],
    faqs: [
      {
        q: 'Apakah halaman terbuka untuk umum?',
        a: 'Ya, bagian dari kunjungan benteng.',
      },
      {
        q: 'Untuk istirahat?',
        a: 'Cocok sebagai titik istirahat sejuk.',
      },
      {
        q: 'Boleh duduk di taman?',
        a: 'Ya di area yang ditentukan; jaga kebersihan.',
      },
      {
        q: 'Bagaimana orientasinya?',
        a: 'Mulai dari halaman tengah lalu ke ruang pamer.',
      },
    ],
    related: ['tips-berkunjung-benteng-rotterdam', 'arsitektur-benteng-rotterdam', 'fasilitas-benteng-rotterdam', 'jalur-wisata-budaya-benteng'],
  },

  // ─────────────────────────────────────────────────────────────
  // Silo D — rute & itinerari
  // ─────────────────────────────────────────────────────────────
  'itinera-setengah-hari-makassar': {
    slug: 'itinera-setengah-hari-makassar',
    group: 'itinerary',
    ready: true,
    title: 'Itinerary Setengah Hari Makassar: Benteng + Losari',
    description: 'Rencana 4–5 jam: benteng, kota lama, dan sunset di Losari.',
    h1: 'Itinerary Setengah Hari',
    lead: 'Punya 4–5 jam? Susun rute singkat: benteng di sore hari, lalu sunset di Losari.',
    updated: '19 Oktober 2026',
    image: PHOTOS.fasad,
    sections: [
      {
        heading: 'Alur 4–5 jam',
        bullets: [
          '15.30–17.30 keliling Benteng Rotterdam.',
          '17.30–18.00 jalan ke Losari.',
          '18.00–18.45 nikmati sunset.',
          '18.45 makan malam dekat pantai.',
        ],
        callout: 'Waktu perkiraan; sesuaikan dengan cuaca.',
      },
      {
        heading: 'Mengapa sore',
        paragraphs: [
          'Menghindari panas siang; cahaya sore baik untuk foto benteng.',
        ],
      },
      {
        heading: 'Menyambungkan',
        paragraphs: [
          'Losari dekat benteng; pilih transportasi singkat atau jalan kaki.',
        ],
      },
      {
        heading: 'Tips',
        bullets: [
          'Bawa air dan topi.',
          'Cek prakiraan waktu sunset.',
          'Pesan makan lebih awal.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Berapa lama setengah hari?',
        a: 'Sekitar 4–5 jam perkiraan.',
      },
      {
        q: 'Mulai dari mana?',
        a: 'Benteng lalu lanjut ke Losari.',
      },
      {
        q: 'Kapan waktu terbaik?',
        a: 'Sore menghindari panas.',
      },
      {
        q: 'Apakah cukup untuk benteng?',
        a: '90–120 menit cukup untuk benteng dan museum.',
      },
    ],
    related: ['waktu-terbaik-ke-benteng-rotterdam', 'pantai-losari', 'jalur-wisata-budaya-benteng', 'kuliner-dekat-benteng-rotterdam'],
  },

  'itinera-satu-hari-makassar': {
    slug: 'itinera-satu-hari-makassar',
    group: 'itinerary',
    ready: true,
    title: 'Itinerary 1 Hari Makassar: Sejarah & Kuliner',
    description: 'Rencana sehari penuh: benteng, museum kota, kuliner, dan Losari.',
    h1: 'Itinerary 1 Hari',
    lead: 'Hari penuh di Makassar: sejarah benteng, museum kota, kuliner siang, dan sunset Losari.',
    updated: '19 Oktober 2026',
    image: PHOTOS.koridor,
    sections: [
      {
        heading: 'Alur sehari',
        bullets: [
          'Pagi: Benteng Rotterdam + Museum La Galigo.',
          'Siang: kuliner khas dan istirahat.',
          'Sore: kota lama atau pecinan.',
          'Senja: Losari dan makan malam.',
        ],
        callout: 'Urutan perkiraan; sesuaikan jam buka museum.',
      },
      {
        heading: 'Prioritas',
        paragraphs: [
          'Dahulukan museum karena tutup lebih awal; benteng lebih fleksibel.',
        ],
      },
      {
        heading: 'Kuliner',
        paragraphs: [
          'Sisipkan makan siang khas Makassar di antara objek wisata.',
        ],
      },
      {
        heading: 'Tips',
        bullets: [
          'Cek jam buka masing-masing.',
          'Bawa air.',
          'Gunakan transportasi untuk jarak jauh.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Apakah cukup 1 hari?',
        a: 'Ya untuk objek utama kota.',
      },
      {
        q: 'Mulai dari mana?',
        a: 'Benteng dan museum di pagi atau siang.',
      },
      {
        q: 'Bagaimana dengan makan?',
        a: 'Sisipkan kuliner siang di antara objek.',
      },
      {
        q: 'Perlu transportasi?',
        a: 'Ya untuk jarak antarobjek; jalan kaki untuk area dekat.',
      },
    ],
    related: ['museum-la-galigo', 'museum-kota-makassar', 'kuliner-dekat-benteng-rotterdam', 'pantai-losari'],
  },

  'rencana-hujan-makassar': {
    slug: 'rencana-hujan-makassar',
    group: 'itinerary',
    ready: true,
    title: 'Rencana Saat Hujan di Makassar: Museum & Indoor',
    description: 'Rute dalam ruangan saat hujan: benteng, museum, dan kafe.',
    h1: 'Rencana Saat Hujan',
    lead: 'Hujan tiba-tiba? Pilih rute dalam ruangan: ruang pamer benteng, museum, dan kafe.',
    updated: '19 Oktober 2026',
    image: PHOTOS.koridor,
    sections: [
      {
        heading: 'Rute indoor',
        bullets: [
          'Ruang pamer Benteng Rotterdam (museum dalam).',
          'Museum Kota Makassar.',
          'Kafe atau warung untuk istirahat.',
          'Galeri atau ruang budaya setempat.',
        ],
        callout: 'Sebagian halaman benteng terbuka; hujan bisa membatasi jalan kaki.',
      },
      {
        heading: 'Mengapa dalam ruangan',
        paragraphs: [
          'Hujan tropis Makassar sering singkat tapi deras; rencana indoor menjaga kenyamanan.',
        ],
      },
      {
        heading: 'Menyambungkan',
        paragraphs: [
          'Benteng dan museum kota bisa dikombinasikan dalam setengah hari.',
        ],
      },
      {
        heading: 'Tips',
        bullets: [
          'Bawa payung atau jas hujan.',
          'Cek prakiraan cuaca.',
          'Jangan paksa jalan kaki saat hujan lebat.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Apakah benteng nyaman saat hujan?',
        a: 'Ruang pamer indoor tersedia; halaman terbuka terbatas.',
      },
      {
        q: 'Museum kota buka saat hujan?',
        a: 'Ya; cek jam buka.',
      },
      {
        q: 'Perlu payung?',
        a: 'Bawa sebagai antisipasi hujan tropis.',
      },
      {
        q: 'Bagaimana jika hujan lebat?',
        a: 'Utamakan indoor dan tunda jalan kaki.',
      },
    ],
    related: ['museum-la-galigo', 'museum-kota-makassar', 'kafe-dekat-benteng-rotterdam', 'waktu-terbaik-ke-benteng-rotterdam'],
  },

  'akomodasi-dekat-benteng-rotterdam': {
    slug: 'akomodasi-dekat-benteng-rotterdam',
    group: 'itinerary',
    ready: true,
    title: 'Akomodasi Dekat Benteng Rotterdam: Area Menginap',
    description: 'Rekomendasi area menginap secara umum, tidak menyebut hotel tertentu.',
    h1: 'Akomodasi Dekat Benteng',
    lead: 'Menginap di area mana agar dekat benteng? Halaman ini merangkum area umum — tanpa menyebut hotel tertentu.',
    updated: '19 Oktober 2026',
    image: PHOTOS.fasad,
    sections: [
      {
        heading: 'Area menginap umum',
        bullets: [
          'Sekitar pusat kota atau jalan utama.',
          'Area dekat Losari dan pesisir.',
          'Koridor kota tua.',
        ],
        callout: 'Kami sebut area, bukan hotel tertentu.',
      },
      {
        heading: 'Memilih lokasi',
        paragraphs: [
          'Dekat pusat memudahkan ke benteng dan kuliner; dekat Losari untuk akses pantai.',
        ],
      },
      {
        heading: 'Tips',
        bullets: [
          'Cek ulasan mandiri.',
          'Bandingkan harga.',
          'Pastikan akses ke transportasi.',
        ],
      },
      {
        heading: 'Netralitas',
        callout: 'Panduan netral; pilih akomodasi sesuai kebutuhan dan anggaran.',
      },
    ],
    faqs: [
      {
        q: 'Di mana area menginap dekat benteng?',
        a: 'Pusat kota, sekitar Losari, dan koridor kota tua.',
      },
      {
        q: 'Dekat Losari?',
        a: 'Ya, area pesisir dekat pantai.',
      },
      {
        q: 'Apakah mahal?',
        a: 'Bervariasi per tipe; bandingkan.',
      },
      {
        q: 'Perlu booking dulu?',
        a: 'Disarankan, terutama saat akhir pekan.',
      },
    ],
    related: ['cara-ke-benteng-rotterdam', 'pantai-losari', 'kota-lama-makassar', 'itinera-satu-hari-makassar'],
  },

  'wisata-sejarah-makassar': {
    slug: 'wisata-sejarah-makassar',
    group: 'itinerary',
    ready: true,
    title: 'Wisata Sejarah Makassar: Rute Cagar Budaya',
    description: 'Rangkaian cagar budaya: benteng, kota lama, museum, dan masjid.',
    h1: 'Wisata Sejarah Makassar',
    lead: 'Rute tematik yang merangkai warisan cagar budaya: benteng, kota lama, museum, dan masjid raya.',
    updated: '19 Oktober 2026',
    image: PHOTOS.fasad,
    sections: [
      {
        heading: 'Rute cagar budaya',
        bullets: [
          'Benteng Rotterdam (cagar kolonial).',
          'Koridor kota lama dan pecinan.',
          'Museum Kota Makassar.',
          'Masjid Raya Makassar.',
        ],
        callout: 'Urutan bisa disesuaikan.',
      },
      {
        heading: 'Mengapa tema sejarah',
        paragraphs: [
          'Objek-objek ini menceritakan lapisan Gowa, VOC, dan kota modern.',
        ],
      },
      {
        heading: 'Menyambungkan',
        paragraphs: [
          'Gunakan kendaraan antarobjek; jalan kaki untuk koridor dekat benteng.',
        ],
      },
      {
        heading: 'Tips',
        bullets: [
          'Cek jam buka museum.',
          'Hormati cagar budaya.',
          'Bawa air.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Objek apa saja?',
        a: 'Benteng, kota lama, museum kota, dan masjid raya.',
      },
      {
        q: 'Berapa lama rute?',
        a: 'Setengah hingga satu hari.',
      },
      {
        q: 'Perlu pemandu?',
        a: 'Opsional; panduan mandiri cukup untuk ringkasan.',
      },
      {
        q: 'Boleh memotret?',
        a: 'Ya di area umum; ikuti rambu.',
      },
    ],
    related: ['sejarah-benteng-rotterdam', 'kota-lama-makassar', 'museum-kota-makassar', 'masjid-raya-makassar'],
  },

  'itinera-3-hari-makassar': {
    slug: 'itinera-3-hari-makassar',
    group: 'itinerary',
    ready: true,
    title: 'Itinerary 3 Hari Makassar & Sekitar',
    description: 'Tiga hari: kota, pantai, dan wisata sekitar Makassar.',
    h1: 'Itinerary 3 Hari',
    lead: 'Tiga hari di Makassar: sejarah kota, pantai Losari, dan wisata sekitar.',
    updated: '19 Oktober 2026',
    image: PHOTOS.koridor,
    sections: [
      {
        heading: 'Hari 1 — Kota & sejarah',
        bullets: [
          'Benteng Rotterdam + Museum La Galigo.',
          'Kota lama dan pecinan.',
          'Makan malam di Losari.',
        ],
      },
      {
        heading: 'Hari 2 — Pesisir & maritim',
        bullets: [
          'Pantai Losari pagi atau senja.',
          'Pelabuhan Paotere.',
          'Kuliner dan oleh-oleh.',
        ],
      },
      {
        heading: 'Hari 3 — Sekitar Makassar',
        bullets: [
          'Objek sekitar kota (pilih sesuai minat).',
          'Museum kota jika belum.',
          'Belanja oleh-oleh.',
        ],
        callout: 'Hari 3 fleksibel; sesuaikan minat.',
      },
      {
        heading: 'Tips',
        bullets: [
          'Sewa transportasi untuk jarak jauh.',
          'Cek jam buka.',
          'Bawa air.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Cukup 3 hari?',
        a: 'Ya untuk gambaran kota dan sekitarnya.',
      },
      {
        q: 'Hari apa dulu?',
        a: 'Sejarah di hari pertama.',
      },
      {
        q: 'Perlu transportasi?',
        a: 'Ya untuk sekitar kota.',
      },
      {
        q: 'Bagaimana cuaca?',
        a: 'Cek prakiraan; siapkan rencana indoor.',
      },
    ],
    related: ['itinera-satu-hari-makassar', 'pantai-losari', 'pelabuhan-paotere', 'wisata-sejarah-makassar'],
  },

  'peta-wisata-makassar': {
    slug: 'peta-wisata-makassar',
    group: 'itinerary',
    ready: true,
    title: 'Peta Wisata Makassar: Titik Utama & Jarak',
    description: 'Peta titik wisata utama dan jarak antarobjek.',
    h1: 'Peta Wisata Makassar',
    lead: 'Ringkasan titik wisata utama dan hubungan jarak umum antarobjek di Makassar.',
    updated: '19 Oktober 2026',
    image: PHOTOS.fasad,
    sections: [
      {
        heading: 'Titik utama',
        bullets: [
          'Benteng Rotterdam (Jl. Ujung Pandang).',
          'Pantai Losari.',
          'Kota lama dan pecinan.',
          'Museum Kota Makassar.',
          'Masjid Raya Makassar.',
          'Pelabuhan Paotere.',
        ],
      },
      {
        heading: 'Jarak umum',
        paragraphs: [
          'Benteng dan Losari berdekatan (beberapa menit); objek lain tersebar di pusat kota; Paotere lebih jauh.',
        ],
        callout: 'Jarak bersifat umum, bukan pengukuran pasti; cek peta navigasi.',
      },
      {
        heading: 'Cara menjelajah',
        paragraphs: [
          'Pusat kota bisa dijelajahi jalan kaki dan kendaraan; objek jauh butuh transportasi.',
        ],
      },
      {
        heading: 'Tips',
        bullets: [
          'Gunakan peta di ponsel.',
          'Tanya warga saat ragu.',
          'Utamakan keselamatan.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Di mana titik utama?',
        a: 'Benteng, Losari, kota lama, museum kota, masjid raya, dan Paotere.',
      },
      {
        q: 'Apakah dekat satu sama lain?',
        a: 'Benteng dan Losari berdekatan; lainnya tersebar.',
      },
      {
        q: 'Perlu peta?',
        a: 'Ya, peta navigasi membantu.',
      },
      {
        q: 'Bagaimana ke Paotere?',
        a: 'Gunakan kendaraan; jarak lebih jauh.',
      },
    ],
    related: ['wisata-sejarah-makassar', 'itinera-satu-hari-makassar', 'pantai-losari', 'kota-lama-makassar'],
  },
};

// ─────────────────────────────────────────────────────────────
// Cetak biru 38 halaman telah selesai diisi (semua `ready: true`).
// Jika ingin menambah topik baru, daftarkan di `topics` dengan
// `ready: true` dan pastikan `related` merujuk slug yang valid.
// ─────────────────────────────────────────────────────────────
export const DRAFT_PLAN: { slug: string; group: TopicGroup; title: string; description: string }[] = [];

export const topicSlugs: string[] = [
  ...Object.keys(topics),
  ...placeTopics.map(({ slug }) => slug),
  ...DRAFT_PLAN.map((d) => d.slug),
];

export function getTopic(slug: string): Topic | undefined {
  return Object.hasOwn(topics, slug) ? topics[slug] : placeTopics.find((topic) => topic.slug === slug);
}

export function readyTopics(includePlaces = true): Topic[] {
  return [...Object.values(topics), ...(includePlaces ? placeTopics : [])].filter((t) => t.ready);
}
