// src/FormTransaksi.tsx
// Formulir terkendali: semua input terhubung ke state lokal
import { useState } from 'react'
import type { SubmitEvent } from 'react'

type Jenis = 'Pemasukan' | 'Pengeluaran'

type FormTransaksiProps = {
  onTambah: (keterangan: string, nominal: number, jenis: Jenis) => void
}

function FormTransaksi({ onTambah }: FormTransaksiProps) {
  const [keterangan, setKeterangan] = useState('')
  const [nominal, setNominal] = useState('') // teks dari input
  const [jenis, setJenis] = useState<Jenis>('Pemasukan')

  // Validasi: dihitung dari state, bukan disimpan sebagai state baru
  const angka = Number(nominal) // "5000" -> 5000 supaya bisa dijumlahkan
  const keteranganPanjang = keterangan.length > 40
  const nominalTidakValid = nominal !== '' && (isNaN(angka) || angka <= 0)
  const tidakValid =
    keterangan.trim() === '' || nominal === '' || nominalTidakValid || keteranganPanjang

  const tanganiKirim = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault() // cegah halaman reload
    if (tidakValid) return
    onTambah(keterangan.trim(), angka, jenis) // "melapor" ke App
    setKeterangan('')
    setNominal('')
    setJenis('Pemasukan')
  }

  return (
    <form onSubmit={tanganiKirim}>
      <div className="kolom">
        <input
          className="input"
          type="text"
          placeholder="Keterangan (contoh: Uang saku)"
          value={keterangan}
          onChange={(e) => setKeterangan(e.target.value)}
        />
        <input
          className="input"
          type="number"
          placeholder="Nominal (Rp)"
          value={nominal}
          onChange={(e) => setNominal(e.target.value)}
        />
        <select
          className="input"
          value={jenis}
          onChange={(e) => setJenis(e.target.value as Jenis)}
        >
          <option value="Pemasukan">Pemasukan</option>
          <option value="Pengeluaran">Pengeluaran</option>
        </select>
        <button className="tombol" type="submit" disabled={tidakValid}>
          Tambah Transaksi
        </button>
      </div>
      {keteranganPanjang && <p className="galat">Keterangan maksimal 40 karakter.</p>}
      {nominalTidakValid && <p className="galat">Nominal harus berupa angka lebih dari 0.</p>}
    </form>
  )
}

export default FormTransaksi
