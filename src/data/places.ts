const city = (id: number) => `https://makassarkota.go.id/destinasi/${id}`;
const gowa = 'https://v1.petahukum.id/peraturan/perda-pemerintah-kabupaten-gowa-3-2022';
const maros = 'https://pasal.id/peraturan/perda/perda-kab-maros-no-1-tahun-2022';
const nature = 'https://smartcity.gowakab.go.id/wisata_alam';
const hills = `${nature}?kecamatan=Tinggimoncong`;

type Region = 'Tallo dan Makassar Utara' | 'Makassar' | 'Spermonde' | 'Gowa' | 'Malino' | 'Maros';
type Entry = [slug: string, name: string, region: Region, area: string, category: string, source: string, highlight: string, visit: string, arrival: string];

export const entries: Entry[] = [
  ['masjid-99-kubah','Masjid 99 Kubah','Makassar','Center Point of Indonesia, Makassar','Masjid',city(6),'Kubah berlapis warna mencolok menjadi penanda tepi laut di kawasan reklamasi Center Point of Indonesia.','Lihat siluet kubah dari Losari sebelum menyeberang ke kawasan masjid untuk melihat susunannya dari dekat.','Arahkan kendaraan ke Masjid 99 Kubah di Center Point of Indonesia.'],
  ['masjid-amirul-mukminin','Masjid Amirul Mukminin','Makassar','Pantai Losari, Makassar','Masjid','https://www.indonesia.travel/id/id/muslim-friendly-travel/attraction/masjid-amirul-mukminin','Masjid terapung ini berdiri di tepi Losari dengan jalur penghubung dari daratan.','Mulai dari promenade Losari dan ambil foto masjid beserta jalur penghubung dari sisi darat.','Telusuri anjungan Losari menuju akses Masjid Amirul Mukminin.'],
  ['monumen-mandala','Monumen Mandala','Makassar','Jalan Jenderal Sudirman, Makassar','Monumen',city(12),'Menara di Jalan Jenderal Sudirman memperingati perjuangan pembebasan Irian Barat.','Amati bentuk menara dari pelataran yang dibuka dan tanyakan akses ruang pamer sebelum merencanakan kunjungan dalam gedung.','Turun di akses Monumen Mandala di Jalan Jenderal Sudirman.'],
  ['makam-raja-tallo','Kompleks Makam Raja-Raja Tallo','Tallo dan Makassar Utara','Jl. Sultan Abdullah No. 3, Tallo Tua, Makassar','Cagar budaya',city(9),'Kompleks makam para penguasa Tallo melengkapi kisah kerajaan maritim Gowa–Tallo yang dijumpai di Benteng Rotterdam.','Sisihkan waktu untuk membaca penanda makam dengan tenang dan menjaga jarak dari struktur batu.','Gunakan kendaraan dari pusat Makassar menuju gerbang di Jalan Sultan Abdullah No. 3, Tallo Tua.'],
  ['pantai-akkarena','Pantai Akkarena','Makassar','Tanjung Bunga, Tamalate, Makassar','Pantai','https://disbudpar.sulselprov.go.id/page/wisata/84/pantai-akkarena','Pantai di pesisir Tanjung Bunga ini memadukan ruang taman dan pemandangan laut.','Pilih sore hari untuk berjalan di tepi air dan lihat arah matahari sebelum menentukan tempat berfoto.','Dari pusat Makassar, ikuti koridor Tanjung Bunga menuju akses Pantai Akkarena.'],
  ['pulau-lae-lae','Pulau Lae-Lae','Spermonde','Lepas pantai Makassar','Pulau',city(1),'Pulau berpenghuni di depan Makassar ini memberi sudut pandang balik ke cakrawala kota.','Susuri tepi pulau tanpa mengganggu rumah warga dan cari sudut yang menampilkan daratan Makassar.','Tanyakan perahu ke Lae-Lae di Dermaga Kayu Bangkoa atau dermaga di depan benteng.'],
  ['pulau-samalona','Pulau Samalona','Spermonde','Lepas pantai Makassar','Pulau',city(5),'Pulau kecil di gugusan Spermonde ini dikenal sebagai tujuan menikmati pantai dan melihat kehidupan bawah air.','Untuk snorkeling, pilih pendamping yang mengenali arus setempat dan masuk hanya saat kondisi sesuai.','Tanyakan perahu ke Samalona di dermaga penyeberangan di depan benteng.'],
  ['pulau-kodingareng-keke','Pulau Kodingareng Keke','Spermonde','Kepulauan Spermonde, Makassar','Pulau','https://www.makassarkota.go.id/destinasi/8','Hamparan pasir putih di pulau kecil ini menghadap perairan biru muda sekitar Spermonde.','Bawa air minum dan perlindungan matahari, lalu sepakati titik jemput sebelum berpisah dari awak perahu.','Atur perahu dari Makassar dengan tujuan Kodingareng Keke secara lengkap.'],
  ['pulau-lanjukang','Pulau Lanjukang','Spermonde','Kepulauan Spermonde, Makassar','Pulau','https://www.makassarkota.go.id/destinasi/13','Lanjukang berada di sisi luar gugusan Spermonde dan lebih cocok untuk perjalanan laut yang direncanakan khusus.','Jadikan pulau ini agenda tersendiri agar ada waktu cadangan jika angin atau gelombang berubah.','Atur perahu pulang-pergi dari Makassar bersama operator yang melayani Lanjukang.'],
  ['benteng-somba-opu','Benteng Somba Opu','Gowa','Kabupaten Gowa','Benteng','https://smartcity.gowakab.go.id/wisata_sejarah/benteng-somba-opu/3','Sisa dinding bata di Somba Opu memberi gambaran tentang pusat pertahanan dan perdagangan Kerajaan Gowa.','Mulai dari bagian tembok yang bisa dilihat pengunjung, lalu sisihkan waktu untuk melihat rumah adat di kawasan budaya jika dapat diakses.','Gunakan kendaraan menuju Benteng Somba Opu di kawasan selatan Makassar.'],
  ['museum-balla-lompoa','Museum Balla Lompoa','Gowa','Jl. Sultan Hasanuddin No. 44, Sungguminasa, Gowa','Museum','https://www.indonesia.travel/id/id/destination/sulawesi/south-sulawesi/balla-lompoa-museum','Bekas istana berpanggung di Sungguminasa menyimpan pusaka Kerajaan Gowa.','Lihat bentuk rumah panggung dari halaman sebelum melihat koleksi, lalu tanyakan aturan foto benda pusaka.','Cari alamat Jalan Sultan Hasanuddin No. 44 di Sungguminasa.'],
  ['masjid-tua-katangka','Masjid Tua Katangka','Gowa','Katangka, Somba Opu, Gowa','Masjid',gowa,'Masjid tua di Katangka merupakan salah satu tempat untuk membaca warisan Islam di kawasan kerajaan Gowa.','Perhatikan bentuk atap dari luar dan minta izin sebelum masuk, terutama menjelang waktu salat.','Pilih pin Masjid Tua Katangka di Kecamatan Somba Opu.'],
  ['makam-sultan-hasanuddin','Kompleks Makam Sultan Hasanuddin','Gowa','Katangka, Somba Opu, Gowa','Cagar budaya',gowa,'Kompleks makam di Katangka menawarkan konteks tentang Sultan Hasanuddin dan sejarah Kerajaan Gowa.','Baca papan nama di pintu kompleks untuk mengaitkan tokoh yang dimakamkan dengan sejarah benteng.','Pilih tujuan Makam Sultan Hasanuddin di Katangka, Kabupaten Gowa.'],
  ['makam-syekh-yusuf','Makam Syekh Yusuf','Gowa','Lakiung, Somba Opu, Gowa','Situs ziarah',gowa,'Situs ziarah Syekh Yusuf menjadi bagian dari rangkaian kunjungan sejarah dan keagamaan di Somba Opu.','Utamakan ketenangan peziarah dan simpan kamera ketika memasuki bagian yang digunakan untuk berdoa.','Tetapkan tujuan Makam Syekh Yusuf di Gowa sebelum berangkat dari Sungguminasa.'],
  ['bendungan-bili-bili','Bendungan Bili-Bili','Gowa','Kabupaten Gowa','Bendungan',gowa,'Waduk Bili-Bili memberi perubahan lanskap dari dataran kota ke perbukitan di jalur menuju Malino.','Berhenti hanya di tempat yang mengizinkan kendaraan menepi dan lihat bentang waduk dari area publik.','Ikuti jalan poros menuju Malino dan pilih titik pandang publik di sekitar Bili-Bili.'],
  ['hutan-pinus-bissoloro','Hutan Pinus Bissoloro','Gowa','Bissoloro, Bungaya, Gowa','Hutan','https://smartcity.gowakab.go.id/wisata_alam/hutan-pinus-rita-malompoa-bissoloro/2','Tegakan pinus di Bungaya memberi latar teduh untuk berjalan santai dan berfoto.','Jika ingin berkemah, tentukan area dan pengelola perkemahan sebelum berangkat.','Cari Hutan Pinus Rita Malompoa di Desa Bissoloro, Bungaya.'],
  ['hutan-pinus-malino','Hutan Pinus Malino','Malino','Malino, Tinggimoncong, Gowa','Hutan','https://hasanuddin-airport.id/id/panduan-wisata/index/hutan-malino-gowa','Jajaran pinus dan udara dataran tinggi menjadi ciri perhentian ini di Malino.','Dahulukan jalan santai di sela pinus sebelum berangkat ke air terjun saat waktu masih cukup.','Arahkan kendaraan ke Hutan Wisata Malino di Tinggimoncong.'],
  ['air-terjun-takapala','Air Terjun Takapala','Malino','Bontolerung, Tinggimoncong, Gowa','Air terjun',nature,'Air terjun di Kampung Takapala menawarkan pemandangan jatuhan air dari dasar lembah.','Bawa alas kaki berdaya cengkeram baik dan ambil foto dari pijakan kering di area yang dibuka.','Dari Malino, lanjutkan dengan kendaraan menuju Kampung Takapala di Bontolerung.'],
  ['air-terjun-ketemu-jodoh','Air Terjun Ketemu Jodoh','Malino','Bontolerung, Tinggimoncong, Gowa','Air terjun',hills,'Air terjun di Bontolerung ini dapat dijadikan perhentian tersendiri di luar kunjungan ke Takapala.','Simpan waktu untuk perjalanan pergi dan kembali dari titik turun kendaraan, terutama setelah hujan.','Pilih pin Air Terjun Ketemu Jodoh di Bontolerung.'],
  ['air-terjun-biroro','Air Terjun Biroro','Malino','Tinggimoncong, Gowa','Air terjun','https://smartcity.gowakab.go.id/wisata_alam/air-terjun-biroro/12','Biroro menambah pilihan perjalanan air terjun di kawasan Malino.','Tanyakan kondisi jalur di titik keberangkatan dan rencanakan pulang sebelum gelap.','Pastikan tujuan kendaraan adalah akses Air Terjun Biroro di Tinggimoncong.'],
  ['camping-ground-lembanna','Hutan Pinus Camping Ground Lembanna','Malino','Lembanna, Tinggimoncong, Gowa','Perkemahan',hills,'Deretan pinus di Lembanna membentuk ruang terbuka untuk beristirahat atau berkemah di dataran tinggi.','Jika menginap, datang saat terang agar sempat memilih tempat mendirikan tenda dan menata perlengkapan.','Cari pintu Camping Ground Lembanna di kawasan Pattapang.'],
  ['air-terjun-lembanna','Air Terjun Lembanna','Malino','Lembanna, Tinggimoncong, Gowa','Air terjun',hills,'Air terjun ini merupakan tujuan tersendiri di sekitar Lembanna, dengan perjalanan kaki sebagai bagian dari kunjungan.','Tanyakan jalur pulang sebelum mulai berjalan dan hindari mendekati aliran saat debit naik.','Dari Malino, lanjutkan ke Lembanna lalu tanyakan titik awal jalur menuju air terjun.'],
  ['bantimurung','Kawasan Wisata Alam Bantimurung','Maros','Kalabbirang, Bantimurung, Maros','Kawasan alam',maros,'Air terjun dan tebing karst menjadi penanda utama kawasan rekreasi Bantimurung.','Mulai di area air terjun dan lihat papan zona yang dibuka sebelum mengikuti jalur tambahan.','Gunakan jalur darat menuju pintu kawasan wisata Bantimurung di Kalabbirang.'],
  ['taman-arkeologi-leang-leang','Taman Arkeologi Leang-Leang','Maros','Leang-Leang, Bantimurung, Maros','Situs arkeologi',maros,'Taman arkeologi ini mempertemukan lanskap karst Maros dengan jejak gambar prasejarah pada dinding gua.','Baca papan interpretasi sebelum menuju gua yang bisa diakses dan jaga jarak dari permukaan batu bergambar.','Arahkan kendaraan ke taman arkeologi di Desa Leang-Leang.'],
  ['rammang-rammang','Karst Rammang-Rammang','Maros','Salenrang, Bontoa, Maros','Karst',maros,'Bukit kapur, sungai dan permukiman membentuk satu lanskap yang paling mudah dipahami dengan mengikuti jalur air.','Bahas rute dan biaya perahu di dermaga sebelum berangkat, lalu luangkan waktu untuk melihat bentang karst dari sungai.','Pilih dermaga Rammang-Rammang di Salenrang, Kecamatan Bontoa.'],
  ['pantai-kuri-caddi','Pantai Kuri Caddi','Maros','Kecamatan Marusu, Maros','Pantai',maros,'Pantai Kuri Caddi memberi pilihan pesisir di Kabupaten Maros, di luar koridor tepi laut pusat Makassar.','Periksa pasang surut saat merencanakan foto garis pantai dan sisakan waktu untuk mencari akses pulang.','Cari titik masuk Kuri Caddi di Kecamatan Marusu.'],
  ['mangrove-binangasangkara','Hutan Mangrove Binangasangkara','Maros','Kecamatan Maros Baru, Maros','Mangrove',maros,'Lingkungan mangrove di Binangasangkara memperlihatkan sisi pesisir Maros di luar kawasan karst.','Lihat vegetasi dari jalur yang dibuka dan tanyakan dampak pasang pada akses sebelum masuk.','Arahkan perjalanan ke Binangasangkara, Kecamatan Maros Baru.'],
  ['air-terjun-pung-bunga','Air Terjun Pung Bunga','Maros','Dusun Baru, Desa Bonto Manurung, Tompobulu, Maros','Air terjun','https://jadesta.kemenpar.go.id/atraksi/air_terjun_pung_bunga','Pung Bunga merupakan tujuan air terjun di wilayah Tompobulu.','Utamakan kondisi jalur dan debit sungai saat memutuskan apakah akan melanjutkan sampai titik pandang.','Cari akses Air Terjun Pung Bunga di Tompobulu sebelum meninggalkan jalan utama.'],
  ['air-terjun-lacolla','Air Terjun Lacolla','Maros','Kecamatan Cenrana, Maros','Air terjun',maros,'Lacolla merupakan tempat melihat bentuk aliran air terjun bertingkat di wilayah Cenrana.','Pilih pijakan stabil untuk melihat jenjang air dan hindari batu basah di dekat aliran.','Tetapkan tujuan Air Terjun Lacolla di Cenrana.'],
  ['air-terjun-lengang','Air Terjun Lengang','Maros','Kecamatan Cenrana, Maros','Air terjun',maros,'Lengang adalah titik kunjungan air terjun tersendiri di Cenrana.','Sisihkan waktu untuk memeriksa akses setempat dan hindari menjadwalkan beberapa air terjun dalam satu sore.','Gunakan tujuan Air Terjun Lengang di Cenrana.'],
  ['pemandian-air-panas-realolo','Pemandian Air Panas Realolo','Maros','Desa Samaenre, Mallawa, Maros','Pemandian','https://jadesta.kemenpar.go.id/atraksi/permandian_alam_air_panas_realolo','Realolo tercatat sebagai pemandian air panas di Kecamatan Mallawa.','Tanyakan akses kolam setempat dan periksa suhu air sebelum berendam.','Konfirmasikan tujuan Realolo di Mallawa kepada pengemudi sebelum berangkat.'],
  ['pulau-lakkang','Pulau Lakkang','Tallo dan Makassar Utara','Kelurahan Lakkang, Tallo, Makassar','Kampung di delta sungai','https://journal.unhas.ac.id/index.php/SENSISTEK/en/article/view/19399','Kampung di delta Sungai Tallo dan Sungai Pampang ini dicapai dengan perahu. Perjalanan menawarkan pemandangan tepian sungai sebelum tiba di permukiman Lakkang.','Setelah turun dari perahu, susuri jalan kampung dan tanyakan kepada warga jalur yang dapat dilalui ke sekitar bunker bersejarah. Sepakati waktu pulang sebelum meninggalkan dermaga.','Naik perahu dari Dermaga Kera-Kera di belakang kampus Universitas Hasanuddin, Tamalanrea. Tanyakan tarif dan penyeberangan kembali kepada awak perahu.'],
  ['mangrove-lantebung','Ekowisata Mangrove Lantebung','Tallo dan Makassar Utara','Jl. Lantebung, Bira, Tamalanrea, Makassar 90243','Ekowisata mangrove','https://sisparnas.kemenpar.go.id/p/7282','Jalur papan di Lantebung memberi pandangan dekat ke vegetasi mangrove dan perairan dangkal di pesisir Bira.','Mulai di pelataran bertuliskan Ekowisata Mangrove Lantebung lalu ikuti bagian jalur yang dibuka. Dari pelataran, ambil foto tajuk mangrove dan garis pantai tanpa turun ke lumpur.','Gunakan kendaraan ke pintu Ekowisata Mangrove Lantebung di Jalan Lantebung, Kelurahan Bira.'],
  ['makam-pangeran-diponegoro','Kompleks Makam Pangeran Diponegoro','Tallo dan Makassar Utara','Jalan Diponegoro, Melayu, Wajo, Makassar','Situs ziarah dan cagar budaya','https://repositori.kemendikdasmen.go.id/16944/1/Buletin%20Somba%20Opu%20Vol%2020%20No%2024%20November%202017.pdf#page=64','Kompleks makam di Wajo menandai akhir masa pengasingan Pangeran Diponegoro di Makassar. Gapura di Jalan Diponegoro menjadi penanda pintu masuk dari jalan.','Amati gapura dari ruang publik lalu ikuti petunjuk penjaga saat memasuki kompleks. Hubungkan kunjungan ini dengan sejarah masa pengasingan di Benteng Rotterdam.','Dari sisi Pelabuhan Soekarno-Hatta atau Benteng Rotterdam, gunakan jalan kota menuju gapura makam di Jalan Diponegoro, Kecamatan Wajo.'],
];

