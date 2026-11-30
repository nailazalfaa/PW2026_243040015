// app/tentang/page.tsx  (halaman statis 2: Tentang)
import Link from 'next/link';

export default function TentangPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-pink-700">Tentang UKM Hub</h1>
        <p className="mt-2 text-pink-900/70">
          UKM Hub adalah direktori sederhana yang membantu mahasiswa baru maupun
          lama menemukan Unit Kegiatan Mahasiswa sesuai minat. Semua data pada
          aplikasi ini bersifat lokal (data contoh) dan dibuat untuk keperluan
          praktikum.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-pink-200 bg-pink-50 p-5">
          <h2 className="font-semibold text-pink-900">Teknologi</h2>
          <p className="mt-2 text-sm text-pink-900/70">
            Robotika dan Pemrograman untuk yang suka membangun solusi.
          </p>
        </div>
        <div className="rounded-xl border border-pink-200 bg-pink-50 p-5">
          <h2 className="font-semibold text-pink-900">Seni</h2>
          <p className="mt-2 text-sm text-pink-900/70">
            Paduan Suara dan Fotografi untuk menyalurkan kreativitas.
          </p>
        </div>
        <div className="rounded-xl border border-pink-200 bg-pink-50 p-5">
          <h2 className="font-semibold text-pink-900">Olahraga</h2>
          <p className="mt-2 text-sm text-pink-900/70">
            Futsal dan Pecinta Alam untuk menjaga kebugaran dan kebersamaan.
          </p>
        </div>
      </div>

      <Link
        href="/ukm"
        className="inline-block rounded-lg bg-pink-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-pink-700"
      >
        Jelajahi Daftar UKM
      </Link>
    </div>
  );
}
