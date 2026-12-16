import Link from "next/link";
import { Play, Info, Star } from "lucide-react";
import { MediaDetail } from "@/types/media";
import { getImageUrl } from "@/lib/tmdb";

export default function HeroBanner({
  item,
  defaultSeason = 1,
  defaultEpisode = 1,
}: {
  item: MediaDetail;
  defaultSeason?: number;
  defaultEpisode?: number;
}) {
  const backdrop = getImageUrl(item.backdrop_path || item.poster_path, "original");
  const year = item.release_date ? item.release_date.slice(0, 4) : "";
  const watchHref =
    item.media_type === "tv"
      ? `/watch/tv/${item.id}?s=${defaultSeason}&e=${defaultEpisode}`
      : `/watch/movie/${item.id}`;

  return (
    <section className="relative w-full min-h-[62vh] sm:min-h-[70vh] flex items-end overflow-hidden border-b border-slate-800/70">
      <img
        src={backdrop}
        alt={item.title}
        className="absolute inset-0 w-full h-full object-cover object-center scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/65 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F19] via-[#0B0F19]/60 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 pb-12 pt-24">
        <div className="max-w-2xl space-y-4">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
            <span className="px-2.5 py-1 rounded bg-red-600 text-white uppercase tracking-wider">
              {item.media_type === "tv" ? "Featured Series" : "Featured Movie"}
            </span>
            {year && (
              <span className="px-2.5 py-1 rounded bg-slate-900/80 border border-slate-700 text-slate-300">
                {year}
              </span>
            )}
            {item.vote_average > 0 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-900/80 border border-slate-700 text-amber-400">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                {item.vote_average.toFixed(1)}
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            {item.title}
          </h1>

          {item.genres?.length > 0 && (
            <p className="text-xs sm:text-sm text-slate-300 font-medium">
              {item.genres.map((g) => g.name).join(" • ")}
            </p>
          )}

          <p className="text-sm sm:text-base text-slate-300 line-clamp-3 leading-relaxed">
            {item.overview}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              href={watchHref}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm sm:text-base shadow-lg shadow-red-600/30 transition"
            >
              <Play className="w-5 h-5 fill-white" />
              Watch Now
            </Link>
            <Link
              href={watchHref}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-white font-semibold text-sm sm:text-base transition"
            >
              <Info className="w-5 h-5" />
              Details & Episodes
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
