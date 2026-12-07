module.exports = [
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:stream [external] (node:stream, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/Tugas/app/api/film/[id]/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DELETE",
    ()=>DELETE,
    "GET",
    ()=>GET,
    "PATCH",
    ()=>PATCH
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Tugas$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Tugas/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Tugas$2f$lib$2f$filmStore$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Tugas/lib/filmStore.js [app-route] (ecmascript)");
;
;
async function GET(_request, { params }) {
    const { id } = await params;
    const film = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Tugas$2f$lib$2f$filmStore$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getSemuaFilm"])().find((f)=>f.id === Number(id));
    if (!film) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$Tugas$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            pesan: `Film dengan ID ${id} tidak ditemukan.`
        }, {
            status: 404
        });
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$Tugas$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        data: film
    }, {
        status: 200
    });
}
async function PATCH(request, { params }) {
    const { id } = await params;
    const film = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Tugas$2f$lib$2f$filmStore$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getSemuaFilm"])().find((f)=>f.id === Number(id));
    if (!film) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$Tugas$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            pesan: `Film dengan ID ${id} tidak ditemukan.`
        }, {
            status: 404
        });
    }
    try {
        const body = await request.json();
        const tahunMaks = new Date().getFullYear() + 1;
        if (body.judul !== undefined && !String(body.judul).trim()) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$Tugas$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                pesan: 'Judul film tidak boleh kosong.'
            }, {
                status: 400
            });
        }
        if (body.tahun !== undefined && (!Number.isInteger(body.tahun) || body.tahun < 1888 || body.tahun > tahunMaks)) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$Tugas$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                pesan: `Tahun rilis harus bilangan bulat antara 1888 dan ${tahunMaks}.`
            }, {
                status: 400
            });
        }
        if (body.ditonton !== undefined && typeof body.ditonton !== 'boolean') {
            return __TURBOPACK__imported__module__$5b$project$5d2f$Tugas$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                pesan: 'Field ditonton harus true atau false.'
            }, {
                status: 400
            });
        }
        if (body.judul !== undefined) film.judul = String(body.judul).trim();
        if (body.genre !== undefined && String(body.genre).trim()) film.genre = String(body.genre).trim();
        if (body.tahun !== undefined) film.tahun = body.tahun;
        if (body.ditonton !== undefined) film.ditonton = body.ditonton;
        return __TURBOPACK__imported__module__$5b$project$5d2f$Tugas$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            pesan: 'Data film berhasil diperbarui.',
            data: film
        }, {
            status: 200
        });
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$Tugas$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            pesan: 'Format JSON tidak valid.'
        }, {
            status: 400
        });
    }
}
async function DELETE(_request, { params }) {
    const { id } = await params;
    const daftarFilm = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Tugas$2f$lib$2f$filmStore$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getSemuaFilm"])();
    const ada = daftarFilm.some((f)=>f.id === Number(id));
    if (!ada) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$Tugas$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            pesan: `Film dengan ID ${id} tidak ditemukan.`
        }, {
            status: 404
        });
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Tugas$2f$lib$2f$filmStore$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["setSemuaFilm"])(daftarFilm.filter((f)=>f.id !== Number(id)));
    return __TURBOPACK__imported__module__$5b$project$5d2f$Tugas$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        pesan: `Film dengan ID ${id} berhasil dihapus.`
    }, {
        status: 200
    });
}
}),
"[project]/Tugas/lib/filmStore.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getSemuaFilm",
    ()=>getSemuaFilm,
    "setSemuaFilm",
    ()=>setSemuaFilm
]);
const dataAwal = [
    {
        id: 1,
        judul: 'Laskar Pelangi',
        genre: 'Drama',
        tahun: 2008,
        ditonton: true
    },
    {
        id: 2,
        judul: 'Filosofi Kopi',
        genre: 'Drama',
        tahun: 2015,
        ditonton: false
    },
    {
        id: 3,
        judul: 'Pengabdi Setan',
        genre: 'Horor',
        tahun: 2017,
        ditonton: false
    }
];
// globalThis agar data tidak ter-reset saat Hot Reload
if (!globalThis.daftarFilmStore) {
    globalThis.daftarFilmStore = [
        ...dataAwal
    ];
}
function getSemuaFilm() {
    return globalThis.daftarFilmStore;
}
function setSemuaFilm(daftarBaru) {
    globalThis.daftarFilmStore = daftarBaru;
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1syje8rh0s_-m._.js.map