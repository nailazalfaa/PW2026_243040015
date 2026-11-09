// src/Kartu.tsx
// Komponen pembungkus: judul lewat props, isi lewat children
import type { ReactNode } from 'react'

type KartuProps = { judul: string; children: ReactNode }

function Kartu({ judul, children }: KartuProps) {
  return (
    <section className="kartu">
      <h2>{judul}</h2>
      {children}
    </section>
  )
}

export default Kartu
