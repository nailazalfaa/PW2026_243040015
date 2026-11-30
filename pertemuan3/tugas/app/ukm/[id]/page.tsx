// app/ukm/[id]/page.tsx  (Dynamic Route)
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { daftarUkm } from '@/data/ukm';
import TombolGabung from '@/components/TombolGabung';

export function generateStaticParams() {
  return daftarUkm.map((ukm) => ({ id: ukm.id }));
}

export default async function DetailUkmPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ukm = daftarUkm.find((item) => item.id === id);

  if (!ukm) {
    notFound();
  }

  const tutup = ukm.status !== 'Buka Pendaftaran';

  return (
    <div className="space-y-6">
      <Link
        href="/ukm"
        className="inline-block text-sm font-medium text-pink-700 hover:text-pink-900 hover:underline"
      >
        &larr; Kembali ke Daftar UKM
      </Link>

      <article className="rounded-2xl border border-pink-200 bg-pink-50 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-pink-100 text-4xl">
            {ukm.ikon}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-800">
                {ukm.kategori}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  tutup
                    ? 'bg-pink-200 text-pink-950'
                    : 'bg-pink-500 text-white'
                }`}
              >
                {ukm.status}
              </span>
            </div>
            <h1 className="mt-2 text-2xl font-bold text-pink-950">{ukm.nama}</h1>
          </div>
        </div>

        <p className="mt-6 leading-relaxed text-pink-900">{ukm.ringkasan}</p>

        <dl className="mt-5 grid gap-3 rounded-lg bg-pink-100 p-4 text-sm text-pink-800 sm:grid-cols-2">
          <div>
            <dt className="font-semibold text-pink-950">Jadwal Latihan</dt>
            <dd>{ukm.jadwal}</dd>
          </div>
          <div>
            <dt className="font-semibold text-pink-950">Lokasi</dt>
            <dd>{ukm.lokasi}</dd>
          </div>
        </dl>

        <div className="mt-5">
          <h2 className="text-sm font-semibold text-pink-950">Kegiatan Utama</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-pink-800">
            {ukm.kegiatan.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="mt-6 border-t border-slate-100 pt-6">
          <TombolGabung
            namaUkm={ukm.nama}
            anggotaAwal={ukm.anggota}
            tutup={tutup}
          />
        </div>
      </article>
    </div>
  );
}
