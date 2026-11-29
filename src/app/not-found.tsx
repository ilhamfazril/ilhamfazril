import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#111827] dark:bg-[#09090b] dark:text-slate-100 flex flex-col items-center justify-center p-6 text-center">
      <p className="font-mono-tabular text-xs font-bold uppercase tracking-[2px] text-[#2563eb] dark:text-blue-400">
        Error 404
      </p>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight">
        Halaman Tidak Ditemukan
      </h1>
      <p className="mt-3 text-[#64748b] dark:text-slate-400 mb-8 text-sm max-w-sm leading-relaxed">
        Halaman yang Anda cari tidak tersedia atau telah dipindahkan.
      </p>
      <Link
        href="/"
        className="rounded-[11px] px-6 py-3 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold text-sm transition-colors"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}
