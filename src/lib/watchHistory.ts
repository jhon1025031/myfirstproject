import { MediaType } from "./tmdb";

export interface WatchHistoryItem {
  id: number;
  type: MediaType;
  title: string;
  poster_path: string | null;
  backdrop_path: string | null;
  season?: number;
  episode?: number;
  updatedAt: number;
}

const STORAGE_KEY = "netmirror_continue_watching_v1";

export function getWatchHistory(): WatchHistoryItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveToWatchHistory(item: Omit<WatchHistoryItem, "updatedAt">): void {
  if (typeof window === "undefined") return;
  try {
    const current = getWatchHistory().filter(
      (entry) => !(entry.id === item.id && entry.type === item.type)
    );
    const updated: WatchHistoryItem[] = [
      { ...item, updatedAt: Date.now() },
      ...current,
    ].slice(0, 20);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event("watch-history-updated"));
  } catch {
    // Ignore storage errors
  }
}

export function clearWatchHistory(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new Event("watch-history-updated"));
  } catch {
    // Ignore storage errors
  }
}
