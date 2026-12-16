"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronRight, Server, Tv } from "lucide-react";
import { Episode, getTitle, MediaItem, MediaType } from "@/lib/tmdb";
import { saveToWatchHistory } from "@/lib/watchHistory";

interface WatchPlayerProps {
  media: MediaItem;
  type: MediaType;
  initialEpisodes: Episode[];
}

const SERVERS = [
  {
    id: "vidlink",
    name: "Server 1 (Fast HD)",
    getUrl: (type: MediaType, id: number, s: number, e: number) =>
      type === "movie"
        ? `https://vidlink.pro/movie/${id}?primaryColor=e50914&autoplay=true`
        : `https://vidlink.pro/tv/${id}/${s}/${e}?primaryColor=e50914&autoplay=true&nextbutton=false`,
  },
  {
    id: "vidsrc",
    name: "Server 2 (Backup)",
    getUrl: (type: MediaType, id: number, s: number, e: number) =>
      type === "movie"
        ? `https://vidsrc.cc/v2/embed/movie/${id}`
        : `https://vidsrc.cc/v2/embed/tv/${id}/${s}/${e}`,
  },
  {
    id: "embedsu",
    name: "Server 3 (Multi-Audio)",
    getUrl: (type: MediaType, id: number, s: number, e: number) =>
      type === "movie"
        ? `https://embed.su/embed/movie/${id}`
        : `https://embed.su/embed/tv/${id}/${s}/${e}`,
  },
];

export default function WatchPlayer({
  media,
  type,
  initialEpisodes,
}: WatchPlayerProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialS = Number(searchParams.get("s")) || 1;
  const initialE = Number(searchParams.get("e")) || 1;

  const [serverId, setServerId] = useState(SERVERS[0].id);
  const [season, setSeason] = useState(initialS);
  const [episode, setEpisode] = useState(initialE);
  const [episodes, setEpisodes] = useState<Episode[]>(initialEpisodes);
  const [loadingEps, setLoadingEps] = useState(false);

  const validSeasons = useMemo(
    () => (media.seasons || []).filter((s) => s.season_number > 0),
    [media.seasons]
  );

  // Sync URL & Continue Watching history whenever season/episode changes
  useEffect(() => {
    saveToWatchHistory({
      id: media.id,
      type,
      title: getTitle(media),
      poster_path: media.poster_path,
      backdrop_path: media.backdrop_path,
      season: type === "tv" ? season : undefined,
      episode: type === "tv" ? episode : undefined,
    });

    if (type === "tv") {
      router.replace(`/watch/tv/${media.id}?s=${season}&e=${episode}`, {
        scroll: false,
      });
    }
  }, [media, type, season, episode, router]);

  // Listen to player postMessage events so internal Next Episode clicks sync watch history
  useEffect(() => {
    if (type !== "tv") return;

    function handlePlayerMessage(event: MessageEvent) {
      if (!event.data) return;
      let data = event.data;
      if (typeof data === "string") {
        try {
          data = JSON.parse(data);
        } catch {
          return;
        }
      }
      const newSeason = Number(data?.season || data?.data?.season);
      const newEpisode = Number(data?.episode || data?.data?.episode);
      if (newSeason > 0 && newEpisode > 0) {
        setSeason(newSeason);
        setEpisode(newEpisode);
      }
    }

    window.addEventListener("message", handlePlayerMessage);
    return () => window.removeEventListener("message", handlePlayerMessage);
  }, [type]);

  // Load episodes when user switches season
  async function handleSeasonChange(nextSeason: number) {
    setSeason(nextSeason);
    setEpisode(1);
    const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
    if (!apiKey) return;

    setLoadingEps(true);
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/tv/${media.id}/season/${nextSeason}?api_key=${apiKey}`
      );
      if (res.ok) {
        const data = await res.json();
        setEpisodes(data.episodes || []);
      }
    } finally {
      setLoadingEps(false);
    }
  }

  function handleNextEpisode() {
    if (episode < episodes.length) {
      setEpisode((e) => e + 1);
    } else if (season < validSeasons.length) {
      handleSeasonChange(season + 1);
    }
  }

  const activeServer =
    SERVERS.find((s) => s.id === serverId) || SERVERS[0];
  const embedUrl = activeServer.getUrl(type, media.id, season, episode);

  return (
    <div className="space-y-5">
      {/* 16:9 Responsive Player Container */}
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black border border-white/10 shadow-2xl">
        <iframe
          key={`${serverId}-${season}-${episode}`}
          src={embedUrl}
          title={getTitle(media)}
          allowFullScreen
          allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
          className="w-full h-full border-0"
        />
      </div>

      {/* Controls Bar: Server Switcher + Next Episode */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-[#131A2A] border border-white/10 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 mr-1">
            <Server className="w-3.5 h-3.5 text-red-500" />
            Servers:
          </span>
          {SERVERS.map((srv) => (
            <button
              key={srv.id}
              type="button"
              onClick={() => setServerId(srv.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                serverId === srv.id
                  ? "bg-red-600 text-white"
                  : "bg-white/5 hover:bg-white/10 text-zinc-300"
              }`}
            >
              {srv.name}
            </button>
          ))}
        </div>

        {type === "tv" && (
          <button
            type="button"
            onClick={handleNextEpisode}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-white hover:bg-zinc-200 text-black text-xs font-bold transition shrink-0"
          >
            <span>Next Episode</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Season & Episode Selector for TV Shows */}
      {type === "tv" && validSeasons.length > 0 && (
        <div className="rounded-2xl bg-[#131A2A] border border-white/10 p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Tv className="w-4 h-4 text-red-500" />
              <h2 className="text-base font-bold text-white">Episodes</h2>
            </div>

            <select
              value={season}
              onChange={(e) => handleSeasonChange(Number(e.target.value))}
              className="rounded-lg bg-[#0B0F19] border border-white/15 px-3 py-2 text-xs sm:text-sm text-white font-semibold focus:outline-none focus:border-red-500"
            >
              {validSeasons.map((s) => (
                <option key={s.id} value={s.season_number}>
                  Season {s.season_number} ({s.episode_count} Episodes)
                </option>
              ))}
            </select>
          </div>

          {loadingEps ? (
            <p className="text-xs text-zinc-400">Loading episodes...</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
              {episodes.map((ep) => {
                const active = ep.episode_number === episode;
                return (
                  <button
                    key={ep.id}
                    type="button"
                    onClick={() => setEpisode(ep.episode_number)}
                    className={`p-3 rounded-xl border text-left transition ${
                      active
                        ? "bg-red-600 border-red-500 text-white"
                        : "bg-[#0B0F19]/80 border-white/10 hover:border-white/25 text-zinc-300"
                    }`}
                  >
                    <div className="text-xs font-bold">
                      EP {ep.episode_number}
                    </div>
                    <div className="text-[11px] opacity-80 truncate mt-0.5">
                      {ep.name || `Episode ${ep.episode_number}`}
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
