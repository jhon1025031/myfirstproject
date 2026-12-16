export type MediaType = "movie" | "tv";

export interface MediaItem {
  id: number;
  title?: string;
  name?: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  release_date?: string;
  first_air_date?: string;
  media_type?: MediaType;
  genre_ids?: number[];
  genres?: { id: number; name: string }[];
  number_of_seasons?: number;
  seasons?: {
    id: number;
    name: string;
    season_number: number;
    episode_count: number;
    poster_path: string | null;
  }[];
  runtime?: number;
}

export interface Episode {
  id: number;
  name: string;
  overview: string;
  episode_number: number;
  season_number: number;
  still_path: string | null;
  air_date?: string;
  runtime?: number;
}

const TMDB_BASE = "https://api.themoviedb.org/3";
const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY || "";

export function getImageUrl(
  path: string | null | undefined,
  size: "w342" | "w500" | "w780" | "original" = "w500"
): string {
  if (!path) return "";
  return `https://image.tmdb.org/t/p/${size}${path}`;
}

export function getTitle(item: MediaItem): string {
  return item.title || item.name || "Untitled";
}

export function getYear(item: MediaItem): string {
  const date = item.release_date || item.first_air_date || "";
  return date ? date.slice(0, 4) : "";
}

async function fetchTMDB<T>(endpoint: string, params: Record<string, string> = {}): Promise<T | null> {
  if (!API_KEY) return null;
  const url = new URL(`${TMDB_BASE}${endpoint}`);
  url.searchParams.set("api_key", API_KEY);
  url.searchParams.set("language", "en-US");
  for (const [k, v] of Object.entries(params)) {
    url.searchParams.set(k, v);
  }

  try {
    const res = await fetch(url.toString(), { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function getTrending(type: "all" | "movie" | "tv" = "all", page = 1): Promise<MediaItem[]> {
  const data = await fetchTMDB<{ results: MediaItem[] }>(`/trending/${type}/week`, {
    page: String(page),
  });
  return (data?.results || []).map((item) => ({
    ...item,
    media_type: item.media_type || (type === "all" ? (item.title ? "movie" : "tv") : type),
  }));
}

export async function getPopular(type: MediaType, page = 1): Promise<MediaItem[]> {
  const data = await fetchTMDB<{ results: MediaItem[] }>(`/${type}/popular`, {
    page: String(page),
  });
  return (data?.results || []).map((item) => ({ ...item, media_type: type }));
}

export async function getTopRated(type: MediaType, page = 1): Promise<MediaItem[]> {
  const data = await fetchTMDB<{ results: MediaItem[] }>(`/${type}/top_rated`, {
    page: String(page),
  });
  return (data?.results || []).map((item) => ({ ...item, media_type: type }));
}

export async function getAnime(page = 1): Promise<MediaItem[]> {
  const data = await fetchTMDB<{ results: MediaItem[] }>("/discover/tv", {
    with_genres: "16",
    with_original_language: "ja",
    sort_by: "popularity.desc",
    page: String(page),
  });
  return (data?.results || []).map((item) => ({ ...item, media_type: "tv" }));
}

export async function getKDramas(page = 1): Promise<MediaItem[]> {
  const data = await fetchTMDB<{ results: MediaItem[] }>("/discover/tv", {
    with_original_language: "ko",
    sort_by: "popularity.desc",
    page: String(page),
  });
  return (data?.results || []).map((item) => ({ ...item, media_type: "tv" }));
}

export async function searchMedia(query: string): Promise<MediaItem[]> {
  if (!query.trim()) return [];
  const data = await fetchTMDB<{ results: MediaItem[] }>("/search/multi", {
    query: query.trim(),
    include_adult: "false",
  });
  return (data?.results || []).filter(
    (item) => item.media_type === "movie" || item.media_type === "tv"
  );
}

export async function getMediaDetails(type: MediaType, id: string): Promise<MediaItem | null> {
  const data = await fetchTMDB<MediaItem>(`/${type}/${id}`);
  if (!data) return null;
  return { ...data, media_type: type };
}

export async function getSeasonEpisodes(tvId: string, seasonNumber: number): Promise<Episode[]> {
  const data = await fetchTMDB<{ episodes: Episode[] }>(`/tv/${tvId}/season/${seasonNumber}`);
  return data?.episodes || [];
}

export async function getSimilarMedia(type: MediaType, id: string): Promise<MediaItem[]> {
  const data = await fetchTMDB<{ results: MediaItem[] }>(`/${type}/${id}/recommendations`);
  return (data?.results || []).slice(0, 12).map((item) => ({ ...item, media_type: type }));
}
