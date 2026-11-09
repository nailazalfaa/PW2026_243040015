export type Transaksi = {
  id: number
  keterangan: string
  nominal: number
  jenis: 'Pemasukan' | 'Pengeluaran'
}

export const formatRupiah = (angka: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(angka)
