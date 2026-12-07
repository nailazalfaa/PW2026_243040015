const dataAwal = [
  { id: 1, judul: 'Laskar Pelangi', genre: 'Drama', tahun: 2008, ditonton: true },
  { id: 2, judul: 'Filosofi Kopi', genre: 'Drama', tahun: 2015, ditonton: false },
  { id: 3, judul: 'Pengabdi Setan', genre: 'Horor', tahun: 2017, ditonton: false },
];

// globalThis agar data tidak ter-reset saat Hot Reload
if (!globalThis.daftarFilmStore) {
  globalThis.daftarFilmStore = [...dataAwal];
}

export function getSemuaFilm() {
  return globalThis.daftarFilmStore;
}

export function setSemuaFilm(daftarBaru) {
  globalThis.daftarFilmStore = daftarBaru;
}
