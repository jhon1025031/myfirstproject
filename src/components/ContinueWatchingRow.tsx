"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, History, Play, Trash2, X } from "lucide-react";
import {
  clearWatchHistory,
  getWatchHistory,
  removeFromWatchHistory,
  WatchHistoryItem,
} from "@/lib/watchHistory";
import { getImageUrl } from "@/lib/tmdb";

export default function ContinueWatchingRow() {
  const [items, setItems] = useState<WatchHistoryItem[]>([]);
  const [mounted, setMounted] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setItems(getWatchHistory());
    setMounted(true);

    const syncHistory = () => setItems(getWatchHistory());
    window.addEventListener("storage", syncHistory);
    return () => window.removeEventListener("storage", syncHistory);
  }, []);

  if (!mounted || items.length === 0) return null;

  function handleRemove(
    e: React.MouseEvent,
    mediaType: WatchHistoryItem["media_type"],
    id: number
  ) {
    e.preventDefault();
    e.stopPropagation();
    setItems(removeFromWatchHistory(mediaType, id));
  }

  function handleClearAll() {
    clearWatchHistory();
    setItems([]);
  }

  function scrollRow(offset: number) {
    rowRef.current?.scrollBy({ left: offset, behavior: "smooth" });
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-red-500" />
          <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
            Continue Watching
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleClearAll}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#151D2E] border border-slate-800 hover:border-red-500/70 text-xs text-slate-300 hover:text-white transition"
          >
            <Trash2 className="w-3.5 h-3.5 text-red-400" />
            <span>Clear</span>
          </button>

          <div className="hidden sm:flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollRow(-720)}
              aria-label="Scroll left"
              className="p-1.5 rounded-lg bg-[#151D2E] border border-slate-800 hover:border-red-500 text-slate-300 hover:text-white transition"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRow(720)}
              aria-label="Scroll right"
              className="p-1.5 rounded-lg bg-[#151D2E] border border-slate-800 hover:border-red-500 text-slate-300 hover:text-white transition"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={rowRef}
        className="flex gap-4 overflow-x-auto no-scrollbar pb-2 scroll-smooth"
      >
        {items.map((item) => {
          const href =
            item.media_type === "tv"
              ? `/watch/tv/${item.id}?s=${item.season || 1}&e=${item.episode || 1}`
              : `/watch/movie/${item.id}`;
          const image = getImageUrl(item.backdrop_path || item.poster_path, "w500");

          return (
            <Link
              key={`${item.media_type}-${item.id}`}
              href={href}
              className="group relative w-64 sm:w-72 shrink-0 rounded-xl overflow-hidden bg-[#151D2E] border border-slate-800 hover:border-red-500/70 transition-all shadow-lg"
            >
              {/* Landscape Thumbnail */}
              <div className="relative aspect-video bg-slate-900 overflow-hidden">
                <img
                  src={image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />

                {/* Center Play Icon on Hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-85 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="w-11 h-11 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-lg shadow-red-600/40">
                    <Play className="w-5 h-5 fill-white ml-0.5" />
                  </span>
                </div>

                {/* Top-Left Resume Badge (Movie ya S1 • E3) */}
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/75 backdrop-blur border border-white/10 text-[11px] font-bold text-white">
                  {item.media_type === "tv"
                    ? `S${item.season || 1} • E${item.episode || 1}`
                    : "Movie"}
                </span>

                {/* Top-Right Remove Button */}
                <button
                  type="button"
                  onClick={(e) => handleRemove(e, item.media_type, item.id)}
                  aria-label={`Remove ${item.title} from watch history`}
                  title="Remove from history"
                  className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/75 hover:bg-red-600 text-slate-200 hover:text-white border border-white/15 flex items-center justify-center transition sm:opacity-0 sm:group-hover:opacity-100"
                >
                  <X className="w-3.5 h-3.5" />
                </button>

                {/* Bottom Title Overlay */}
                <div className="absolute bottom-2 left-3 right-3">
                  <p className="text-sm font-bold text-white line-clamp-1 drop-shadow">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-slate-300">
                    {item.media_type === "tv"
                      ? `Resume Season ${item.season || 1}, Episode ${item.episode || 1}`
                      : "Continue watching"}
                  </p>
                </div>

                {/* Netflix-style Bottom Accent Bar */}
                <div className="absolute bottom-0 inset-x-0 h-1 bg-white/20">
                  <div className="h-full w-1/3 bg-red-600" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