const museum = 'https://museum.kemenbud.go.id/museum/profile/upt%2Bmuseum%2Bdan%2Btaman%2Bbudaya%2Bsulawesi%2Bselatan%2B%28la%2Bgaligo%29';
const googleTravel = 'https://www.google.co.id/travel/hotels/entity/CgsI39CR-Z3axZnsARAB?ap=MABIAQ&g2lb=4181926%2C4208993%2C4209586%2C4207631%2C4215556%2C4219394%2C4220469&gl=id&hl=en&rp=OAHCAhwiGg1GvilEEhMIy_aqgPWolgMVuSDUAR0q1Qgz&tcfs=Eh8KDS9nLzExZ3dnMXhya3kSDkhvdGVsIEtheWFuZ2FuUgA&ts=CAESCgoCCAMKAggDEAAaWAo6EjYyJDB4MmQwY2ZhODBmZDZiYmU4YjoweDEwMzBiZmJjYWY3MWFmMDoOU291dGggU3VsYXdlc2kaABIaEhQKBwjqDxAIGBISBwjqDxAIGBUYAzICEAAqCQoFOgNJRFIaAA&un=0';
const fortMap = 'https://maps.app.goo.gl/scD13PUJ1NsUtpGr8';

export interface Visit {
  area: string;
  category: string;
  source: string;
  map: string;
  arrival: string;
  manager?: string;
  hours?: string;
  duration?: string;
  operationsSource?: string;
  access?: string;
  fee?: string;
  rating?: { stars: string; count: string; date: string; source: string; label: string };
}

