import {
  CatalogRowConfig,
  EpisodeItem,
  MediaDetail,
  MediaItem,
  MediaType,
} from "@/types/media";

const TMDB_BASE_URL = "https://api.themoviedb.org/3";
export const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";

export function getImageUrl(
  filePath: string | null | undefined,
  size: "w342" | "w500" | "w780" | "original" = "w500"
): string {
  if (!filePath) {
    return "https://placehold.co/500x750/151D2E/94A3B8?text=No+Image";
  }
  return `${TMDB_IMAGE_BASE}/${size}${filePath}`;
}

function getApiKey(): string {
  const key = process.env.TMDB_API_KEY;
  if (!key) {
    throw new Error("TMDB_API_KEY is missing in environment variables (.env.local)");
  }
  return key;
}

async function tmdbFetch<T>(
  endpoint: string,
  params: Record<string, string> = {},
  revalidateSeconds = 3600
): Promise<T> {
  const url = new URL(`${TMDB_BASE_URL}${endpoint}`);
  url.searchParams.set("api_key", getApiKey());
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== "") {
      url.searchParams.set(k, v);
    }
  }

  const res = await fetch(url.toString(), {
    next: { revalidate: revalidateSeconds },
  });

  if (!res.ok) {
    throw new Error(`TMDB API Error (${res.status}): ${res.statusText}`);
  }
  return res.json() as Promise<T>;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function normalizeMediaItem(raw: any, forcedType?: MediaType): MediaItem | null {
  const type: MediaType | undefined =
    forcedType || (raw.media_type === "movie" || raw.media_type === "tv" ? raw.media_type : undefined);
  if (!type || !raw?.id) return null;

  return {
    id: Number(raw.id),
    media_type: type,
    title: raw.title || raw.name || "Untitled",
    overview: raw.overview || "",
    poster_path: raw.poster_path ?? null,
    backdrop_path: raw.backdrop_path ?? null,
    release_date: raw.release_date || raw.first_air_date || "",
    vote_average: typeof raw.vote_average === "number" ? raw.vote_average : 0,
    original_language: raw.original_language,
    genre_ids: Array.isArray(raw.genre_ids) ? raw.genre_ids : [],
  };
}

export async function fetchRowItems(
  row: CatalogRowConfig,
  blockedIds: number[] = []
): Promise<MediaItem[]> {
  const blocked = new Set(blockedIds);

  if (row.type === "trending") {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data = await tmdbFetch<{ results: any[] }>(`/trending/${row.mediaType}/week`);
    return (data.results || [])
      .map((item) => normalizeMediaItem(item, row.mediaType === "all" ? undefined : row.mediaType))
      .filter((item): item is MediaItem => Boolean(item) && !blocked.has(item!.id));
  }

  const targetType: MediaType = row.mediaType === "tv" ? "tv" : "movie";
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = await tmdbFetch<{ results: any[] }>(
    `/discover/${targetType}`,
    row.params || {}
  );
  return (data.results || [])
    .map((item) => normalizeMediaItem(item, targetType))
    .filter((item): item is MediaItem => Boolean(item) && !blocked.has(item!.id));
}

