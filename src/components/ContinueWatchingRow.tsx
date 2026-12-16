"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, History, Play, Trash2 } from "lucide-react";
import {
  clearWatchHistory,
  getWatchHistory,
  WatchHistoryItem,
} from "@/lib/watchHistory";
import { getImageUrl } from "@/lib/tmdb";

export default function ContinueWatchingRow() {
  const [items, setItems] = useState<WatchHistoryItem[]>([]);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const load = () => setItems(getWatchHistory());
    load();
    window.addEventListener("watch-history-updated", load);
    return () => window.removeEventListener("watch-history-updated", load);
  }, []);

  if (items.length === 0) return null;

  function scroll(dir: "left" | "right") {
    if (!rowRef.current) return;
    rowRef.current.scrollBy({
      left: dir === "left" ? -420 : 420,
      behavior: "smooth",
    });
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-red-500" />
          <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
            Continue Watching
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              clearWatchHistory();
              setItems([]);
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/5 hover:bg-red-600/20 border border-white/10 text-xs text-zinc-300 hover:text-red-400 transition"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>

          <button
            type="button"
            onClick={() => scroll("left")}
            aria-label="Scroll left"
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-white transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label="Scroll right"
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-white transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={rowRef}
        className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide scroll-smooth"
      >
        {items.map((item) => {
          const href =
            item.type === "tv"
              ? `/watch/tv/${item.id}?s=${item.season || 1}&e=${item.episode || 1}`
              : `/watch/movie/${item.id}`;
          const img = getImageUrl(item.backdrop_path || item.poster_path, "w500");

          return (
            <Link
              key={`${item.type}-${item.id}`}
              href={href}
              className="group relative w-[240px] sm:w-[270px] shrink-0 rounded-xl overflow-hidden bg-[#131A2A] border border-white/10 hover:border-red-500/50 transition"
            >
              <div className="relative aspect-video w-full bg-zinc-900 overflow-hidden">
                {img && (
                  <img
                    src={img}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {item.type === "tv" && (
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 border border-white/10 text-[10px] font-bold text-white">
                    S{item.season || 1} • E{item.episode || 1}
                  </span>
                )}

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white shadow-lg">
                    <Play className="w-4 h-4 fill-white ml-0.5" />
                  </div>
                </div>

                <div className="absolute bottom-2 inset-x-3">
                  <p className="text-xs sm:text-sm font-bold text-white truncate">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-zinc-300">
                    {item.type === "tv"
                      ? `Resume S${item.season || 1} E${item.episode || 1}`
                      : "Resume Movie"}
                  </p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
