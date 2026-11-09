// src/App.tsx
// Komponen induk: menyimpan SATU state (daftar transaksi) + semua fungsi pengubahnya
import { useState, useEffect } from 'react'
// @ts-ignore CSS is loaded by the bundler, not TypeScript.
import './App.css'
import Kartu from './Kartu'
import FormTransaksi from './FormTransaksi'
import RingkasanSaldo from './RingkasanSaldo'
import type { Transaksi } from './types'

type Jenis = 'Pemasukan' | 'Pengeluaran'

const KUNCI = 'catatan-keuangan'
const formatRupiah = (nominal: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(nominal)

function App() {
  // State dibaca dari localStorage lebih dulu (lazy initializer: hanya jalan sekali)
  const [daftarTransaksi, setDaftarTransaksi] = useState<Transaksi[]>(() => {
    try {
      const tersimpan = localStorage.getItem(KUNCI)
      return tersimpan ? (JSON.parse(tersimpan) as Transaksi[]) : []
    } catch {
      return [] // data rusak -> mulai dari kosong
    }
  })

  // useEffect: sinkronkan state ke localStorage setiap daftarTransaksi berubah
  useEffect(() => {
    localStorage.setItem(KUNCI, JSON.stringify(daftarTransaksi))
  }, [daftarTransaksi])

  // Menambah: array BARU berisi data lama + data baru (immutable)
  const tambahTransaksi = (keterangan: string, nominal: number, jenis: Jenis) => {
    const baru: Transaksi = { id: Date.now(), keterangan, nominal, jenis }
    setDaftarTransaksi((current) => [...current, baru])
  }

  // Menghapus: ambil semua transaksi KECUALI yang id-nya sama
  const hapusTransaksi = (id: number) => {
    setDaftarTransaksi((current) => current.filter((t) => t.id !== id))
  }

  // Nilai turunan: dihitung dari state, tidak disimpan sebagai state baru
  const totalMasuk = daftarTransaksi
    .filter((t) => t.jenis === 'Pemasukan')
    .reduce((jumlah, t) => jumlah + t.nominal, 0)
  const totalKeluar = daftarTransaksi
    .filter((t) => t.jenis === 'Pengeluaran')
    .reduce((jumlah, t) => jumlah + t.nominal, 0)
  const saldo = totalMasuk - totalKeluar

  return (
    <div
      className="wadah"
      style={{
        minHeight: '100vh',
        boxSizing: 'border-box',
        padding: '48px 20px',
        background: 'radial-gradient(circle at top, #fff7f8 0%, #ffe4e6 28%, #f9d7dd 100%)',
        color: '#3f1720',
      }}
    >
      <header
        style={{
          position: 'relative',
          overflow: 'hidden',
          maxWidth: 860,
          margin: '0 auto 30px',
          padding: '30px 32px 28px',
          borderRadius: 24,
          background: 'linear-gradient(120deg, #7f1d1d 0%, #be123c 38%, #f43f5e 100%)',
          color: '#fff',
          boxShadow: '0 18px 40px rgba(190, 18, 60, 0.22)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -28,
            right: -18,
            width: 180,
            height: 180,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.11)',
            filter: 'blur(2px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -50,
            left: -20,
            width: 180,
            height: 180,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.08)',
            filter: 'blur(4px)',
          }}
        />

        <p
          style={{
            position: 'relative',
            display: 'inline-block',
            margin: '0 0 14px',
            padding: '7px 14px',
            border: '1px solid rgba(255, 255, 255, 0.35)',
            borderRadius: 999,
            background: 'rgba(255, 255, 255, 0.14)',
            color: '#fff1f2',
            fontSize: '0.72rem',
            fontWeight: 800,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          Atur uang, raih tujuan
        </p>
        <h1 className="judul" style={{ position: 'relative', margin: 0, fontSize: 'clamp(1.8rem, 4vw, 2.9rem)' }}>
          <span
            style={{
              display: 'block',
              fontFamily: "'Arial Rounded MT Bold', 'Trebuchet MS', sans-serif",
              fontSize: 'clamp(1.5rem, 3.5vw, 2.2rem)',
              fontWeight: 900,
              color: '#ffe4e6',
              letterSpacing: '-0.055em',
              lineHeight: 1.06,
              textShadow: '0 5px 18px rgba(90, 8, 34, 0.2)',
            }}
          >
            Catatan Keuangan Mini
          </span>
        </h1>
        <p className="subjudul" style={{ position: 'relative', margin: '10px 0 0', color: '#ffe4e6', fontSize: '0.98rem' }}>
          Praktikum Web - Tugas Modul 2: React Lanjutan
        </p>
      </header>

      <main style={{ maxWidth: 860, margin: '0 auto', display: 'grid', gap: 22 }}>
        <section
          style={{
            padding: 24,
            border: '1px solid rgba(253, 164, 175, 0.7)',
            borderRadius: 22,
            background: 'rgba(255, 255, 255, 0.8)',
            backdropFilter: 'blur(8px)',
            boxShadow: '0 12px 28px rgba(136, 19, 55, 0.08)',
          }}
        >
          <Kartu judul="Ringkasan Saldo">
            <RingkasanSaldo totalMasuk={totalMasuk} totalKeluar={totalKeluar} saldo={saldo} />
          </Kartu>
        </section>

        <section
          style={{
            padding: 24,
            border: '1px solid rgba(253, 164, 175, 0.7)',
            borderRadius: 22,
            background: 'rgba(255, 255, 255, 0.8)',
            backdropFilter: 'blur(8px)',
            boxShadow: '0 12px 28px rgba(136, 19, 55, 0.08)',
          }}
        >
          <Kartu judul="Tambah Transaksi">
            <FormTransaksi onTambah={tambahTransaksi} />
          </Kartu>
        </section>

        <section
          style={{
            padding: 24,
            border: '1px solid rgba(253, 164, 175, 0.7)',
            borderRadius: 22,
            background: 'rgba(255, 255, 255, 0.8)',
            backdropFilter: 'blur(8px)',
            boxShadow: '0 12px 28px rgba(136, 19, 55, 0.08)',
          }}
        >
          <Kartu judul="Daftar Transaksi">
            {daftarTransaksi.length === 0 ? (
              <p
                className="kosong"
                style={{
                  margin: 0,
                  padding: '18px 16px',
                  borderRadius: 16,
                  background: '#fff1f2',
                  border: '1px dashed #fda4af',
                  color: '#9f1239',
                  fontWeight: 600,
                  textAlign: 'center',
                }}
              >
                Belum ada transaksi. Yuk catat transaksi pertamamu!
              </p>
            ) : (
              <ul className="daftar" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 12 }}>
                {daftarTransaksi.map((t) => {
                  const warnaLabel =
                    t.jenis === 'Pemasukan'
                      ? { background: '#dcfce7', color: '#166534', border: '1px solid #bbf7d0' }
                      : { background: '#ffe4e6', color: '#9f1239', border: '1px solid #fecdd3' }

                  return (
                    <li
                      key={t.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 16,
                        padding: '16px 14px',
                        borderRadius: 16,
                        border: '1px solid #ffe4e6',
                        background: t.jenis === 'Pemasukan' ? 'rgba(34,197,94,0.04)' : 'rgba(244,63,94,0.04)',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                          <strong style={{ fontSize: '1rem', color: '#31111b' }}>{t.keterangan}</strong>
                          <span
                            style={{
                              ...warnaLabel,
                              display: 'inline-block',
                              padding: '4px 8px',
                              borderRadius: 999,
                              fontSize: '0.72rem',
                              fontWeight: 700,
                              letterSpacing: '0.04em',
                            }}
                          >
                            {t.jenis}
                          </span>
                        </div>
                        <div style={{ marginTop: 6, color: '#881337', fontSize: '0.95rem', fontWeight: 700 }}>
                          {formatRupiah(t.nominal)}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => hapusTransaksi(t.id)}
                        aria-label={`Hapus transaksi ${t.keterangan}`}
                        style={{
                          border: 'none',
                          borderRadius: 12,
                          padding: '10px 14px',
                          background: 'linear-gradient(135deg, #fb7185, #e11d48)',
                          color: '#fff',
                          fontWeight: 700,
                          cursor: 'pointer',
                          boxShadow: '0 8px 16px rgba(225, 29, 72, 0.18)',
                          transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                        }}
                      >
                        Hapus
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
          </Kartu>
        </section>
      </main>
    </div>
  )
}

export default App