export async function discoverCatalog(
  mediaType: MediaType,
  options: { lang?: string; page?: number; blockedIds?: number[] } = {}
): Promise<{ results: MediaItem[]; totalPages: number }> {
  const blocked = new Set(options.blockedIds || []);
  const params: Record<string, string> = {
    sort_by: "popularity.desc",
    page: String(options.page || 1),
  };
  if (options.lang && options.lang !== "all") {
    params.with_original_language = options.lang;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = await tmdbFetch<{ results: any[]; total_pages: number }>(
    `/discover/${mediaType}`,
    params,
    1800
  );

  const results = (data.results || [])
    .map((item) => normalizeMediaItem(item, mediaType))
    .filter((item): item is MediaItem => Boolean(item) && !blocked.has(item!.id));

  return {
    results,
    totalPages: Math.min(data.total_pages || 1, 500),
  };
}

export async function fetchMediaDetail(
  mediaType: MediaType,
  tmdbId: number | string
): Promise<MediaDetail> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const raw = await tmdbFetch<any>(`/${mediaType}/${tmdbId}`, {
    append_to_response: "recommendations,images",
    include_image_language: "en,null",
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recs: MediaItem[] = (raw.recommendations?.results || [])
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .map((r: any) => normalizeMediaItem(r, mediaType))
    .filter((x: MediaItem | null): x is MediaItem => Boolean(x))
    .slice(0, 12);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const logos: any[] = raw.images?.logos || [];
  const preferredLogo =
    logos.find((l) => l.iso_639_1 === "en")?.file_path ||
    logos[0]?.file_path ||
    null;

  return {
    id: Number(raw.id),
    media_type: mediaType,
    title: raw.title || raw.name || "Untitled",
    overview: raw.overview || "No description available.",
    poster_path: raw.poster_path ?? null,
    backdrop_path: raw.backdrop_path ?? null,
    logo_path: preferredLogo,
    release_date: raw.release_date || raw.first_air_date || "",
    vote_average: typeof raw.vote_average === "number" ? raw.vote_average : 0,
    original_language: raw.original_language,
    tagline: raw.tagline || "",
    status: raw.status || "",
    runtime: raw.runtime,
    number_of_seasons: raw.number_of_seasons,
    number_of_episodes: raw.number_of_episodes,
    genres: Array.isArray(raw.genres) ? raw.genres : [],
    seasons: Array.isArray(raw.seasons)
      ? raw.seasons.filter((s: { season_number: number }) => s.season_number > 0)
      : undefined,
    recommendations: recs,
  };
}

export async function fetchSeasonEpisodes(
  tvId: number | string,
  seasonNumber: number
): Promise<EpisodeItem[]> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = await tmdbFetch<{ episodes: any[] }>(`/tv/${tvId}/season/${seasonNumber}`);
  return (data.episodes || []).map((ep) => ({
    id: ep.id,
    name: ep.name || `Episode ${ep.episode_number}`,
    overview: ep.overview || "",
    episode_number: ep.episode_number,
    season_number: ep.season_number,
    still_path: ep.still_path ?? null,
    air_date: ep.air_date ?? null,
    runtime: ep.runtime ?? null,
  }));
}

export async function searchMulti(
  query: string,
  page = 1,
  blockedIds: number[] = []
): Promise<{ results: MediaItem[]; totalPages: number }> {
  const blocked = new Set(blockedIds);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = await tmdbFetch<{ results: any[]; total_pages: number }>(
    "/search/multi",
    { query, page: String(page), include_adult: "false" },
    300
  );

  const results = (data.results || [])
    .map((item) => normalizeMediaItem(item))
    .filter((item): item is MediaItem => Boolean(item) && !blocked.has(item!.id));

  return {
    results,
    totalPages: Math.min(data.total_pages || 1, 500),
  };
}

export async function fetchOttTrending(
  providerId: string,
  region: string = "US",
  filter: "all" | "movie" | "tv" = "all",
  blockedIds: number[] = []
): Promise<MediaItem[]> {
  const blocked = new Set(blockedIds);
  const minVotes = region === "IN" ? "5" : "50";

  const baseParams: Record<string, string> = {
    with_watch_providers: providerId,
    watch_region: region,
    sort_by: "popularity.desc",
    "vote_count.gte": minVotes,
    page: "1",
  };

  if (filter === "movie" || filter === "tv") {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data = await tmdbFetch<{ results: any[] }>(`/discover/${filter}`, baseParams, 1800);
    return (data.results || [])
      .map((item) => normalizeMediaItem(item, filter))
      .filter((item): item is MediaItem => Boolean(item) && !blocked.has(item!.id))
      .slice(0, 18);
  }

  const [moviesData, tvData] = await Promise.all([
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    tmdbFetch<{ results: any[] }>("/discover/movie", baseParams, 1800).catch(() => ({ results: [] })),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    tmdbFetch<{ results: any[] }>("/discover/tv", baseParams, 1800).catch(() => ({ results: [] })),
  ]);

  const movies = (moviesData.results || [])
    .map((item) => normalizeMediaItem(item, "movie"))
    .filter((item): item is MediaItem => Boolean(item) && !blocked.has(item!.id));

  const tvShows = (tvData.results || [])
    .map((item) => normalizeMediaItem(item, "tv"))
    .filter((item): item is MediaItem => Boolean(item) && !blocked.has(item!.id));

  // Interleave top movies & top series so both shine at the front
  const combined: MediaItem[] = [];
  const maxLen = Math.max(movies.length, tvShows.length);
  for (let i = 0; i < maxLen && combined.length < 18; i++) {
    if (tvShows[i]) combined.push(tvShows[i]);
    if (movies[i] && combined.length < 18) combined.push(movies[i]);
  }
  return combined;
}

export async function fetchOttLogos(
  providerIds: string[]
): Promise<Record<string, string>> {
  const wanted = new Set(providerIds);
  const logoMap: Record<string, string> = {};

  try {
    const [movieProviders, tvProviders] = await Promise.all([
      tmdbFetch<{ results: { provider_id: number; logo_path?: string | null }[] }>(
        "/watch/providers/movie",
        {},
        86400
      ).catch(() => ({ results: [] })),
      tmdbFetch<{ results: { provider_id: number; logo_path?: string | null }[] }>(
        "/watch/providers/tv",
        {},
        86400
      ).catch(() => ({ results: [] })),
    ]);

    for (const p of [...(movieProviders.results || []), ...(tvProviders.results || [])]) {
      const id = String(p.provider_id);
      if (wanted.has(id) && p.logo_path && !logoMap[id]) {
        logoMap[id] = `https://image.tmdb.org/t/p/w92${p.logo_path}`;
      }
    }
  } catch {
    // Fallback badges will show automatically if TMDB is unreachable
  }

  return logoMap;
}