const ratings: Record<string, Visit['rating']> = Object.fromEntries([
  ['pantai-losari', '4,5', '4.401'],
  ['pelabuhan-paotere', '4,3', '400'],
  ['museum-la-galigo', '4,4', '348'],
  ['masjid-raya-makassar', '4,8', 'sekitar 6 ribu'],
  ['pantai-akkarena', '4,2', '2.907'],
].map(([slug, stars, count]) => [slug, { stars, count, date: '8 Desember 2026', source: googleTravel, label: 'Google Travel' }]));

function mapFor(name: string, area: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name}, ${area}, Sulawesi Selatan`)}`;
}

const fort: Visit = {
  area: 'Jl. Ujung Pandang, Bulo Gading, Makassar 90171',
  category: 'Benteng dan cagar budaya',
  source: 'https://www.antaranews.com/berita/4561934/sekda-sulsel-laporkan-kondisi-museum-la-galigo-ke-menko-pmk',
  map: fortMap,
  arrival: 'Dari Losari, ikuti boulevard menuju gerbang benteng di Jalan Ujung Pandang. Dengan taksi, gunakan alamat gerbang sebagai titik turun.',
  manager: 'Kawasan benteng berada di bawah kewenangan Kementerian Kebudayaan.',
  hours: '08.00–18.00 menurut Google Maps pada 19 Oktober 2026.',
  fee: 'Cek tarif yang berlaku di gerbang. Museum, kegiatan, dan parkir dapat menerapkan tarif terpisah.',
  rating: { stars: '4,5', count: '14.490', date: '19 Oktober 2026', source: fortMap, label: 'Google Maps' },
};

