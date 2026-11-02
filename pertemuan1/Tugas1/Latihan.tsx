// src/Latihan.tsx
// Latihan di kelas (Latihan 1 + Latihan 2 + uji event). Terpisah dari tugas portofolio.
// Cara melihatnya: sementara di main.tsx ganti <App /> menjadi <Latihan />.
import KartuProfil from './kartuprofil'
import BadgeSkill from './BadgeSkill'
import ItemMatkul from './ItemMatkul'

const daftarPraktikum = [
  { id: 101, kode: 'IF211', nama: 'Pemrograman Web (React & Laravel)', sks: 3, hari: 'Senin' },
  { id: 102, kode: 'IF212', nama: 'Sistem Basis Data (PostgreSQL)', sks: 3, hari: 'Rabu' },
  { id: 103, kode: 'IF213', nama: 'Rekayasa Perangkat Lunak Terapan', sks: 3, hari: 'Kamis' },
  { id: 104, kode: 'IF214', nama: 'Arsitektur Sistem Terdistribusi', sks: 2, hari: 'Jumat' },
]

function Latihan() {
  const notifikasiSapaan = () => {
    alert('Selamat datang di Modul 1! Anda berhasil menguasai fondasi arsitektur React JS.')
  }

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 24px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ color: '#1B365D', textAlign: 'center' }}>Praktikum Pemrograman Web</h1>

      <h2>Profil Mahasiswa Praktikan</h2>
      <KartuProfil nama="Naila Zalfa Winarti" npm="243040015" kelas="Teknik Informatika" status="Aktif" />
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '24px' }}>
        <BadgeSkill namaSkill="React JS" level="Pemula" />
        <BadgeSkill namaSkill="JavaScript" level="Menengah" />
        <BadgeSkill namaSkill="HTML & CSS" level="Mahir" />
      </div>

      <h2>Daftar Rencana Praktikum Semester</h2>
      <div style={{ display: 'grid', gap: '12px' }}>
        {daftarPraktikum.map(({ id, ...props }) => (
          <ItemMatkul key={id} {...props} />
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <button onClick={notifikasiSapaan}>Uji Interaktivitas Event (Klik Disini)</button>
      </div>
    </div>
  )
}

export default Latihan
