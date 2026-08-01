export default function Loading() {
  return (
    <div className="space-y-6" aria-label="Memuat halaman Admin PMB">
      <div className="h-36 animate-pulse rounded-[28px] bg-blue-100/70" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="h-32 animate-pulse rounded-[24px] border border-slate-200 bg-white"
          />
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <div className="h-96 animate-pulse rounded-[28px] bg-white" />
        <div className="h-96 animate-pulse rounded-[28px] bg-white" />
      </div>
    </div>
  );
}
