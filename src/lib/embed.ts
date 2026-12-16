import { MediaType } from "@/types/media";

const DEFAULT_BASE = "https://www.vidy.st";

export function getEmbedBaseUrl(): string {
  return (process.env.NEXT_PUBLIC_EMBED_BASE_URL || DEFAULT_BASE).replace(/\/$/, "");
}

export function buildPlayerEmbedUrl(
  mediaType: MediaType,
  tmdbId: number | string,
  season: number = 1,
  episode: number = 1
): string {
  const base = getEmbedBaseUrl();
  if (mediaType === "tv") {
    const s = Math.max(1, Math.floor(Number(season) || 1));
    const e = Math.max(1, Math.floor(Number(episode) || 1));
    return `${base}/tv/${tmdbId}/${s}/${e}?color=DC2626&nextEpisode=true&episodeSelector=true`;
  }
  return `${base}/movie/${tmdbId}?color=DC2626`;
}
