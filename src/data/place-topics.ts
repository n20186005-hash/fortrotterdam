import type { Topic } from './topics';
import { places } from './places';
import { guides, management } from './place-guide';
import photoSources from './place-photos.json';

const photos: Record<string, string> = photoSources;

export const placeTopics: Topic[] = places.map(({ slug, name, region, highlight, visit, info }) => {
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
  const nearby = places.filter((other) => other.region === region && other.slug !== slug).slice(0, 3).map((other) => other.slug);
  const related = region === 'Tallo dan Makassar Utara'
    ? [...nearby, slug === 'makam-pangeran-diponegoro' ? 'pangeran-diponegoro-benteng-rotterdam' : 'pelabuhan-paotere']
    : nearby;
  return {
    slug, h1: name, group: 'around', ready: true, title: `${name}: Lokasi dan Panduan Kunjungan | Fort Rotterdam`,
    description: `Panduan ${name} di ${info.area}. ${highlight}`,
    lead: highlight, updated: '8 Desember 2026', info, photoSource, about: { text: aboutText, source: aboutSource, background },
    image: photoSource ? `/photos/sekitar/${slug}.webp` : undefined,
    sections: [
      { heading: 'Cara menikmati kunjungan', paragraphs: [visit, planning] },
      { heading: /Masjid|Museum|Benteng|Monumen|ziarah|budaya/i.test(info.category) ? 'Arsitektur dan detail yang patut dilihat' : 'Bentang alam dan hal yang patut diamati', paragraphs: [detail] },
      { heading: 'Rute jalan kaki di lokasi', steps: [info.arrival, walk] },
      { heading: 'Sudut foto', paragraphs: [photo] },
      { heading: 'Mengatur perjalanan dari Benteng Rotterdam', paragraphs: [
        island ? 'Rencanakan penyeberangan sebagai agenda tersendiri. Kunjungi benteng sebelum berangkat hanya jika waktu keberangkatan perahu memungkinkan.'
          : region === 'Tallo dan Makassar Utara' ? 'Kelompokkan makam Diponegoro dan Paotere untuk perjalanan darat di sisi utara pusat kota. Jadwalkan Lakkang terpisah agar waktu penyeberangan bisa disesuaikan, atau pilih Lantebung untuk kunjungan pesisir melalui jalur darat.'
          : region === 'Makassar' ? 'Gunakan Benteng Rotterdam sebagai titik awal dan buka peta untuk memilih jalur jalan kaki atau kendaraan sesuai lokasi.'
          : region === 'Malino' ? 'Jadwalkan Malino pada hari tersendiri. Pilih perhentian utama sebelum menambah kunjungan di dataran tinggi Gowa.'
          : region === 'Maros' ? 'Luangkan waktu perjalanan darat dari Makassar. Kelompokkan perhentian menurut kecamatan supaya waktu kunjungan tidak habis di jalan.'
          : 'Susun perjalanan darat ke Gowa sebagai lanjutan wisata sejarah atau alam dari Makassar. Pilih lokasi yang searah dari daftar tempat terkait.',
      ] },
    ],
    faqs: [
      { q: `Di mana ${name}?`, a: info.area + '. ' + info.arrival },
      { q: question, a: answer },
      { q: 'Apa yang perlu disiapkan?', a: planning },
      { q: 'Dari mana memulai rute di lokasi?', a: walk },
      { q: 'Bisakah digabung dengan Benteng Rotterdam?', a: region === 'Makassar' ? 'Bisa sebagai perhentian di Makassar. Sisakan waktu untuk perjalanan dan cek akses sebelum berangkat.' : 'Untuk kunjungan yang santai, jadwalkan benteng dan perjalanan ini pada blok waktu yang berbeda.' },
    ],
    related,
  };
});
