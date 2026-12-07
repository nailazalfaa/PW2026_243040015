export default function LoadingPopuler() {
  return (
    <div className="space-y-4">
      <p className="text-sm font-semibold text-slate-700 animate-pulse">
        Sedang mengambil serial populer dari API publik TVMaze...
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="h-24 rounded-xl bg-slate-200 animate-pulse" />
        ))}
      </div>
    </div>
  );
}
