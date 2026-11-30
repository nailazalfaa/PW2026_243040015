// app/not-found.tsx
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="rounded-2xl border border-pink-200 bg-pink-50 p-10 text-center">
      <p className="text-4xl font-bold text-pink-900">404</p>
      <h1 className="mt-3 text-xl font-bold text-pink-900">
        Halaman atau UKM Tidak Ditemukan
      </h1>
      <p className="mt-2 text-sm text-pink-700">
        Maaf, alamat yang kamu buka tidak tersedia atau UKM yang dicari tidak
        terdaftar di direktori.
      </p>
      <Link
        href="/ukm"
        className="mt-6 inline-block rounded-lg bg-pink-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-pink-700"
      >
        Kembali ke Daftar UKM
      </Link>
    </div>
  );
}
