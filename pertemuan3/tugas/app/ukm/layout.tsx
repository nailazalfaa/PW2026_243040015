// app/ukm/layout.tsx  (Nested Layout)
export default function UkmLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-6">
      <div className="rounded-xl border border-pink-200 bg-pink-50 px-5 py-4">
        <p className="text-sm font-semibold text-pink-900">
          Info Pendaftaran — Mahasiswa aktif dapat mengikuti maksimal 2 UKM dalam satu semester.
        </p>
        <p className="mt-1 text-xs text-pink-800">
          Banner ini berasal dari Nested Layout (app/ukm/layout.js), sehingga
          muncul di halaman daftar UKM maupun halaman detail UKM.
        </p>
      </div>
      {children}
    </section>
  );
}
