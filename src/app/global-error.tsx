'use client';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="id">
      <body className="bg-[#f8fafc] text-[#111827] dark:bg-[#09090b] dark:text-slate-100 flex items-center justify-center min-h-screen font-sans">
        <div className="text-center p-8 max-w-md mx-auto">
          <div className="w-12 h-12 rounded-[12px] bg-[#eff6ff] dark:bg-blue-950/60 border border-[#dbeafe] dark:border-blue-800/50 text-[#2563eb] dark:text-blue-400 flex items-center justify-center mx-auto mb-5 font-mono-tabular text-sm font-bold">
            !
          </div>
          <h2 className="font-display text-xl font-bold mb-2">
            Terjadi Kesalahan Sistem
          </h2>
          <p className="text-[#64748b] dark:text-slate-400 mb-6 text-sm leading-relaxed">
            {error?.message || 'Gagal memuat halaman portofolio.'}
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-[11px] px-6 py-3 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold text-sm transition-colors cursor-pointer"
          >
            Muat Ulang
          </button>
        </div>
      </body>
    </html>
  );
}
