// src/KartuProyek.tsx
// Tugas 3: kartu satu proyek (judul, ringkasan, tagar teknologi, tombol GitHub)

type KartuProyekProps = {
  judul: string
  deskripsi: string
  tags: string[] // daftar tagar teknologi, contoh: ['React', 'CSS']
  repoUrl: string // alamat repository GitHub
}

function KartuProyek({ judul, deskripsi, tags, repoUrl }: KartuProyekProps) {
  return (
    <div
      style={{
        border: '1px solid #F7D6E8',
        borderRadius: '18px',
        padding: '24px',
        background: 'linear-gradient(145deg, #FFF9FC 0%, #FDF1F6 100%)',
        boxShadow: '0 12px 30px rgba(190, 90, 150, 0.12)',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
      }}
    >
      <div>
        <span
          style={{
            display: 'inline-block',
            marginBottom: '8px',
            color: '#C75A93',
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '1.4px',
            textTransform: 'uppercase',
          }}
        >
          Proyek pilihan
        </span>
        <h3
          style={{
            margin: 0,
            color: '#7A1F52',
            fontSize: '22px',
            lineHeight: 1.3,
          }}
        >
          {judul}
        </h3>
      </div>
      
      <p
        style={{
          margin: 0,
          fontSize: '14px',
          lineHeight: 1.7,
          color: '#7A526E',
          flexGrow: 1,
        }}
      >
        {deskripsi}
      </p>
      

      {/* Tagar teknologi: array tags diulang dengan .map() */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {tags.map((tag) => (
          <span
            key={tag}
            style={{
              backgroundColor: '#FDE3EE',
              padding: '6px 11px',
              borderRadius: '999px',
              fontSize: '12px',
              fontWeight: 600,
              color: '#9C3D76',
            }}
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Tombol tautan GitHub (tag <a> yang tampilannya seperti tombol) */}
      <a
        href={repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          background: 'linear-gradient(135deg, #E85EA7, #C93F88)',
          color: '#FFFFFF',
          padding: '12px 16px',
          borderRadius: '10px',
          textDecoration: 'none',
          fontWeight: 700,
          fontSize: '13px',
          textAlign: 'center',
          boxShadow: '0 5px 12px rgba(201, 63, 136, 0.25)',
        }}
      >
        Lihat Repository GitHub <span aria-hidden="true">↗</span>
      </a>
    </div>
  )
}

export default KartuProyek
