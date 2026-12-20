import Link from "next/link";
import { Play, Star } from "lucide-react";
import { MediaItem } from "@/types/media";
import { getImageUrl } from "@/lib/tmdb";

export default function MediaCard({ item }: { item: MediaItem }) {
  const poster = getImageUrl(item.poster_path, "w500");
  const year = item.release_date ? item.release_date.slice(0, 4) : "";
  const href =
    item.media_type === "tv"
      ? `/watch/tv/${item.id}?s=1&e=1`
      : `/watch/movie/${item.id}`;

  return (
    <Link
      href={href}
      prefetch={false}
      className="group relative flex flex-col rounded-xl bg-[#151D2E] border border-slate-800/90 hover:border-indigo-500/80 overflow-hidden transition-all duration-300 hover:-translate-y-1 shadow-md"
    >
      <div className="relative aspect-[2/3] w-full bg-[#111827] overflow-hidden">
        <img
          src={poster}
          alt={item.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />

        <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
          <span className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center shadow-lg shadow-red-600/40">
            <Play className="w-5 h-5 fill-white text-white ml-0.5" />
          </span>
        </div>

        <div className="absolute top-2 left-2 right-2 flex items-center justify-between gap-1">
          <span className="px-2 py-0.5 rounded bg-[#0B0F19]/85 border border-slate-700/80 text-[10px] font-bold uppercase text-slate-200">
            {item.label || (item.media_type === "tv" ? "Series" : "Movie")}
          </span>
          {item.vote_average > 0 && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#0B0F19]/85 border border-slate-700/80 text-[11px] font-semibold text-amber-400">
              <Star className="w-3 h-3 fill-amber-400" />
              {item.vote_average.toFixed(1)}
            </span>
          )}
        </div>
      </div>

      <div className="p-3 flex-1 flex flex-col justify-between gap-1">
        <h3 className="text-sm font-semibold text-white line-clamp-1 group-hover:text-indigo-300 transition">
          {item.title}
        </h3>
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>{year || "—"}</span>
          <span className="uppercase text-[10px] text-slate-500">
            {item.original_language || ""}
          </span>
        </div>
      </div>
    </Link>
  );
}
