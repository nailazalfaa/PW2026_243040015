import { NextResponse } from 'next/server';
import { getSemuaFilm, setSemuaFilm } from '@/lib/filmStore';

// GET /api/film/:id
export async function GET(_request, { params }) {
  const { id } = await params;
  const film = getSemuaFilm().find((f) => f.id === Number(id));

  if (!film) {
    return NextResponse.json(
      { pesan: `Film dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }
  return NextResponse.json({ data: film }, { status: 200 });
}

// PATCH /api/film/:id  (ubah status ditonton dan/atau judul/genre/tahun)
export async function PATCH(request, { params }) {
  const { id } = await params;
  const film = getSemuaFilm().find((f) => f.id === Number(id));

  if (!film) {
    return NextResponse.json(
      { pesan: `Film dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  try {
    const body = await request.json();
    const tahunMaks = new Date().getFullYear() + 1;

    if (body.judul !== undefined && !String(body.judul).trim()) {
      return NextResponse.json({ pesan: 'Judul film tidak boleh kosong.' }, { status: 400 });
    }
    if (
      body.tahun !== undefined &&
      (!Number.isInteger(body.tahun) || body.tahun < 1888 || body.tahun > tahunMaks)
    ) {
      return NextResponse.json(
        { pesan: `Tahun rilis harus bilangan bulat antara 1888 dan ${tahunMaks}.` },
        { status: 400 }
      );
    }
    if (body.ditonton !== undefined && typeof body.ditonton !== 'boolean') {
      return NextResponse.json({ pesan: 'Field ditonton harus true atau false.' }, { status: 400 });
    }

    if (body.judul !== undefined) film.judul = String(body.judul).trim();
    if (body.genre !== undefined && String(body.genre).trim()) film.genre = String(body.genre).trim();
    if (body.tahun !== undefined) film.tahun = body.tahun;
    if (body.ditonton !== undefined) film.ditonton = body.ditonton;

    return NextResponse.json(
      { pesan: 'Data film berhasil diperbarui.', data: film },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }
}

// DELETE /api/film/:id
export async function DELETE(_request, { params }) {
  const { id } = await params;
  const daftarFilm = getSemuaFilm();
  const ada = daftarFilm.some((f) => f.id === Number(id));

  if (!ada) {
    return NextResponse.json(
      { pesan: `Film dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  setSemuaFilm(daftarFilm.filter((f) => f.id !== Number(id)));
  return NextResponse.json({ pesan: `Film dengan ID ${id} berhasil dihapus.` }, { status: 200 });
}
