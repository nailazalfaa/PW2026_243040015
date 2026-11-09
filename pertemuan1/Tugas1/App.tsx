// src/App.tsx
// TUGAS 3 - Showcase Portofolio Mini
// Halaman portofolio: perkenalan, keahlian, minimal 4 kartu proyek, dan kontak.
import KartuProfil from './kartuprofil'
import BadgeSkill from './BadgeSkill'
import KartuProyek from './KartuProyek'

// ---------- DATA (disimpan di array, lalu ditampilkan dengan .map()) ----------

// Daftar keahlian
const daftarSkill = [
  { id: 1, namaSkill: 'HTML & CSS', level: 'Mahir' },
  { id: 2, namaSkill: 'JavaScript', level: 'Menengah' },
  { id: 3, namaSkill: 'React JS', level: 'Pemula' },
  { id: 4, namaSkill: 'TypeScript', level: 'Pemula' },
] as const // "as const" supaya level dibaca TypeScript sebagai pilihan pasti

// Daftar proyek (minimal 4).
// CONTOH ISI: ganti dengan proyek dan link GitHub milikmu sendiri.
const daftarProyek = [
  {
    id: 1,
    judul: 'Kartu Profil Mahasiswa',
    deskripsi: 'Komponen React yang menampilkan identitas mahasiswa lengkap dengan status akademik.',
    tags: ['React', 'TypeScript', 'Props'],
    repoUrl: 'https://github.com/username/kartu-profil',
  },
  {
    id: 2,
    judul: 'Daftar Jadwal Kuliah',
    deskripsi: 'Halaman yang menampilkan jadwal mata kuliah per hari memakai perulangan array.',
    tags: ['React', 'List Rendering', 'CSS'],
    repoUrl: 'https://github.com/username/jadwal-kuliah',
  },
  {
    
    id: 3,
    judul: 'Aplikasi Catatan Harian',
    deskripsi: 'Aplikasi sederhana untuk menulis dan melihat catatan harian di browser.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    repoUrl: 'https://github.com/username/catatan-harian',
  },
  {
    id: 4,
    judul: 'Landing Page Organisasi Kampus',
    deskripsi: 'Halaman profil organisasi kampus yang responsif dan mudah dibaca di HP.',
    tags: ['HTML', 'CSS', 'Responsive'],
    repoUrl: 'https://github.com/username/landing-organisasi',
  },
  {
    id: 5,
    judul: 'Website Portfolio Pribadi',
    deskripsi: 'Website sederhana untuk memperkenalkan diri, menampilkan proyek, dan menyediakan informasi kontak.',
    tags: ['React', 'TypeScript', 'CSS'],
    repoUrl: 'https://github.com/username/portfolio-pribadi',
  },
]

// Gaya judul tiap bagian dibuat sekali, dipakai berulang
const gayaJudulBagian = {
  color: '#7A2853',
  borderBottom: '2px solid #F0D8E4',
  paddingBottom: '12px',
  marginBottom: '22px',
} as const

const gayaPanelBagian = {
  marginBottom: '28px',
  padding: '28px',
  border: '1px solid #F0DCE6',
  borderRadius: '16px',
  backgroundColor: '#FFFFFF',
  boxShadow: '0 8px 24px rgba(122, 40, 83, 0.08)',
} as const

// Gaya tombol di bagian atas (tag <a> yang tampil seperti tombol)
const gayaTombolHero = {
  display: 'inline-block',
  padding: '10px 22px',
  borderRadius: '6px',
  border: '1px solid #FFFFFF',
  color: '#FFFFFF',
  textDecoration: 'none',
  fontWeight: 'bold',
  fontSize: '14px',
} as const