const legacyPlaces: Record<string, Visit> = {
  'museum-la-galigo': {
    area: 'Di dalam Benteng Rotterdam, Jl. Ujung Pandang, Makassar',
    category: 'Museum umum', source: museum, map: mapFor('Museum La Galigo', 'Benteng Rotterdam, Makassar'),
    arrival: 'Masuk lewat gerbang benteng lalu ikuti penanda museum di dalam kompleks.',
    manager: 'UPT Museum dan Taman Budaya, Dinas Kebudayaan dan Kepariwisataan Provinsi Sulawesi Selatan.',
    hours: '08.00–15.00 menurut basis data museum nasional.',
    fee: 'Tanyakan tarif museum di loket museum.',
  },
  'pantai-losari': {
    area: 'Jalan Penghibur, Ujung Pandang, Makassar',
    category: 'Anjungan tepi laut', source: city(2), map: mapFor('Pantai Losari', 'Jalan Penghibur, Makassar'),
    arrival: 'Dari benteng, ikuti koridor tepi laut ke Jalan Penghibur. Pilih anjungan sebagai titik turun jika naik taksi.',
  },
  'museum-kota-makassar': {
    area: 'Jalan Balaikota, Makassar',
    category: 'Museum sejarah kota', source: city(7), map: mapFor('Museum Kota Makassar', 'Jalan Balaikota, Makassar'),
    arrival: 'Arahkan perjalanan ke gedung Museum Kota Makassar di Jalan Balaikota.',
  },
  'pelabuhan-paotere': {
    area: 'Paotere, Kecamatan Ujung Tanah, Makassar',
    category: 'Pelabuhan aktif', source: 'https://sulawesi.travel/en/destinations/makassar', map: mapFor('Pelabuhan Paotere', 'Ujung Tanah, Makassar'),
    arrival: 'Gunakan kendaraan menuju Paotere dan tanyakan area yang dapat dimasuki pengunjung sebelum mendekati dermaga.',
  },
  'masjid-raya-makassar': {
    area: 'Bontoala, Makassar',
    category: 'Masjid', source: googleTravel, map: mapFor('Masjid Raya Makassar', 'Bontoala, Makassar'),
    arrival: 'Pilih tujuan Masjid Raya Makassar di Bontoala. Perhatikan waktu salat sebelum merencanakan kunjungan.',
  },
  'kota-lama-makassar': {
    area: 'Pusat lama Makassar, dari Bulo Gading menuju Pecinan',
    category: 'Kawasan sejarah', source: 'https://www.indonesia.travel/id/en/destination/sulawesi/south-sulawesi/makassar', map: mapFor('Kawasan Pecinan Makassar', 'Makassar'),
    arrival: 'Mulai di Benteng Rotterdam lalu gunakan koridor kota lama sebagai rute jalan kaki, dengan Pecinan sebagai titik tujuan.',
  },
};

