import { MediaType } from "@/types/media";

export interface WatchHistoryItem {
  id: number;
  media_type: MediaType;
  title: string;
  poster_path: string | null;
  backdrop_path: string | null;
  season?: number;
  episode?: number;
  watchedAt: number;
}

const STORAGE_KEY = "netmirror_watch_history_v1";
const MAX_HISTORY_ITEMS = 20;

export function getWatchHistory(): WatchHistoryItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.sort((a, b) => (b.watchedAt || 0) - (a.watchedAt || 0));
  } catch {
    return [];
  }
}

export function saveToWatchHistory(
  entry: Omit<WatchHistoryItem, "watchedAt">
): WatchHistoryItem[] {
  if (typeof window === "undefined") return [];
  const current = getWatchHistory();

  // Purani entry hata kar sab se upar (newest) add karo
  const filtered = current.filter(
    (item) => !(item.id === entry.id && item.media_type === entry.media_type)
  );

  const next: WatchHistoryItem[] = [
    { ...entry, watchedAt: Date.now() },
    ...filtered,
  ].slice(0, MAX_HISTORY_ITEMS);

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }

  return next;
}

export function removeFromWatchHistory(
  mediaType: MediaType,
  id: number
): WatchHistoryItem[] {
  if (typeof window === "undefined") return [];
  const next = getWatchHistory().filter(
    (item) => !(item.id === id && item.media_type === mediaType)
  );
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore
  }
  return next;
}

export function clearWatchHistory(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}
