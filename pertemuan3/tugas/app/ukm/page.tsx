// app/ukm/page.tsx
import { daftarUkm, daftarKategoriUkm } from '@/data/ukm';
import FilterUkm from '@/components/FilterUkm';

export default function DaftarUkmPage() {
  return (
    <div className="rounded-xl bg-pink-50 p-6">
      <h1 className="text-2xl font-bold text-pink-700">Daftar UKM</h1>
      <p className="mt-1 text-sm text-pink-600">
        Saring berdasarkan kategori, lalu buka detail untuk melihat jadwal dan lokasi.
      </p>

      <FilterUkm daftarUkm={daftarUkm} daftarKategori={daftarKategoriUkm} />
    </div>
  );
}
