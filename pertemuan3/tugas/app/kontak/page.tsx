// app/kontak/page.tsx  (halaman statis 3: Kontak)
import Link from 'next/link';

export default function KontakPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-pink-900">Kontak Kemahasiswaan</h1>
        <p className="mt-2 text-pink-700">
          Pertanyaan seputar pendaftaran, jadwal, atau pembentukan UKM baru dapat
          disampaikan ke bagian kemahasiswaan.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-pink-200 bg-pink-50 p-5">
          <h2 className="font-semibold text-pink-900">Jam Layanan</h2>
          <ul className="mt-2 space-y-1 text-sm text-pink-700">
            <li>Senin - Jumat: 08.00 - 16.00 WIB</li>
            <li>Sabtu &amp; Minggu: Tutup</li>
          </ul>
        </div>
        <div className="rounded-xl border border-pink-200 bg-pink-50 p-5">
          <h2 className="font-semibold text-pink-900">Hubungi Kami</h2>
          <ul className="mt-2 space-y-1 text-sm text-pink-700">
            <li>Email: kemahasiswaan@ukmhub.example</li>
            <li>Telepon: (022) 555-0147</li>
            <li>Lokasi: Gedung Kemahasiswaan, Lantai 1</li>
          </ul>
        </div>
      </div>

      <Link
        href="/ukm"
        className="inline-block rounded-lg bg-pink-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-pink-700"
      >
        Kembali ke Daftar UKM
      </Link>
    </div>
  );
}
