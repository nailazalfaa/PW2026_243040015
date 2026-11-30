// components/TombolGabung.tsx
'use client';

import { useState } from 'react';

type TombolGabungProps = {
  namaUkm: string;
  anggotaAwal: number;
  tutup: boolean;
};

export default function TombolGabung({ namaUkm, anggotaAwal, tutup }: TombolGabungProps) {
  const [bergabung, setBergabung] = useState<boolean>(false);
  const [jumlahAnggota, setJumlahAnggota] = useState<number>(anggotaAwal);

  function handleKlik() {
    if (bergabung) {
      setBergabung(false);
      setJumlahAnggota((prev) => prev - 1);
    } else {
      setBergabung(true);
      setJumlahAnggota((prev) => prev + 1);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      <button
        type="button"
        onClick={handleKlik}
        disabled={tutup}
        className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 ${
          bergabung
            ? 'cursor-pointer bg-pink-600 text-white hover:bg-pink-700'
            : 'cursor-pointer border border-pink-600 text-pink-700 hover:bg-pink-600 hover:text-white'
        }`}
      >
        {tutup
          ? 'Pendaftaran Ditutup'
          : bergabung
            ? '✓ Terdaftar (klik untuk batal)'
            : '+ Daftar Jadi Anggota'}
      </button>
      <span className="text-sm text-slate-600">
        <strong>{jumlahAnggota}</strong> anggota tergabung di {namaUkm}
      </span>
    </div>
  );
}
