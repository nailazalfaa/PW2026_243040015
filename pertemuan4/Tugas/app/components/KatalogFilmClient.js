'use client';

import { useEffect, useState } from 'react';

const GENRE_LIST = ['Semua', 'Drama', 'Horor', 'Komedi', 'Aksi'];

export default function KatalogFilmClient() {
  const [daftarFilm, setDaftarFilm] = useState([]);
  const [cari, setCari] = useState('');
  const [filterGenre, setFilterGenre] = useState('Semua');
  const [judul, setJudul] = useState('');
  const [genre, setGenre] = useState('Drama');
  const [tahun, setTahun] = useState('');
  const [loading, setLoading] = useState(true);
  const [pesanError, setPesanError] = useState('');

  async function muatFilm(kata = cari, gen = filterGenre) {
    setLoading(true);
    setPesanError('');
    try {
      const params = new URLSearchParams();
      if (kata.trim()) params.set('cari', kata.trim());
      if (gen !== 'Semua') params.set('genre', gen);

      const res = await fetch(`/api/film?${params.toString()}`);
      if (!res.ok) throw new Error('Gagal memuat daftar film.');
      const json = await res.json();
      setDaftarFilm(json.data);
    } catch (err) {
      setPesanError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    async function ambilAwal() {
      try {
        const res = await fetch('/api/film');
        if (!res.ok) throw new Error('Gagal memuat daftar film.');
        const json = await res.json();
        setDaftarFilm(json.data);
      } catch (err) {
        setPesanError(err.message);
      } finally {
        setLoading(false);
      }
    }
    ambilAwal();
  }, []);

  async function handleTambah(e) {
    e.preventDefault();
    setPesanError('');

    const res = await fetch('/api/film', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ judul, genre, tahun: Number(tahun) }),
    });
    const json = await res.json();

    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal menambahkan film.');
      return;
    }

    setJudul('');
    setTahun('');
    muatFilm(cari, filterGenre);
  }

  async function handleToggleDitonton(film) {
    const res = await fetch(`/api/film/${film.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ditonton: !film.ditonton }),
    });
    if (!res.ok) {
      const json = await res.json();
      setPesanError(json.pesan || 'Gagal mengubah status.');
      return;
    }
    muatFilm(cari, filterGenre);
  }

  async function handleHapus(id) {
    const res = await fetch(`/api/film/${id}`, { method: 'DELETE' });
    if (!res.ok) {
      const json = await res.json();
      setPesanError(json.pesan || 'Gagal menghapus film.');
      return;
    }
    muatFilm(cari, filterGenre);
  }

  const totalDitonton = daftarFilm.filter((f) => f.ditonton).length;

  return (
    <div className="space-y-6">
      {/* Ringkasan */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Katalog Film FilmKampus</h1>
          <p className="text-sm text-slate-600">
            Kelola daftar tontonan melalui Route Handler /api/film.
          </p>
        </div>
        <div className="flex gap-3">
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-center">
            <div className="text-lg font-bold text-slate-900">{daftarFilm.length}</div>
            <div className="text-[11px] font-semibold text-slate-500">TOTAL FILM</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-center">
            <div className="text-lg font-bold text-slate-900">{totalDitonton}</div>
            <div className="text-[11px] font-semibold text-slate-500">DITONTON</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-center">
            <div className="text-lg font-bold text-slate-900">{daftarFilm.length - totalDitonton}</div>
            <div className="text-[11px] font-semibold text-slate-500">BELUM</div>
          </div>
        </div>
      </div>

      {/* Form Tambah Film */}
      <form onSubmit={handleTambah} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
        <h2 className="text-sm font-bold text-slate-900">Tambah Film Baru (POST /api/film)</h2>
        <div className="grid gap-3 md:grid-cols-4">
          <input
            type="text"
            placeholder="Judul film"
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm"
          />
          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm"
          >
            {GENRE_LIST.filter((g) => g !== 'Semua').map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Tahun rilis"
            value={tahun}
            onChange={(e) => setTahun(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            + Simpan Film
          </button>
        </div>
      </form>

      {/* Pencarian & Filter Genre */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 gap-2">
          <input
            type="text"
            placeholder="Cari judul film..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <button
            onClick={() => muatFilm(cari, filterGenre)}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
          >
            Cari
          </button>
        </div>
        <div className="flex gap-1.5">
          {GENRE_LIST.map((g) => (
            <button
              key={g}
              onClick={() => { setFilterGenre(g); muatFilm(cari, g); }}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold border ${
                filterGenre === g
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-300'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {pesanError && (
        <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {pesanError}
        </p>
      )}

      {/* Daftar Kartu Film */}
      {loading ? (
        <p className="text-sm text-slate-500">Memuat data dari /api/film...</p>
      ) : daftarFilm.length === 0 ? (
        <p className="text-sm text-slate-500">Tidak ada film yang cocok.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {daftarFilm.map((film) => (
            <div key={film.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-slate-500">{film.genre}</span>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    film.ditonton ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {film.ditonton ? 'Sudah Ditonton' : 'Belum Ditonton'}
                  </span>
                </div>
                <h3 className="mt-1 text-base font-bold text-slate-900">{film.judul}</h3>
                <p className="text-sm font-semibold text-slate-700">Rilis {film.tahun}</p>
              </div>
              <div className="flex gap-2 border-t border-slate-100 pt-3">
                <button
                  onClick={() => handleToggleDitonton(film)}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  {film.ditonton ? 'Tandai Belum (PATCH)' : 'Tandai Ditonton (PATCH)'}
                </button>
                <button
                  onClick={() => handleHapus(film.id)}
                  className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                >
                  Hapus (DELETE)
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
