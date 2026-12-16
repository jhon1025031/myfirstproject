"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Tv, Film, PlayCircle, Loader2 } from "lucide-react";
import { EpisodeItem, MediaType, SeasonSummary } from "@/types/media";
import { buildPlayerEmbedUrl } from "@/lib/embed";
import { getImageUrl } from "@/lib/tmdb";
import { saveToWatchHistory } from "@/lib/watchHistory";

interface WatchPlayerProps {
  mediaType: MediaType;
  tmdbId: number;
  title: string;
  posterPath?: string | null;
  backdropPath?: string | null;
  initialSeason: number;
  initialEpisode: number;
  seasons?: SeasonSummary[];
  initialEpisodes?: EpisodeItem[];
}

export default function WatchPlayer({
  mediaType,
  tmdbId,
  title,
  posterPath = null,
  backdropPath = null,
  initialSeason,
  initialEpisode,
  seasons = [],
  initialEpisodes = [],
}: WatchPlayerProps) {
  const router = useRouter();
  const [season, setSeason] = useState<number>(initialSeason);
  const [episode, setEpisode] = useState<number>(initialEpisode);
  const [episodes, setEpisodes] = useState<EpisodeItem[]>(initialEpisodes);
  const [loadingEpisodes, setLoadingEpisodes] = useState(false);
  const [isPlayerLoading, setIsPlayerLoading] = useState(true);

  const iframeSrc = buildPlayerEmbedUrl(mediaType, tmdbId, season, episode);

  useEffect(() => {
    setIsPlayerLoading(true);
    const fallbackTimer = setTimeout(() => {
      setIsPlayerLoading(false);
    }, 8000);
    return () => clearTimeout(fallbackTimer);
  }, [iframeSrc]);

  useEffect(() => {
    saveToWatchHistory({
      id: tmdbId,
      media_type: mediaType,
      title,
      poster_path: posterPath,
      backdrop_path: backdropPath,
      season: mediaType === "tv" ? season : undefined,
      episode: mediaType === "tv" ? episode : undefined,
    });
  }, [tmdbId, mediaType, title, posterPath, backdropPath, season, episode]);

  useEffect(() => {
    function handlePlayerMessage(event: MessageEvent) {
      if (!event.data) return;

      // Console mein check karne ke liye ke player kya data bhej raha hai
      let data = event.data;
      if (typeof data === "string") {
        try {
          data = JSON.parse(data);
        } catch {
          return;
        }
      }

      // Common keys jo embed players bhejte hain (season / episode)
      const newSeason = Number(data?.season || data?.data?.season);
      const newEpisode = Number(data?.episode || data?.data?.episode);

      if (newSeason > 0 && newEpisode > 0) {
        // Yahan apna state aur watch history update karo
        setSeason(newSeason);
        setEpisode(newEpisode);
        // saveToContinueWatching(showId, newSeason, newEpisode);
      }
    }

    window.addEventListener("message", handlePlayerMessage);
    return () => window.removeEventListener("message", handlePlayerMessage);
  }, []);

  async function handleSeasonChange(nextSeason: number) {
    setSeason(nextSeason);
    setEpisode(1);
    router.replace(`/watch/tv/${tmdbId}?s=${nextSeason}&e=1`, { scroll: false });

    setLoadingEpisodes(true);
    try {
      const res = await fetch(`/api/seasons?tvId=${tmdbId}&season=${nextSeason}`);
      if (res.ok) {
        const data = await res.json();
        setEpisodes(data.episodes || []);
      }
    } finally {
      setLoadingEpisodes(false);
    }
  }

  function handleEpisodeSelect(epNum: number) {
    setEpisode(epNum);
    router.replace(`/watch/tv/${tmdbId}?s=${season}&e=${epNum}`, { scroll: false });
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl overflow-hidden bg-black border border-slate-800 shadow-2xl">
        <div className="relative w-full aspect-video bg-[#070A12]">
          {/* Loading Overlay before iframe finishes loading */}
          {isPlayerLoading && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-gradient-to-b from-[#0B0F19] to-black pointer-events-none">
              <div className="relative flex items-center justify-center">
                <span className="absolute w-14 h-14 rounded-full bg-red-600/20 animate-ping" />
                <Loader2 className="w-10 h-10 text-red-600 animate-spin" />
              </div>
              <div className="text-center space-y-1 px-4">
                <p className="text-sm sm:text-base font-semibold text-white tracking-wide">
                  Loading player...
                </p>
                <p className="text-xs text-slate-400">
                  {mediaType === "tv"
                    ? `${title} • S${season} E${episode}`
                    : title}
                </p>
              </div>
            </div>
          )}

          <iframe
            key={iframeSrc}
            src={iframeSrc}
            title={title}
            width="100%"
            height="100%"
            frameBorder="0"
            allowFullScreen
            allow="encrypted-media; autoplay *; fullscreen *"
            onLoad={() => setIsPlayerLoading(false)}
            className={`w-full h-full transition-opacity duration-500 ${
              isPlayerLoading ? "opacity-0" : "opacity-100"
            }`}
          />
        </div>

        <div className="px-4 sm:px-6 py-3 bg-[#111827] border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
          <div className="flex items-center gap-2 text-slate-300">
            {mediaType === "tv" ? (
              <>
                <Tv className="w-4 h-4 text-red-500" />
                <span>
                  Playing <strong>{title}</strong> — Season {season}, Episode {episode}
                </span>
              </>
            ) : (
              <>
                <Film className="w-4 h-4 text-red-500" />
                <span>
                  Playing <strong>{title}</strong>
                </span>
              </>
            )}
          </div>
          <span className="text-xs text-slate-500 font-mono">TMDB #{tmdbId}</span>
        </div>
      </div>

      {mediaType === "tv" && seasons.length > 0 && (
        <div className="rounded-2xl bg-[#111827] border border-slate-800 p-4 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-lg font-bold text-white">Seasons & Episodes</h2>

            <div className="flex items-center gap-2">
              <label htmlFor="season-select" className="text-xs text-slate-400 font-medium">
                Select Season:
              </label>
              <select
                id="season-select"
                value={season}
                onChange={(e) => handleSeasonChange(Number(e.target.value))}
                className="px-3 py-1.5 rounded-lg bg-[#151D2E] border border-slate-700 text-sm text-white focus:outline-none focus:border-red-500"
              >
                {seasons.map((s) => (
                  <option key={s.id} value={s.season_number}>
                    {s.name} ({s.episode_count} eps)
                  </option>
                ))}
              </select>
            </div>
          </div>

          {loadingEpisodes ? (
            <p className="text-sm text-slate-400">Loading episodes...</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {episodes.map((ep) => {
                const isActive = ep.episode_number === episode;
                return (
                  <button
                    key={ep.id}
                    type="button"
                    onClick={() => handleEpisodeSelect(ep.episode_number)}
                    className={`text-left rounded-xl border p-3 transition flex gap-3 items-start ${
                      isActive
                        ? "bg-red-600/15 border-red-500 text-white"
                        : "bg-[#151D2E] border-slate-800 hover:border-red-500/50 text-slate-200"
                    }`}
                  >
                    <div className="relative w-24 aspect-video rounded-lg overflow-hidden bg-slate-900 shrink-0">
                      <img
                        src={getImageUrl(ep.still_path, "w342")}
                        alt={ep.name}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-bold">
                        E{ep.episode_number}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center gap-1.5">
                        {isActive && <PlayCircle className="w-4 h-4 text-red-500 shrink-0" />}
                        <p className="text-xs sm:text-sm font-semibold line-clamp-1">
                          {ep.episode_number}. {ep.name}
                        </p>
                      </div>
                      <p className="text-xs text-slate-400 line-clamp-2">
                        {ep.overview || "Click to play this episode."}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
