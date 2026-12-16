"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Home, Film, Tv, Sparkles, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import GetAppButton from "@/components/GetAppButton";

export default function Navbar({ siteName }: { siteName: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const desktopInputRef = useRef<HTMLInputElement>(null);
  const mobileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      desktopInputRef.current?.focus();
      mobileInputRef.current?.focus();
    }
  }, [searchOpen]);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  }

  const desktopItemClass = (active: boolean) =>
    active
      ? "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 text-white font-semibold text-sm transition shrink-0"
      : "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 font-medium text-sm transition shrink-0";

  const mobileDockItemClass = (active: boolean) =>
    active
      ? "w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center transition"
      : "w-11 h-11 rounded-full text-slate-400 hover:text-white hover:bg-white/10 flex items-center justify-center transition";

  return (
    <>
      {/* TOP BAR */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-gradient-to-b from-[#0B0F19]/90 via-[#0B0F19]/55 to-transparent py-3"
            : "bg-gradient-to-b from-black/60 to-transparent py-4"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-3">
          {/* Top-Left: Only Red N Icon (Both Mobile & Desktop) */}
          <Link href="/" aria-label={siteName} className="shrink-0 group">
            <img
              src="/icon.png"
              alt={siteName}
              className="w-8 h-8 sm:w-9 sm:h-9 object-contain drop-shadow-[0_2px_10px_rgba(220,38,38,0.5)] group-hover:scale-105 transition-transform"
            />
          </Link>

          {/* Mobile Only: Logo ke bilkul right taraf */}
          <div className="md:hidden">
            <GetAppButton />
          </div>

          {/* Desktop Only: Top-Right Single Dark Glass Pill */}
          <div className="hidden md:flex items-center gap-3">
            <GetAppButton />
            <div className="hidden md:flex items-center p-1.5 rounded-xl bg-black/65 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/50">
              {searchOpen ? (
                <form
                  onSubmit={handleSearch}
                  className="flex items-center gap-2 px-2 py-0.5 w-[360px]"
                >
                  <Search className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    ref={desktopInputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Escape" && setSearchOpen(false)}
                    placeholder="Search movies, shows, anime..."
                    className="w-full bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-2.5 py-1 rounded-md bg-white text-black hover:bg-slate-200 text-xs font-semibold shrink-0 transition"
                  >
                    Go
                  </button>
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    aria-label="Close search"
                    className="p-1 text-slate-400 hover:text-white transition"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <nav className="flex items-center gap-1">
                  <Link href="/" className={desktopItemClass(pathname === "/")}>
                    <Home className="w-3.5 h-3.5" />
                    <span>Home</span>
                  </Link>
                  <Link href="/movies" className={desktopItemClass(pathname === "/movies")}>
                    <Film className="w-3.5 h-3.5" />
                    <span>Movies</span>
                  </Link>
                  <Link href="/tv" className={desktopItemClass(pathname === "/tv")}>
                    <Tv className="w-3.5 h-3.5" />
                    <span>Shows</span>
                  </Link>
                  <Link href="/tv?lang=ja" className={desktopItemClass(false)}>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Anime</span>
                  </Link>

                  <div className="w-px h-4 bg-white/15 mx-1" />

                  <button
                    type="button"
                    onClick={() => setSearchOpen(true)}
                    aria-label="Search"
                    className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition shrink-0"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                </nav>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE ONLY: Floating Bottom Glass Icon Dock */}
      <div className="md:hidden fixed bottom-4 inset-x-0 z-50 flex flex-col items-center px-4 pointer-events-none">
        {/* Expandable Search Bar above the dock when Search icon is tapped */}
        {searchOpen && (
          <form
            onSubmit={handleSearch}
            className="pointer-events-auto mb-2.5 w-full max-w-sm flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-[#111520]/95 backdrop-blur-2xl border border-white/15 shadow-2xl shadow-black/70"
          >
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              ref={mobileInputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Escape" && setSearchOpen(false)}
              placeholder="Search movies, shows, anime..."
              className="w-full bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
            />
            <button
              type="submit"
              className="px-3 py-1 rounded-lg bg-white text-black text-xs font-bold shrink-0"
            >
              Go
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
              className="p-1 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* Floating Bottom Pill Dock */}
        <nav className="pointer-events-auto flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#12151E]/90 backdrop-blur-2xl border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.75)]">
          <Link href="/" aria-label="Home" className={mobileDockItemClass(pathname === "/")}>
            <Home className="w-5 h-5" />
          </Link>
          <Link
            href="/movies"
            aria-label="Movies"
            className={mobileDockItemClass(pathname === "/movies")}
          >
            <Film className="w-5 h-5" />
          </Link>
          <Link
            href="/tv"
            aria-label="Shows"
            className={mobileDockItemClass(pathname === "/tv")}
          >
            <Tv className="w-5 h-5" />
          </Link>
          <Link
            href="/tv?lang=ja"
            aria-label="Anime"
            className={mobileDockItemClass(false)}
          >
            <Sparkles className="w-5 h-5" />
          </Link>

          <div className="w-px h-6 bg-white/15 mx-1" />

          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search"
            className={mobileDockItemClass(searchOpen)}
          >
            <Search className="w-5 h-5" />
          </button>
        </nav>
      </div>

      {/* Non-home pages ke liye top spacing */}
      {pathname !== "/" && <div className="h-20" />}
    </>
  );
}
