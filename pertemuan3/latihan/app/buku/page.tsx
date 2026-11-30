// app/buku/page.tsx
import { daftarBuku } from '@/data/buku';
import FilterBuku from '@/components/FilterBuku';

export default function KatalogBukuPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Katalog Buku</h1>
      <p className="mt-1 text-sm text-slate-600">
        Pilih kategori untuk menyaring koleksi, lalu buka salah satu buku untuk
        melihat ringkasan dan lokasi raknya.
      </p>

      {/* Halaman ini tetap Server Component; hanya FilterBuku yang Client Component */}
      <FilterBuku daftarBuku={daftarBuku} />
    </div>
  );
}
