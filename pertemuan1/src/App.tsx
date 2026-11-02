import KartuProfil from './kartuprofil'; 
 
function App() { 
  // 1. Data daftar mata kuliah praktikum semester ini 
  const daftarPraktikum = [ 
    { id: 101, kode: 'IF211', nama: 'Pemrograman Web (React & Laravel)', sks: 3, hari: 'Senin' 
}, 
    { id: 102, kode: 'IF212', nama: 'Sistem Basis Data (PostgreSQL)', sks: 3, hari: 'Rabu' }, 
    { id: 103, kode: 'IF213', nama: 'Rekayasa Perangkat Lunak Terapan', sks: 3, hari: 'Kamis' }, 
    { id: 104, kode: 'IF214', nama: 'Arsitektur Sistem Terdistribusi', sks: 2, hari: 'Jumat' } 
  ]; 
 
  // 2. Fungsi penanganan interaksi event tombol 
  const notifikasiSapaan = () => { 
    alert('Selamat datang di Modul 1! Anda berhasil menguasai fondasi arsitektur React JS.'); 
  }; 
 
  return ( 
    <div style={{ minHeight: '100vh', backgroundColor: '#F3F6FA', padding: '40px 20px', fontFamily: 'Arial, sans-serif', color: '#2C3E50' }}> 
      <main style={{ maxWidth: '800px', margin: '0 auto' }}> 
      <header style={{ textAlign: 'center', marginBottom: '32px', padding: '28px 20px', backgroundColor: '#FFFFFF', borderRadius: '12px', boxShadow: '0 4px 16px rgba(27, 54, 93, 0.08)' }}> 
        <h1 style={{ color: '#1B365D', margin: '0 0 8px 0', fontSize: 'clamp(24px, 5vw, 32px)' }}>Praktikum Pemrograman Web</h1> 
        <p style={{ color: '#667085', fontSize: '15px', margin: 0 }}>Laboratorium Informatika - Modul 1: 
Pengenalan React JS & Vite</p> 
      </header>

      <section style={{ marginBottom: '24px', padding: '24px', backgroundColor: '#FFFFFF', borderRadius: '12px', boxShadow: '0 4px 16px rgba(27, 54, 93, 0.08)' }}> 
        <h2 style={{ color: '#2C3E50', borderBottom: '2px solid #E1E4E8', paddingBottom: '10px', marginTop: 0, fontSize: '20px' 
}}> 
          Profil Mahasiswa Praktikan 
        </h2> 
        <KartuProfil  
          nama="Mahasiswa Informatika"  
          npm="243040015"  
          kelas="IF - Praktikum"  
          status="Aktif" 
          fotoUrl="https://via.placeholder.com/80" 
        /> 
      </section> 
 
      <section style={{ marginBottom: '24px', padding: '24px', backgroundColor: '#FFFFFF', borderRadius: '12px', boxShadow: '0 4px 16px rgba(27, 54, 93, 0.08)' }}> 
        <h2 style={{ color: '#2C3E50', borderBottom: '2px solid #E1E4E8', paddingBottom: '10px', marginTop: 0, fontSize: '20px' 
}}> 
          Daftar Rencana Praktikum Semester (List Rendering) 
        </h2> 
        <div style={{ display: 'grid', gap: '12px' }}> 
          {daftarPraktikum.map((matkul) => ( 
            <div key={matkul.id} style={{ 
              padding: '14px 18px', 
              backgroundColor: '#F8FAFC', 
              borderLeft: '4px solid #1B365D', 
              borderRadius: '8px', 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              gap: '16px'
            }}> 
              <div> 
                <span style={{ fontWeight: 'bold', color: '#1B365D' }}>{matkul.kode}</span> - 
{matkul.nama} 
                <div style={{ fontSize: '12px', color: '#777', marginTop: '4px' }}>Jadwal Sesi: 
{matkul.hari}</div> 
              </div> 
              <span style={{ backgroundColor: '#E1E4E8', padding: '4px 10px', borderRadius: 
'12px', fontSize: '13px' }}> 
                {matkul.sks} SKS 
              </span> 
            </div> 
          ))} 
        </div> 
      </section> 
 
      <div style={{ textAlign: 'center', marginTop: '32px' }}> 
        <button onClick={notifikasiSapaan} style={{ 
          backgroundColor: '#1B365D', 
          color: '#FFFFFF', 
          padding: '12px 24px', 
          border: 'none', 
          borderRadius: '8px', 
          cursor: 'pointer', 
          fontWeight: 'bold', 
          fontSize: '14px',
          boxShadow: '0 4px 10px rgba(27, 54, 93, 0.2)'
        }}> 
          Uji Interaktivitas Event (Klik Disini) 
        </button> 
      </div> 
      </main>
    </div> 
  ); 
} 
 
export default App;

