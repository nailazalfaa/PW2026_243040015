// components/FilterUkm.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Ukm } from '@/data/ukm';

type FilterUkmProps = {
  daftarUkm: Ukm[];
  daftarKategori: string[];
};

export default function FilterUkm({ daftarUkm, daftarKategori }: FilterUkmProps) {
  const [kategoriAktif, setKategoriAktif] = useState<string>('Semua');

  const ukmTampil =
    kategoriAktif === 'Semua'
      ? daftarUkm
      : daftarUkm.filter((ukm) => ukm.kategori === kategoriAktif);

  return (
    <div>
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter kategori UKM">
        {daftarKategori.map((kategori) => {
          const aktif = kategori === kategoriAktif;
          return (
            <button
              key={kategori}
              type="button"
              onClick={() => setKategoriAktif(kategori)}
              aria-pressed={aktif}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                aktif
                  ? 'border-pink-600 bg-pink-600 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-slate-500'
              }`}
            >
              {kategori}
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-sm text-slate-500">
        Menampilkan {ukmTampil.length} dari {daftarUkm.length} UKM
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ukmTampil.map((ukm) => (
          <div
            key={ukm.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-400"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-50 text-2xl">
                  {ukm.ikon}
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    ukm.status === 'Buka Pendaftaran'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {ukm.status}
                </span>
              </div>
              <h2 className="mt-4 text-lg font-semibold text-slate-900">
                {ukm.nama}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                {ukm.anggota} anggota
              </p>
              <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                {ukm.ringkasan}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-xs font-medium text-slate-500">
                {ukm.kategori}
              </span>
              <Link
                href={`/ukm/${ukm.id}`}
                className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-700"
              >
                Lihat Detail
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
