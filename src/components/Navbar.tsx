"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Film, Home, Search, Sparkles, Tv } from "lucide-react";
import GetAppButton from "./GetAppButton";

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/movies", label: "Movies", icon: Film },
  { href: "/shows", label: "Shows", icon: Tv },
  { href: "/anime", label: "Anime", icon: Sparkles },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <>
      {/* Top Header */}
      <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-8 py-4 bg-gradient-to-b from-[#0B0F19]/90 via-[#0B0F19]/50 to-transparent pointer-events-none">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between pointer-events-auto">
          {/* Left: Brand Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0 group">
            <span className="text-2xl sm:text-3xl font-black tracking-tighter text-red-600 group-hover:text-red-500 transition">
              N
            </span>
            <span className="hidden sm:inline text-base font-extrabold tracking-tight text-white">
              NetMirror<span className="text-red-500">Live</span>
            </span>
          </Link>

          {/* Mobile Only: Right of Logo */}
          <div className="md:hidden">
            <GetAppButton />
          </div>

          {/* Desktop Only: Get the App button OUTSIDE on the left of Pill Navbar */}
          <div className="hidden md:flex items-center gap-3">
            <GetAppButton />

            <nav className="flex items-center gap-1 rounded-full bg-black/65 border border-white/10 px-2 py-1.5 backdrop-blur-xl shadow-xl">
              {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
                const active = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition ${
                      active
                        ? "bg-white/15 text-white"
                        : "text-zinc-300 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{label}</span>
                  </Link>
                );
              })}

              <span className="w-px h-4 bg-white/15 mx-1" />

              <Link
                href="/search"
                aria-label="Search"
                className={`p-2 rounded-full transition ${
                  pathname === "/search"
                    ? "bg-white/15 text-white"
                    : "text-zinc-300 hover:text-white hover:bg-white/5"
                }`}
              >
                <Search className="w-4 h-4" />
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation Dock */}
      <nav className="md:hidden fixed bottom-3 inset-x-3 z-50 rounded-2xl bg-[#0D121F]/95 border border-white/10 backdrop-blur-xl px-2 py-2 shadow-2xl">
        <div className="grid grid-cols-5 gap-1">
          {[...NAV_ITEMS, { href: "/search", label: "Search", icon: Search }].map(
            ({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-[10px] font-medium transition ${
                    active ? "bg-white/10 text-white" : "text-zinc-400"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? "text-red-500" : ""}`} />
                  <span>{label}</span>
                </Link>
              );
            }
          )}
        </div>
      </nav>
    </>
  );
}
