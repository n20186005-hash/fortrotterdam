import type { Topic } from './topics';
import { places } from './places';
import { guides, management } from './place-guide';
import { logistics } from './place-logistics';
import photoSources from './place-photos.json';

const photos: Record<string, string> = photoSources;

export const placeTopics: Topic[] = places.map(({ slug, name, region, highlight, visit, info }) => {
  const [duration, firstStop, accessTip, lodging] = logistics[slug];
  const [background, detail, walk, photo, question, answer] = guides[slug];
  const contact = info.category === 'Pulau'
    ? 'Atur biaya, waktu kembali, dan titik sandar langsung dengan operator perahu pilihan Anda.'
    : /Masjid|ziarah|budaya/i.test(info.category)
      ? 'Tanyakan kepada penjaga atau pengurus di pintu masuk tentang area kunjungan dan tata cara saat tempat sedang digunakan.'
      : /Air terjun|Hutan|Mangrove|Karst/i.test(info.category)
        ? 'Tanyakan kondisi akses dan batas jalur kepada petugas atau pemandu di titik masuk sebelum mulai berjalan.'
        : 'Untuk jam kunjungan dan bagian yang dibuka, gunakan rujukan destinasi atau tanyakan kepada petugas di pintu masuk.';
  const [aboutText, aboutSource] = management[slug] ?? [contact, info.source];
  const photoSource = photos[slug];
  const island = region === 'Spermonde';
  const planning = island
    ? 'Sepakati ongkos, jaket pelampung, titik jemput, dan waktu kembali sebelum berangkat. Tunda penyeberangan jika kondisi laut memburuk.'
    : info.category === 'Masjid' || info.category === 'Situs ziarah' || info.category === 'Cagar budaya'
      ? 'Datang dengan pakaian sopan dan ikuti petunjuk penjaga tentang akses dan fotografi.'
      : region === 'Malino' || region === 'Maros'
        ? 'Berangkat saat masih terang agar ada waktu memeriksa akses, berjalan kaki, dan kembali ke kendaraan.'
        : 'Periksa akses pengunjung di pintu masuk sebelum menyusun kunjungan lanjutan.';
  const onWater = island || slug === 'pulau-lakkang' || slug === 'rammang-rammang';
  const visitHours = info.hours ?? (onWater
    ? 'Atur keberangkatan dan perjalanan kembali pada siang hari bersama operator perahu.'
    : info.category === 'Masjid'
      ? 'Untuk melihat bangunan, pilih waktu di luar salat berjemaah.'
      : 'Jadwalkan kedatangan saat terang dan sisakan waktu untuk kembali ke pintu masuk.');
  const visitFees = info.fee ?? (onWater
    ? 'Minta rincian ongkos perahu pulang-pergi serta biaya kegiatan sebelum berangkat.'
    : 'Gunakan tarif yang tercantum di pintu masuk. Siapkan biaya terpisah untuk layanan tambahan yang Anda pilih.');
  const routeEnd = onWater ? 'Kembali ke titik sandar yang disepakati dan temui awak sebelum jam jemput.' : 'Kembali melalui akses pengunjung dan temui pengemudi di titik turun semula.';
  const nearby = places.filter((other) => other.region === region && other.slug !== slug).slice(0, 3).map((other) => other.slug);
  const related = region === 'Tallo dan Makassar Utara'
    ? [...nearby, slug === 'makam-pangeran-diponegoro' ? 'pangeran-diponegoro-benteng-rotterdam' : 'pelabuhan-paotere']
    : nearby;
  return {
    slug, h1: name, group: 'around', ready: true, title: `${name}: Lokasi dan Panduan Kunjungan | Fort Rotterdam`,
    description: `Panduan ${name} di ${info.area}. ${highlight}`,
    lead: highlight, updated: '8 Desember 2026', info: { ...info, duration }, photoSource, about: { text: aboutText, source: aboutSource, background },
    image: photoSource ? `/photos/sekitar/${slug}.webp` : undefined,
    sections: [
      { heading: `Menjelajahi ${name}`, paragraphs: [visit] },
      { heading: 'Saran kunjungan', bullets: [`Alokasikan ${duration.toLowerCase()}. Mulai dari ${firstStop.toLowerCase()}.`, accessTip] },
      { heading: 'Hal yang patut diperhatikan', paragraphs: [`Fokus kunjungan: ${firstStop}.`] },
      { heading: 'Jam buka dan waktu kunjungan', paragraphs: [visitHours], links: info.operationsSource ? [{ label: 'Jadwal resmi', href: info.operationsSource }] : undefined },
      { heading: 'Tiket dan biaya', paragraphs: [visitFees], links: [{ label: 'Rujukan kunjungan', href: info.operationsSource ?? info.source }] },
      { heading: 'Transportasi dari Benteng Rotterdam', paragraphs: [
        island ? 'Rencanakan penyeberangan sebagai agenda tersendiri. Kunjungi benteng sebelum berangkat hanya jika waktu keberangkatan perahu memungkinkan.'
          : region === 'Tallo dan Makassar Utara' ? 'Kelompokkan makam Diponegoro dan Paotere untuk perjalanan darat di sisi utara pusat kota. Jadwalkan Lakkang terpisah agar waktu penyeberangan bisa disesuaikan, atau pilih Lantebung untuk kunjungan pesisir melalui jalur darat.'
          : region === 'Makassar' ? 'Gunakan Benteng Rotterdam sebagai titik awal dan buka peta untuk memilih jalur jalan kaki atau kendaraan sesuai lokasi.'
          : region === 'Malino' ? 'Jadwalkan Malino pada hari tersendiri. Pilih perhentian utama sebelum menambah kunjungan di dataran tinggi Gowa.'
          : region === 'Maros' ? 'Luangkan waktu perjalanan darat dari Makassar. Kelompokkan perhentian menurut kecamatan supaya waktu kunjungan tidak habis di jalan.'
          : 'Susun perjalanan darat ke Gowa sebagai lanjutan wisata sejarah atau alam dari Makassar. Pilih lokasi yang searah dari daftar tempat terkait.',
        info.arrival, accessTip,
      ], links: info.access ? [{ label: 'Peta titik keberangkatan', href: info.access }] : undefined },
      { heading: 'Sejarah, budaya, dan pengalaman', paragraphs: [detail] },
      { heading: 'Rute jalan kaki di lokasi', steps: [info.arrival, walk, routeEnd] },
      { heading: 'Yang perlu diperhatikan saat berkunjung', paragraphs: [planning] },
      { heading: 'Sudut foto', paragraphs: [photo] },
      { heading: 'Area menginap', paragraphs: [lodging] },
      { heading: 'Ulasan pengunjung', paragraphs: info.rating ? [`${info.rating.stars}/5 dari ${info.rating.count} ulasan di ${info.rating.label} pada ${info.rating.date}.`] : [`Baca ulasan terbaru untuk ${name} di Google Maps. Cari foto pengunjung yang memperlihatkan akses masuk dan area kunjungan.`], links: [{ label: info.rating ? 'Sumber penilaian' : `Cari ulasan ${name}`, href: info.rating?.source ?? info.map }] },
      { heading: 'Alamat dan peta', paragraphs: [info.area + ', Sulawesi Selatan, Indonesia.'], links: [{ label: `Buka ${name} di Google Maps`, href: info.map }] },
    ],
    faqs: [
      { q: `Di mana ${name}?`, a: info.area + '. ' + info.arrival },
      { q: question, a: answer },
      { q: 'Berapa lama waktu yang sebaiknya disiapkan?', a: `Alokasikan ${duration.toLowerCase()}. Untuk kunjungan singkat, dahulukan ${firstStop.toLowerCase()}.` },
      { q: 'Bagaimana mengatur biaya kunjungan?', a: visitFees },
      { q: 'Di mana menunggu kendaraan atau perahu pulang?', a: onWater ? routeEnd : accessTip },
      { q: 'Apa yang perlu disiapkan?', a: planning },
      { q: 'Dari mana memulai rute di lokasi?', a: walk },
      { q: 'Bisakah digabung dengan Benteng Rotterdam?', a: region === 'Makassar' ? 'Bisa sebagai perhentian di Makassar. Sisakan waktu untuk perjalanan dan cek akses sebelum berangkat.' : 'Untuk kunjungan yang santai, jadwalkan benteng dan perjalanan ini pada blok waktu yang berbeda.' },
    ],
    related,
  };
});
