import Link from "next/link";
import { Play, Star } from "lucide-react";
import { getImageUrl, getTitle, getYear, MediaItem } from "@/lib/tmdb";

interface MediaCardProps {
  item: MediaItem;
}

export default function MediaCard({ item }: MediaCardProps) {
  const type = item.media_type === "movie" ? "movie" : "tv";
  const poster = getImageUrl(item.poster_path, "w342");

  return (
    <Link
      href={`/watch/${type}/${item.id}`}
      className="group relative block rounded-xl overflow-hidden bg-[#131A2A] border border-white/5 hover:border-white/20 transition-all duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-zinc-900">
        {poster ? (
          <img
            src={poster}
            alt={getTitle(item)}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs text-zinc-500 p-4 text-center">
            {getTitle(item)}
          </div>
        )}

        {/* Rating Badge */}
        {item.vote_average > 0 && (
          <span className="absolute top-2 right-2 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-black/75 backdrop-blur-md text-[10px] font-bold text-white">
            <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
            {item.vote_average.toFixed(1)}
          </span>
        )}

        {/* Hover Play Overlay */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="w-11 h-11 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg">
            <Play className="w-5 h-5 fill-white ml-0.5" />
          </div>
        </div>
      </div>

      <div className="p-2.5 space-y-0.5">
        <h3 className="text-xs sm:text-sm font-semibold text-white truncate">
          {getTitle(item)}
        </h3>
        <div className="flex items-center justify-between text-[11px] text-zinc-400">
          <span>{getYear(item)}</span>
          <span className="uppercase text-[10px]">{type}</span>
        </div>
      </div>
    </Link>
  );
}