export function legacyVisit(slug: string): Visit {
  const place = legacyPlaces[slug];
  if (place) return { ...place, rating: ratings[slug] };
  return slug === 'koleksi-museum-la-galigo' ? { ...legacyPlaces['museum-la-galigo'], rating: ratings['museum-la-galigo'] } : fort;
}

const accessDetails: Record<string, Partial<Visit>> = {
  'bantimurung': {
    hours: 'Setiap hari 08.00–17.00 WITA menurut SISPARnas.',
    fee: 'SISPARnas mencantumkan rentang Rp30.000–Rp225.000. Pilih kategori pengunjung di loket.',
    operationsSource: 'https://sisparnas.kemenpar.go.id/p/55244',
  },
  'taman-arkeologi-leang-leang': {
    hours: 'Selasa–Minggu 08.00–16.00 WITA. Senin tutup menurut profil Kelurahan Leang-Leang.',
    operationsSource: 'https://kel-leangleang.maroskab.go.id/wisata',
  },
  'museum-balla-lompoa': {
    hours: 'Senin–Minggu 09.00–16.00 WITA. Tutup pada hari libur nasional.',
    fee: 'Rp2.000 per pengunjung.',
    operationsSource: 'https://museum.kemenbud.go.id/museum/profile/museum%2Bballa%2Blompoa',
  },
  'monumen-mandala': {
    hours: 'Museum buka Senin–Jumat 08.00–16.00 WITA. Tutup pada akhir pekan dan hari libur nasional.',
    fee: 'Tiket museum Rp10.000 per pengunjung.',
    operationsSource: 'https://museum.kemenbud.go.id/museum/profile/museum%2Bmonumen%2Bmandala%2Bpembebasan%2Birian%2Bbarat',
  },
  'pemandian-air-panas-realolo': {
    fee: 'Mulai Rp5.000 menurut JADesta.',
  },
  'pulau-lakkang': {
    access: mapFor('Dermaga Kera-Kera', 'Tamalanrea, Makassar'),
    fee: 'Sepakati tarif perahu untuk pergi dan kembali sebelum berangkat.',
  },
  'mangrove-lantebung': {
    fee: 'Tiket ditangani di lokasi menurut SISPARnas. Cek tarif di pintu masuk.',
  },
  'makam-raja-tallo': {
    source: 'https://sisparnas.kemenpar.go.id/p/62628',
    hours: '08.00–16.30 setiap hari menurut SISPARnas.',
    fee: 'Gratis menurut SISPARnas.',
  },
};

export const places = entries.map(([slug, name, region, area, category, source, highlight, visit, arrival]) => ({
  slug, name, region, highlight, visit, info: { area, category, source, arrival, map: mapFor(name, area), rating: ratings[slug], ...accessDetails[slug] } as Visit,
}));
