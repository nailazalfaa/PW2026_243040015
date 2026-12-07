import Link from 'next/link';

// Server Component: mengambil data dari API publik gratis TVMaze (tanpa API Key)
export default async function HalamanPopuler() {
  const res = await fetch('https://api.tvmaze.com/shows?page=0', {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Gagal mengambil data dari API publik TVMaze.');
  }

  const semua = await res.json();

  // Ambil 8 serial dengan rating tertinggi dari halaman pertama
  const populer = semua
    .filter((s) => s.rating && s.rating.average)
    .sort((a, b) => b.rating.average - a.rating.average)
    .slice(0, 8);

  return (
    <section className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Serial Populer (API Publik TVMaze)</h1>
          <p className="text-sm text-slate-600">
            Data diambil di Server Component dari api.tvmaze.com/shows.
          </p>
        </div>
        <Link href="/" className="text-sm font-semibold underline text-slate-800">
          Kembali ke Katalog Film
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {populer.map((s) => (
          <article key={s.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>{(s.genres && s.genres.join(', ')) || 'Tanpa genre'}</span>
              <span>Rating: {s.rating.average}</span>
            </div>
            <h2 className="mt-1 text-base font-bold text-slate-900">{s.name}</h2>
            <p className="mt-2 text-xs text-slate-600">
              Tayang perdana: {s.premiered || '-'} | Status: {s.status} | Bahasa: {s.language || '-'}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
