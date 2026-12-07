import { NextResponse } from 'next/server';
import { getSemuaFilm } from '@/lib/filmStore';

// GET /api/film, /api/film?cari=kopi, atau /api/film?genre=Drama
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const kataKunci = (searchParams.get('cari') || '').trim().toLowerCase();
  const genre = (searchParams.get('genre') || '').trim();

  let hasil = getSemuaFilm();

  if (kataKunci) {
    hasil = hasil.filter((f) => f.judul.toLowerCase().includes(kataKunci));
  }
  if (genre && genre !== 'Semua') {
    hasil = hasil.filter((f) => f.genre.toLowerCase() === genre.toLowerCase());
  }

  return NextResponse.json({ total: hasil.length, data: hasil }, { status: 200 });
}

// POST /api/film untuk menambah film baru (validasi -> 400 bila tidak valid)
export async function POST(request) {
  try {
    const body = await request.json();
    const judul = (body.judul || '').trim();
    const genre = (body.genre || 'Drama').trim();
    const tahun = Number(body.tahun);
    const tahunMaks = new Date().getFullYear() + 1;

    if (!judul) {
      return NextResponse.json({ pesan: 'Judul film wajib diisi.' }, { status: 400 });
    }
    if (!Number.isInteger(tahun) || tahun < 1888 || tahun > tahunMaks) {
      return NextResponse.json(
        { pesan: `Tahun rilis harus bilangan bulat antara 1888 dan ${tahunMaks}.` },
        { status: 400 }
      );
    }

    const daftarFilm = getSemuaFilm();
    const idBaru = daftarFilm.length > 0 ? Math.max(...daftarFilm.map((f) => f.id)) + 1 : 1;
    const filmBaru = { id: idBaru, judul, genre, tahun, ditonton: false };
    daftarFilm.push(filmBaru);

    return NextResponse.json(
      { pesan: 'Film berhasil ditambahkan.', data: filmBaru },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }
}
