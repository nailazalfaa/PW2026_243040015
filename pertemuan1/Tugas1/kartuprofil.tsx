// src/kartuprofil.tsx
// Komponen kartu identitas mahasiswa (menerima data lewat props)

// Bentuk "paket data" (props) yang boleh dikirim ke komponen ini
type KartuProfilProps = {
  nama: string
  npm: string
  kelas: string
  status: string // contoh: 'Aktif' atau 'Cuti'
  fotoUrl?: string // tanda ? artinya boleh tidak diisi
}

// Foto cadangan (gambar SVG sederhana) kalau fotoUrl tidak diisi.
// Dibuat sendiri supaya tidak bergantung pada situs luar.
const fotoCadangan =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80">
      <rect width="80" height="80" fill="#DB2777"/>
       <circle cx="40" cy="30" r="14" fill="#ffffff"/>
       <rect x="14" y="50" width="52" height="30" rx="14" fill="#ffffff"/>
     </svg>`,
  )

// Destructuring: { nama, npm, ... } langsung mengambil isi props
function KartuProfil({ nama, npm, kelas, status, fotoUrl }: KartuProfilProps) {
  return (
    <div
      style={{
        border: '1px solid #F3C4D8',
        borderRadius: '10px',
        padding: '20px',
        backgroundColor: '#FFF7FA',
        boxShadow: '0 4px 6px -1px rgba(219, 39, 119, 0.15)',
        maxWidth: '450px',
        marginBottom: '20px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <img
          src={fotoUrl || fotoCadangan}
          alt={`Foto ${nama}`}
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            objectFit: 'cover',
          }}
        />
        <div>
          <h3 style={{ margin: '0 0 4px 0', color: '#BE185D' }}>{nama}</h3>
          <p style={{ margin: '2px 0', fontSize: '14px', color: '#555' }}>
            NPM: <strong>{npm}</strong>
          </p>
          <p style={{ margin: '2px 0', fontSize: '14px', color: '#555' }}>
            Kelas: {kelas}
          </p>
        </div>
      </div>

      <div
        style={{
          marginTop: '16px',
          borderTop: '1px solid #F3C4D8',
          paddingTop: '10px',
        }}
      >
        <span
          style={{
            padding: '4px 10px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: 'bold',
            // Warna badge berubah tergantung nilai status
            backgroundColor: status === 'Aktif' ? '#FCE7F3' : '#FBCFE8',
            color: status === 'Aktif' ? '#9D174D' : '#831843',
          }}
        >
          Status Akademik: {status}
        </span>
      </div>
    </div>
  )
}

export default KartuProfil
