// src/BadgeSkill.tsx
// Tugas 1: komponen badge keahlian dengan warna dinamis sesuai level

// Level hanya boleh salah satu dari tiga pilihan ini
type Level = 'Pemula' | 'Menengah' | 'Mahir'

type BadgeSkillProps = {
  namaSkill: string
  level: Level
}

// "Kamus warna": setiap level punya warna latar & warna tulisan sendiri
const warnaLevel: Record<Level, { latar: string; teks: string }> = {
  Pemula: { latar: '#FFF3CD', teks: '#856404' }, // kuning
  Menengah: { latar: '#D1ECF1', teks: '#0C5460' }, // biru
  Mahir: { latar: '#D4EDDA', teks: '#155724' }, // hijau
}

function BadgeSkill({ namaSkill, level }: BadgeSkillProps) {
  const warna = warnaLevel[level] // ambil warna sesuai level

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '8px 15px',
        borderRadius: '20px',
        border: `1px solid ${warna.teks}30`,
        background: `linear-gradient(135deg, ${warna.latar}, #fff)`,
        boxShadow: '0 2px 6px rgba(0, 0, 0, 0.08)',
        fontSize: '13px',
        fontWeight: 'bold',
        color: warna.teks,
        letterSpacing: '0.2px',
        whiteSpace: 'nowrap',
      }}
    >
      <span
        aria-hidden="true"
        style={{
          width: '7px',
          height: '7px',
          borderRadius: '50%',
          backgroundColor: warna.teks,
          boxShadow: `0 0 0 3px ${warna.teks}20`,
        }}
      />
      <span>{namaSkill}</span>
      <span style={{ fontWeight: 500, opacity: 0.8 }}>· {level}</span>
    </span>
  )
}

export default BadgeSkill
