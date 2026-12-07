# FilmKampus (Tugas Terstruktur Modul 4)

Cara menjalankan:
1. `npx create-next-app@latest T04_243040015 --js --tailwind --eslint --app --import-alias "@/*" --use-npm --yes`
2. Salin folder `app/` dan `lib/` dari ZIP ini ke dalam project (timpa file bawaan).
3. `npm run dev` lalu buka http://localhost:3000

Halaman: `/` katalog film (CRUD ke /api/film), `/populer` (API publik TVMaze + loading.js + error.js).
Endpoint: GET/POST /api/film, GET/PATCH/DELETE /api/film/[id].
