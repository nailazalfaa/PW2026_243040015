import { useEffect, useState } from 'react'
import Kartu from './component/Kartu'
import Penghitung from './component/Penghitung'
import FormTugas from './component/FormTugas'
import ItemTugas, { type Tugas } from './component/ItemTugas'
import './App.css'

function App() {
  const [daftarTugas, setDaftarTugas] = useState<Tugas[]>(() => {
    const dataTersimpan = localStorage.getItem('daftar-tugas')
    if (dataTersimpan) return JSON.parse(dataTersimpan)

    return [
      { id: 1, judul: 'Install Node.js dan Vite', selesai: true },
      { id: 2, judul: 'Pelajari useState', selesai: false },
    ]
  })

  useEffect(() => {
    console.log('Aplikasi Daftar Tugas siap digunakan!')
  }, [])

  useEffect(() => {
    const sisa = daftarTugas.filter((tugas) => !tugas.selesai).length
    document.title = `(${sisa}) pertemuan2`
  }, [daftarTugas])

  useEffect(() => {
    localStorage.setItem('daftar-tugas', JSON.stringify(daftarTugas))
  }, [daftarTugas])

  function tambahTugas(judul: string) {
    const tugasBaru = { id: Date.now(), judul, selesai: false }
    setDaftarTugas([...daftarTugas, tugasBaru])
  }

  function ubahStatus(id: number) {
    const daftarBaru = daftarTugas.map((tugas) =>
      tugas.id === id ? { ...tugas, selesai: !tugas.selesai } : tugas,
    )
    setDaftarTugas(daftarBaru)
  }

  function hapusTugas(id: number) {
    setDaftarTugas(daftarTugas.filter((tugas) => tugas.id !== id))
  }

  const jumlahSelesai = daftarTugas.filter((tugas) => tugas.selesai).length

  return (
    <main
      className="wadah"
      style={{
        boxSizing: 'border-box',
        minHeight: '100vh',
        maxWidth: '900px',
        margin: '0 auto',
        padding: 'clamp(24px, 6vw, 56px) 20px',
        color: '#831843',
        background: 'linear-gradient(145deg, #fff7fb 0%, #fce7f3 55%, #fdf2f8 100%)',
        fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
      }}
    >
      <header style={{ marginBottom: '28px' }}>
        <p
          style={{
            display: 'inline-block',
            margin: '0 0 12px',
            padding: '6px 12px',
            borderRadius: '999px',
            background: '#fce7f3',
            color: '#be185d',
            fontSize: '0.78rem',
            fontWeight: 700,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
          }}
        >
          Laboratorium Informatika
        </p>
        <h1 className="judul" style={{ margin: '0 0 8px', color: '#9d174d', fontFamily: 'Georgia, "Times New Roman", serif', fontSize: 'clamp(2rem, 5vw, 2.8rem)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.15 }}>
          Daftar Tugas Praktikum
        </h1>
        <p className="subjudul" style={{ margin: 0, color: '#9d647b', fontSize: '1rem' }}>
          Modul 2 <span aria-hidden="true">·</span> React Lanjutan
        </p>
      </header>
      <div style={{ display: 'grid', gap: '20px' }}>
        <Penghitung />
        <Kartu judul="Tambah Tugas Baru">
          <FormTugas onTambah={tambahTugas} />
        </Kartu>
        <Kartu judul="Daftar Tugas">
          <p className="ringkasan" aria-live="polite">
            {jumlahSelesai} dari {daftarTugas.length} tugas selesai
          </p>
          {daftarTugas.length === 0 ? (
            <p className="kosong">Belum ada tugas. Yuk tambahkan tugas pertamamu!</p>
          ) : (
            <ul className="daftar">
              {daftarTugas.map((tugas) => (
                <ItemTugas key={tugas.id} tugas={tugas} onUbahStatus={ubahStatus} onHapus={hapusTugas} />
              ))}
            </ul>
          )}
        </Kartu>
      </div>
    </main>
  )
}

export default App
