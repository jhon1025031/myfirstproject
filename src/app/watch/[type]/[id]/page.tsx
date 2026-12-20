import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Calendar, Clock, Star } from "lucide-react";
import WatchPlayer from "@/components/WatchPlayer";
import MediaRow from "@/components/MediaRow";
import { fetchMediaDetail, fetchSeasonEpisodes, getImageUrl } from "@/lib/tmdb";
import { MediaType } from "@/types/media";

export const revalidate = 3600; // 1 ghanta Vercel cache (force-dynamic hata diya — wo revalidate ko override kar deta)

interface WatchPageProps {
  params: Promise<{ type: string; id: string }>;
  searchParams: Promise<{ s?: string; e?: string }>;
}

export async function generateMetadata({ params }: WatchPageProps): Promise<Metadata> {
  const { type, id } = await params;
  if (type !== "movie" && type !== "tv") return { title: "Not Found" };

  try {
    const detail = await fetchMediaDetail(type, id);
    return {
      title: `Watch ${detail.title}`,
      description: detail.overview,
    };
  } catch {
    return { title: "Watch" };
  }
}

export default async function WatchPage({ params, searchParams }: WatchPageProps) {
  const { type, id } = await params;
  const { s, e } = await searchParams;

  if (type !== "movie" && type !== "tv") {
    notFound();
  }

  const mediaType: MediaType = type;
  const tmdbId = Number(id);
  if (!Number.isFinite(tmdbId) || tmdbId <= 0) {
    notFound();
  }

  const season = Math.max(1, Number(s) || 1);
  const episode = Math.max(1, Number(e) || 1);

  // Detail + episodes ek saath (pehle waterfall tha: detail ke baad episodes)
  // Note: recommendations alag call nahi — wo fetchMediaDetail ke andar hi
  // append_to_response se aati hain, is liye teesri call ki zaroorat nahi.
  const [detail, initialEpisodes] = await Promise.all([
    fetchMediaDetail(mediaType, tmdbId).catch(() => null),
    mediaType === "tv"
      ? fetchSeasonEpisodes(tmdbId, season).catch(() => [])
      : Promise.resolve([]),
  ]);

  if (!detail) {
    notFound();
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      <WatchPlayer
        mediaType={mediaType}
        tmdbId={tmdbId}
        title={detail.title}
        posterPath={detail.poster_path}
        backdropPath={detail.backdrop_path}
        initialSeason={season}
        initialEpisode={episode}
        seasons={detail.seasons}
        initialEpisodes={initialEpisodes}
      />

      <section className="rounded-2xl bg-[#111827] border border-slate-800 p-5 sm:p-8 flex flex-col md:flex-row gap-6 sm:gap-8">
        <div className="w-40 sm:w-48 shrink-0 mx-auto md:mx-0">
          <img
            src={getImageUrl(detail.poster_path, "w500")}
            alt={detail.title}
            className="w-full rounded-xl border border-slate-700/80 shadow-lg"
          />
        </div>

        <div className="flex-1 space-y-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              {detail.title}
            </h1>
            {detail.tagline && (
              <p className="text-sm italic text-slate-400 mt-1">{detail.tagline}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-300">
            {detail.vote_average > 0 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#151D2E] border border-slate-700 text-amber-400 font-semibold">
                <Star className="w-4 h-4 fill-amber-400" />
                {detail.vote_average.toFixed(1)} / 10
              </span>
            )}
            {detail.release_date && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#151D2E] border border-slate-700">
                <Calendar className="w-4 h-4 text-slate-400" />
                {detail.release_date}
              </span>
            )}
            {detail.runtime && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#151D2E] border border-slate-700">
                <Clock className="w-4 h-4 text-slate-400" />
                {detail.runtime} min
              </span>
            )}
            {detail.number_of_seasons && (
              <span className="px-2.5 py-1 rounded-lg bg-[#151D2E] border border-slate-700">
                {detail.number_of_seasons} Seasons • {detail.number_of_episodes} Episodes
              </span>
            )}
          </div>

          {detail.genres?.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {detail.genres.map((g) => (
                <span
                  key={g.id}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-indigo-600/20 text-indigo-300 border border-indigo-500/30"
                >
                  {g.name}
                </span>
              ))}
            </div>
          )}

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {detail.overview}
          </p>
        </div>
      </section>

      {detail.recommendations?.length > 0 && (
        <MediaRow title="More Like This" items={detail.recommendations} />
      )}
    </main>
  );
}
