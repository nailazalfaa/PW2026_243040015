// data/ukm.ts
export type Ukm = {
  id: string;
  nama: string;
  kategori: 'Teknologi' | 'Seni' | 'Olahraga';
  ikon: string;
  anggota: number;
  status: 'Buka Pendaftaran' | 'Penuh';
  jadwal: string;
  lokasi: string;
  ringkasan: string;
  kegiatan: string[];
};

export const daftarUkm: Ukm[] = [
  {
    id: 'robotika',
    nama: 'UKM Robotika',
    kategori: 'Teknologi',
    ikon: '🤖',
    anggota: 45,
    status: 'Buka Pendaftaran',
    jadwal: 'Rabu & Jumat, 16.00 - 18.00 WIB',
    lokasi: 'Lab Mekatronika, Gedung Teknik Lt. 2',
    ringkasan:
      'Wadah mahasiswa yang suka merakit dan memprogram robot, mulai dari line follower sampai robot kontes nasional.',
    kegiatan: ['Workshop Arduino', 'Latihan lomba KRI', 'Open lab mingguan'],
  },
  {
    id: 'paduan-suara',
    nama: 'UKM Paduan Suara',
    kategori: 'Seni',
    ikon: '🎤',
    anggota: 38,
    status: 'Buka Pendaftaran',
    jadwal: 'Senin & Kamis, 15.30 - 17.30 WIB',
    lokasi: 'Aula Kampus, Lantai 1',
    ringkasan:
      'Latihan vokal dan harmonisasi untuk mengisi acara wisuda, dies natalis, serta festival paduan suara antarkampus.',
    kegiatan: ['Latihan vokal', 'Konser tahunan', 'Festival antarkampus'],
  },
  {
    id: 'futsal',
    nama: 'UKM Futsal',
    kategori: 'Olahraga',
    ikon: '⚽',
    anggota: 52,
    status: 'Penuh',
    jadwal: 'Selasa & Sabtu, 07.00 - 09.00 WIB',
    lokasi: 'Lapangan Futsal Kampus',
    ringkasan:
      'Tim futsal kampus yang rutin berlatih dan mengikuti turnamen antarfakultas maupun antarperguruan tinggi.',
    kegiatan: ['Latihan rutin', 'Turnamen antarfakultas', 'Sparring mingguan'],
  },
  {
    id: 'fotografi',
    nama: 'UKM Fotografi',
    kategori: 'Seni',
    ikon: '📷',
    anggota: 29,
    status: 'Buka Pendaftaran',
    jadwal: 'Jumat, 14.00 - 16.00 WIB',
    lokasi: 'Studio Multimedia, Gedung Rektorat Lt. 3',
    ringkasan:
      'Belajar teknik memotret, editing, dan storytelling visual lewat hunting foto dan pameran karya.',
    kegiatan: ['Hunting foto bulanan', 'Kelas editing', 'Pameran karya'],
  },
  {
    id: 'pecinta-alam',
    nama: 'UKM Pecinta Alam',
    kategori: 'Olahraga',
    ikon: '⛰️',
    anggota: 41,
    status: 'Buka Pendaftaran',
    jadwal: 'Kamis, 16.00 - 17.30 WIB',
    lokasi: 'Sekretariat UKM, Gedung Kemahasiswaan',
    ringkasan:
      'Kegiatan pendakian, susur gua, dan konservasi lingkungan dengan pelatihan keselamatan yang terstruktur.',
    kegiatan: ['Diklat dasar', 'Pendakian bersama', 'Bersih gunung'],
  },
  {
    id: 'pemrograman',
    nama: 'UKM Pemrograman',
    kategori: 'Teknologi',
    ikon: '💻',
    anggota: 60,
    status: 'Buka Pendaftaran',
    jadwal: 'Sabtu, 10.00 - 12.00 WIB',
    lokasi: 'Lab Komputer 3, Gedung Teknik Lt. 1',
    ringkasan:
      'Komunitas belajar web, mobile, dan competitive programming lewat mentoring sebaya dan proyek kolaborasi.',
    kegiatan: ['Mentoring web', 'Hackathon internal', 'Latihan kompetisi'],
  },
];

export const daftarKategoriUkm: string[] = ['Semua', 'Teknologi', 'Seni', 'Olahraga'];
