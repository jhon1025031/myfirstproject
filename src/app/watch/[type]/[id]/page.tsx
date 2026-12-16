import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Star } from "lucide-react";
import WatchPlayer from "@/components/WatchPlayer";
import MediaRow from "@/components/MediaRow";
import {
  getMediaDetails,
  getSeasonEpisodes,
  getSimilarMedia,
  getTitle,
  getYear,
  MediaType,
} from "@/lib/tmdb";

interface WatchPageProps {
  params: Promise<{ type: string; id: string }>;
  searchParams: Promise<{ s?: string; e?: string }>;
}

export default async function WatchPage({ params, searchParams }: WatchPageProps) {
  const { type, id } = await params;
  const sp = await searchParams;

  if (type !== "movie" && type !== "tv") {
    notFound();
  }

  const mediaType = type as MediaType;
  const media = await getMediaDetails(mediaType, id);
  if (!media) {
    notFound();
  }

  const seasonNum = Number(sp.s) || 1;
  const [initialEpisodes, similar] = await Promise.all([
    mediaType === "tv" ? getSeasonEpisodes(id, seasonNum) : Promise.resolve([]),
    getSimilarMedia(mediaType, id),
  ]);

  return (
    <main className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-24 pb-10 space-y-10">
      <Suspense fallback={<div className="aspect-video rounded-2xl bg-zinc-900 animate-pulse" />}>
        <WatchPlayer
          media={media}
          type={mediaType}
          initialEpisodes={initialEpisodes}
        />
      </Suspense>

      {/* Details Section */}
      <section className="rounded-2xl bg-[#131A2A] border border-white/10 p-6 space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            {getTitle(media)}
          </h1>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 text-xs font-bold text-amber-400">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            {media.vote_average ? media.vote_average.toFixed(1) : "N/A"}
          </span>
          <span className="text-xs text-zinc-400">{getYear(media)}</span>
        </div>

        {media.genres && media.genres.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {media.genres.map((g) => (
              <span
                key={g.id}
                className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs text-zinc-300"
              >
                {g.name}
              </span>
            ))}
          </div>
        )}

        <p className="text-sm text-zinc-300 leading-relaxed max-w-4xl">
          {media.overview}
        </p>
      </section>

      <MediaRow title="You May Also Like" items={similar} />
    </main>
  );
}
