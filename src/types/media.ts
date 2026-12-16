export type MediaType = "movie" | "tv";

export interface MediaItem {
  id: number;
  media_type: MediaType;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  original_language?: string;
  genre_ids?: number[];
  label?: string;
}

export interface SeasonSummary {
  id: number;
  name: string;
  season_number: number;
  episode_count: number;
  poster_path: string | null;
  air_date: string | null;
}

export interface EpisodeItem {
  id: number;
  name: string;
  overview: string;
  episode_number: number;
  season_number: number;
  still_path: string | null;
  air_date: string | null;
  runtime: number | null;
}

export interface MediaDetail extends MediaItem {
  logo_path?: string | null;
  tagline?: string;
  status?: string;
  runtime?: number;
  number_of_seasons?: number;
  number_of_episodes?: number;
  genres: { id: number; name: string }[];
  seasons?: SeasonSummary[];
  recommendations: MediaItem[];
}

export interface CatalogRowConfig {
  id: string;
  title: string;
  type: "trending" | "discover";
  mediaType: "all" | "movie" | "tv";
  params?: Record<string, string>;
  enabled: boolean;
}

export interface PinnedItemConfig {
  mediaType: MediaType;
  tmdbId: number;
  label?: string;
}

export interface CatalogConfig {
  siteName: string;
  hero: {
    mediaType: MediaType;
    tmdbId: number;
    defaultSeason?: number;
    defaultEpisode?: number;
  };
  pinnedItems: PinnedItemConfig[];
  blockedIds: number[];
  rows: CatalogRowConfig[];
}
