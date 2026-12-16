"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Play, Pause, Info, Star } from "lucide-react";
import { MediaDetail } from "@/types/media";
import { getImageUrl } from "@/lib/tmdb";

export default function HeroBanner({
  items,
  defaultSeason = 1,
  defaultEpisode = 1,
}: {
  items: MediaDetail[];
  defaultSeason?: number;
  defaultEpisode?: number;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = items.length;

  useEffect(() => {
    if (paused || total <= 1) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused, total]);

  if (total === 0) return null;
  const item = items[index];
  const year = item.release_date ? item.release_date.slice(0, 4) : "";
  const watchHref =
    item.media_type === "tv"
      ? `/watch/tv/${item.id}?s=${defaultSeason}&e=${defaultEpisode}`
      : `/watch/movie/${item.id}`;
  const rankLabel = item.media_type === "tv" ? "in TV shows" : "in movies";

  return (
    <section className="relative w-full min-h-[85vh] sm:min-h-[92vh] flex items-end overflow-hidden border-b border-slate-800/70">
      {items.map((slide, i) => (
        <img
          key={slide.id}
          src={getImageUrl(slide.backdrop_path || slide.poster_path, "original")}
          alt=""
          aria-hidden={true}
          className={`absolute inset-0 w-full h-full object-cover object-center scale-105 transition-opacity duration-700 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/65 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F19] via-[#0B0F19]/60 to-transparent" />

      <div
        key={item.id}
        className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 pb-16 sm:pb-20 pt-32"
      >
        <div className="max-w-xl space-y-3">
          {item.logo_path ? (
            <img
              src={getImageUrl(item.logo_path, "w500")}
              alt={item.title}
              className="max-h-16 sm:max-h-20 w-auto max-w-full object-contain object-left"
            />
          ) : (
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-none">
              {item.title}
            </h1>
          )}

          <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">
            <span className="inline-flex items-center gap-1.5">
              <span className="px-1.5 py-1 rounded bg-red-600 text-white text-[10px] leading-none font-black">
                TOP 10
              </span>
              <span className="text-white font-bold">
                #{index + 1} {rankLabel}
              </span>
            </span>
          </div>

          <p className="flex flex-wrap items-center gap-x-2 text-sm text-slate-200 font-medium">
            {item.vote_average > 0 && (
              <span className="inline-flex items-center gap-1 text-red-500 font-bold">
                <Star className="w-4 h-4 fill-red-500" />
                {item.vote_average.toFixed(1)}
              </span>
            )}
            {year && <span>{year}</span>}
            <span>{item.media_type === "tv" ? "Series" : "Movie"}</span>
            {item.genres?.length > 0 && (
              <span className="text-slate-300">
                {item.genres.map((g) => g.name).join(" · ")}
              </span>
            )}
          </p>

          <p className="text-sm sm:text-base text-slate-300 line-clamp-3 leading-relaxed">
            {item.overview}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              href={watchHref}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white hover:bg-white/90 text-black font-bold text-sm sm:text-base shadow-lg transition"
            >
              <Play className="w-5 h-5 fill-black" />
              Play
            </Link>
            <Link
              href={watchHref}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 border border-slate-600/50 text-white font-semibold text-sm sm:text-base transition"
            >
              <Info className="w-5 h-5" />
              More info
            </Link>
          </div>
        </div>
      </div>

      {total > 1 && (
        <div className="absolute z-20 bottom-8 right-4 sm:right-8 flex items-center gap-2">
          {items.map((slide, i) => (
            <button
              key={slide.id}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-7 bg-white" : "w-2.5 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
          <button
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            className="ml-2 w-8 h-8 rounded-full bg-slate-900/80 border border-slate-700 text-white flex items-center justify-center hover:bg-slate-800"
          >
            {paused ? (
              <Play className="w-4 h-4 fill-white" />
            ) : (
              <Pause className="w-4 h-4 fill-white" />
            )}
          </button>
        </div>
      )}
    </section>
  );
}
