"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import MediaCard from "@/components/MediaCard";
import { MediaItem } from "@/lib/tmdb";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(false);

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
    if (!apiKey) return;

    setLoading(true);
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/search/multi?api_key=${apiKey}&query=${encodeURIComponent(
          query.trim()
        )}&include_adult=false`
      );
      if (res.ok) {
        const data = await res.json();
        setResults(
          (data.results || []).filter(
            (item: MediaItem) =>
              item.media_type === "movie" || item.media_type === "tv"
          )
        );
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-24 pb-10 space-y-8">
      <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
        <div className="relative flex items-center">
          <Search className="w-5 h-5 text-zinc-400 absolute left-4" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search movies, TV shows, K-Dramas, anime..."
            className="w-full rounded-full bg-[#131A2A] border border-white/15 focus:border-red-500 pl-12 pr-28 py-3.5 text-sm text-white placeholder:text-zinc-400 focus:outline-none"
          />
          <button
            type="submit"
            className="absolute right-2 px-5 py-2 rounded-full bg-red-600 hover:bg-red-500 text-xs font-bold text-white transition"
          >
            Search
          </button>
        </div>
      </form>

      {loading && (
        <p className="text-center text-sm text-zinc-400">Searching...</p>
      )}

      {!loading && results.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-4">
          {results.map((item) => (
            <MediaCard key={`${item.media_type}-${item.id}`} item={item} />
          ))}
        </div>
      )}
    </main>
  );
}
