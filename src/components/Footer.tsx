import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#080B13] mt-16 pb-24 md:pb-10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
        <div className="flex items-center gap-2">
          <span className="text-lg font-black text-red-600">N</span>
          <span className="font-bold text-white">NetMirrorLive</span>
          <span>• Free HD Streaming</span>
        </div>

        <div className="flex items-center gap-5">
          <Link href="/" className="hover:text-white transition">
            Home
          </Link>
          <Link href="/movies" className="hover:text-white transition">
            Movies
          </Link>
          <Link href="/shows" className="hover:text-white transition">
            Shows
          </Link>
          <Link href="/app" className="hover:text-white transition">
            Android App
          </Link>
        </div>
      </div>
    </footer>
  );
}