function App() {
  return (
    <div style={{
      minHeight: '100vh',
      fontFamily: "'Segoe UI', Arial, sans-serif",
      color: '#3D2934',
      background: 'linear-gradient(180deg, #FFF1F7 0%, #FFFFFF 48%, #FFF7FA 100%)',
    }}>
      {/* ===== Bagian atas (hero) ===== */}
      <header
        style={{
          background: 'radial-gradient(circle at 85% 15%, rgba(255, 177, 213, 0.3), transparent 28%), linear-gradient(135deg, #4A1934 0%, #7A2853 55%, #A64D7A 100%)',
          color: '#FFFFFF',
          textAlign: 'center',
          padding: '60px 24px 56px',
          boxShadow: '0 12px 32px rgba(122, 40, 83, 0.2)',
        }}
      >
        <p style={{
          display: 'inline-block',
          margin: '0 0 12px',
          padding: '6px 12px',
          border: '1px solid rgba(255,255,255,0.28)',
          borderRadius: '999px',
          backgroundColor: 'rgba(255,255,255,0.08)',
          color: '#FFE2EF',
          fontSize: '11px',
          fontWeight: 700,
          letterSpacing: '1.5px',
          textTransform: 'uppercase',
        }}>
          Portofolio Mini
        </p>
        <h1 style={{
          margin: '0 0 14px',
          fontFamily: "'Palatino Linotype', 'Book Antiqua', Palatino, Georgia, serif",
          fontSize: 'clamp(34px, 6vw, 54px)',
          fontWeight: 700,
          lineHeight: 1.1,
          letterSpacing: '-1.8px',
          textShadow: '0 4px 22px rgba(0,0,0,0.24)',
        }}>
          Naila Zalfa Winarti
        </h1>
        <div style={{ width: '44px', height: '3px', margin: '0 auto 14px', borderRadius: '99px', background: '#FF9FC7' }} />
        <p style={{ margin: '0 0 10px', fontSize: '15px', color: '#F6D7E5' }}>
          Mahasiswa Teknik Informatika | Calon Frontend Developer
        </p>
        <p style={{ maxWidth: '460px', margin: '0 auto 22px', color: '#FCEAF2', lineHeight: 1.6, fontSize: '14px' }}>
          Saya senang mengubah ide menjadi pengalaman web yang sederhana, menarik, dan mudah digunakan.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <a href="#proyek" style={{ ...gayaTombolHero, backgroundColor: '#FFFFFF', color: '#7A2853', borderColor: '#FFFFFF', boxShadow: '0 5px 14px rgba(0,0,0,0.14)' }}>
            Lihat Proyek
          </a>
          <a href="#kontak" style={{ ...gayaTombolHero, backgroundColor: 'rgba(255,255,255,0.08)' }}>
            Hubungi Saya
          </a>
        </div>
      </header>

      <main style={{ maxWidth: '1040px', margin: '0 auto', padding: '56px 24px 64px' }}>
        {/* ===== Tentang saya ===== */}
        <section style={gayaPanelBagian}>
          <h2 style={{ ...gayaJudulBagian, fontSize: '22px', borderBottomColor: '#F0D8E4' }}>Tentang Saya</h2>
          <KartuProfil
            nama="Naila Zalfa Winarti"
            npm="243040015"
            kelas="Teknik Informatika - Praktikum Web"
            status="Aktif"
          />
        </section>

        {/* ===== Keahlian ===== */}
        <section style={gayaPanelBagian}>
          <h2 style={{ ...gayaJudulBagian, fontSize: '22px', borderBottomColor: '#F0D8E4' }}>Keahlian</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {daftarSkill.map((skill) => (
              <BadgeSkill key={skill.id} namaSkill={skill.namaSkill} level={skill.level} />
            ))}
          </div>
        </section>

        {/* ===== Proyek: kartu dibuat dari array dengan .map() ===== */}
        <section id="proyek" style={{ ...gayaPanelBagian, marginBottom: '0', scrollMarginTop: '24px' }}>
          <h2 style={{ ...gayaJudulBagian, fontSize: '22px', borderBottomColor: '#F0D8E4' }}>Showcase Proyek</h2>
          <p style={{ margin: '-8px 0 22px', color: '#806477', lineHeight: 1.6 }}>
            Beberapa karya yang saya buat sebagai bagian dari proses belajar dan eksplorasi web.
          </p>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '20px',
            }}
          >
            {daftarProyek.map(({ id, ...props }) => (
              <div key={id} style={{ flex: '0 1 300px', maxWidth: '100%' }}>
                <KartuProyek {...props} />
              </div>
            ))}
          </div>
        </section>
      </main>
      

      {/* ===== Kontak / penutup ===== */}
      <footer
        id="kontak"
        style={{
          background: 'linear-gradient(135deg, #FCEEF4, #FFF8FB)',
          borderTop: '1px solid #F0DCE6',
          textAlign: 'center',
          padding: '30px 24px',
          fontSize: '14px',
          color: '#6E5965',
        }}
      >
        <p style={{ margin: '0 0 4px 0' }}>
          Tertarik berkolaborasi? Lihat kode saya di{' '}
          <a href="https://github.com/username" target="_blank" rel="noopener noreferrer" style={{ color: '#7A2853' }}>
            GitHub
          </a>
        </p>
        <p style={{ margin: 0 }}>&copy; 2026 Naila Zalfa Winarti - Praktikum Web</p>
      </footer>
    </div>
  )
}

export default App
