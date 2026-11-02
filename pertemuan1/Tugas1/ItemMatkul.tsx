// src/ItemMatkul.tsx
// Tugas 2: satu baris mata kuliah dipisah menjadi komponen sendiri

type ItemMatkulProps = {
  kode: string
  nama: string
  sks: number
  hari: string
}

function ItemMatkul({ kode, nama, sks, hari }: ItemMatkulProps) {
  return (
    <article
      style={{
        padding: '18px 20px',
        background: 'linear-gradient(135deg, #FFFFFF 0%, #F3F7FC 100%)',
        border: '1px solid #E2EAF3',
        borderLeft: '5px solid #3B82F6',
        borderRadius: '12px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '16px',
        boxShadow: '0 5px 16px rgba(27, 54, 93, 0.09)',
      }}
    >
      <div style={{ minWidth: 0 }}>
        <span
          style={{
            display: 'inline-block',
            padding: '4px 9px',
            backgroundColor: '#E8F0FE',
            color: '#1B4F91',
            borderRadius: '6px',
            fontSize: '12px',
            fontWeight: 700,
            letterSpacing: '0.04em',
          }}
        >
          {kode}
        </span>
        <div style={{ color: '#1F2937', fontSize: '16px', fontWeight: 600, marginTop: '8px' }}>
          {nama}
        </div>
        <div style={{ fontSize: '13px', color: '#64748B', marginTop: '6px' }}>
          Jadwal sesi: <span style={{ color: '#334155', fontWeight: 500 }}>{hari}</span>
        </div>
      </div>
      <span
        style={{
          flexShrink: 0,
          backgroundColor: '#1B365D',
          color: '#FFFFFF',
          padding: '7px 12px',
          borderRadius: '999px',
          fontSize: '13px',
          fontWeight: 600,
        }}
      >
        {sks} SKS
      </span>
    </article>
  )
}

export default ItemMatkul
