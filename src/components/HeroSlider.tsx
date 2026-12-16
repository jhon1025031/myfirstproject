"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Info, Play, Star } from "lucide-react";
import { getImageUrl, getTitle, getYear, MediaItem } from "@/lib/tmdb";

interface HeroSliderProps {
  items: MediaItem[];
}

export default function HeroSlider({ items }: HeroSliderProps) {
  const slides = items.filter((i) => i.backdrop_path).slice(0, 5);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [slides.length]);

  if (slides.length === 0) {
    return (
      <section className="relative h-[60vh] flex items-center justify-center bg-[#0D1322] border-b border-white/5 px-6 text-center">
        <div className="max-w-md space-y-2">
          <h1 className="text-2xl font-black text-white">NetMirrorLive</h1>
          <p className="text-sm text-zinc-400">
            Add <code className="text-red-400">NEXT_PUBLIC_TMDB_API_KEY</code> in your environment variables to load trending movies &amp; shows.
          </p>
        </div>
      </section>
    );
  }

  const current = slides[index];
  const type = current.media_type === "movie" ? "movie" : "tv";
  const watchHref = `/watch/${type}/${current.id}`;
  const backdrop = getImageUrl(current.backdrop_path, "original");

  return (
    <section className="relative w-full h-[72vh] min-h-[460px] max-h-[680px] overflow-hidden bg-black">
      {/* Backdrop Image */}
      <img
        src={backdrop}
        alt={getTitle(current)}
        className="w-full h-full object-cover object-center opacity-70 transition-all duration-700"
      />

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F19] via-[#0B0F19]/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-[#0B0F19]/40" />

      {/* Content */}
      <div className="absolute inset-0 flex items-end pb-12 sm:pb-16">
        <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-white">
              <span className="px-1.5 py-0.5 rounded bg-red-600 text-[10px] leading-tight uppercase">
                Top 10
              </span>
              <span>#{index + 1} Trending {type === "movie" ? "Movie" : "Series"}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              {getTitle(current)}
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-zinc-300">
              <span className="inline-flex items-center gap-1 text-red-400 font-semibold">
                <Star className="w-3.5 h-3.5 fill-red-500 text-red-500" />
                {current.vote_average ? current.vote_average.toFixed(1) : "8.0"}
              </span>
              <span>•</span>
              <span>{getYear(current)}</span>
              <span>•</span>
              <span className="uppercase text-xs px-2 py-0.5 rounded bg-white/10">
                {type === "movie" ? "Movie" : "Series"}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-zinc-300 line-clamp-3 leading-relaxed">
              {current.overview}
            </p>

            <div className="flex items-center gap-3 pt-1">
              <Link
                href={watchHref}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-white hover:bg-zinc-200 text-black font-bold text-sm transition"
              >
                <Play className="w-4 h-4 fill-black" />
                <span>Play</span>
              </Link>

              <Link
                href={watchHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/15 hover:bg-white/25 text-white font-semibold text-sm backdrop-blur-md transition"
              >
                <Info className="w-4 h-4" />
                <span>More info</span>
              </Link>
            </div>
          </div>

          {/* Slide Dots */}
          <div className="flex items-center gap-2">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-7 bg-white" : "w-2 bg-white/30 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
