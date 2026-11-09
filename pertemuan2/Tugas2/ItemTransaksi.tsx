
// src/ItemTransaksi.tsx
// Satu baris transaksi: warna nominal mengikuti jenis,
// tombol hapus melapor ke induk

import type { Transaksi } from './types'
import { formatRupiah } from './types'

type ItemTransaksiProps = {
  transaksi: Transaksi
  onHapus: (id: number) => void
}

function ItemTransaksi({ transaksi, onHapus }: ItemTransaksiProps) {
  const pemasukan = transaksi.jenis === 'Pemasukan'

  return (
    <li className="item">
      <div className="info">
        <strong>{transaksi.keterangan}</strong>
        <small>{transaksi.jenis}</small>
      </div>

      <span className={pemasukan ? 'nominal hijau' : 'nominal merah'}>
        {pemasukan ? '+' : '-'} {formatRupiah(transaksi.nominal)}
      </span>

      <button
        className="tombol tombol-merah tombol-kecil"
        onClick={() => onHapus(transaksi.id)}
      >
        Hapus
      </button>
    </li>
  )
}

export default ItemTransaksi
