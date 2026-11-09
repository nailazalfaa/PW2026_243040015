// src/RingkasanSaldo.tsx
// Komponen tampilan murni: menerima angka hasil hitung dari App

import { formatRupiah } from './types'

type RingkasanSaldoProps = {
  totalMasuk: number
  totalKeluar: number
  saldo: number
}

function RingkasanSaldo({
  totalMasuk,
  totalKeluar,
  saldo,
}: RingkasanSaldoProps) {
  return (
    <div>
      <div className="saldo">
        <span>Total Saldo</span>
        <strong className={saldo >= 0 ? 'hijau' : 'merah'}>
          {formatRupiah(saldo)}
        </strong>
      </div>

      <div className="baris-ringkas">
        <span className="hijau">
          Pemasukan: {formatRupiah(totalMasuk)}
        </span>

        <span className="merah">
          Pengeluaran: {formatRupiah(totalKeluar)}
        </span>
      </div>
    </div>
  )
}

export default RingkasanSaldo
