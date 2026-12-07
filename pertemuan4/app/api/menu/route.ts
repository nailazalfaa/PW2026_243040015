import { NextResponse } from 'next/server';
import { getSemuaMenu, MenuItem } from '@/app/lib/menuStore';

type Menu = {
	id: number;
	nama: string;
	kategori: string;
	harga: number;
	tersedia: boolean;
};

// GET /api/menu, /api/menu?cari=latte, atau /api/menu?kategori=Kopi
export async function GET(request: Request) {
	const { searchParams } = new URL(request.url);
	const kataKunci = (searchParams.get('cari') || '').trim().toLowerCase();
	const kategori = (searchParams.get('kategori') || '').trim();
	let hasil: Menu[] = getSemuaMenu();

	if (kataKunci) {
		hasil = hasil.filter((menu) =>
			menu.nama.toLowerCase().includes(kataKunci),
		);
	}
	if (kategori && kategori.toLowerCase() !== 'semua') {
		hasil = hasil.filter(
			(menu) => menu.kategori.toLowerCase() === kategori.toLowerCase(),
		);
	}

	return NextResponse.json({ total: hasil.length, data: hasil }, { status: 200 });
}

// POST /api/menu untuk menambah menu baru
export async function POST(request: Request) {
	try {
		const body: unknown = await request.json();
		if (!body || typeof body !== 'object') {
			return NextResponse.json(
				{ pesan: 'Format JSON tidak valid.' },
				{ status: 400 },
			);
		}

		const data = body as Record<string, unknown>;
		const nama = typeof data.nama === 'string' ? data.nama.trim() : '';
		const kategori =
			typeof data.kategori === 'string' ? data.kategori.trim() || 'Kopi' : 'Kopi';
		const harga = Number(data.harga);

		if (!nama || !Number.isFinite(harga) || harga <= 0) {
			return NextResponse.json(
				{ pesan: 'Nama menu dan harga lebih dari 0 wajib diisi.' },
				{ status: 400 },
			);
		}

		const daftarMenu: Menu[] = getSemuaMenu();
		const idBaru =
			daftarMenu.length > 0
				? Math.max(...daftarMenu.map((menu) => menu.id)) + 1
				: 1;
		const menuBaru: Menu = { id: idBaru, nama, kategori, harga, tersedia: true };
		daftarMenu.push(menuBaru);

		return NextResponse.json(
			{ pesan: 'Menu berhasil ditambahkan.', data: menuBaru },
			{ status: 201 },
		);
	} catch {
		return NextResponse.json(
			{ pesan: 'Format JSON tidak valid.' },
			{ status: 400 },
		);
    }
}
