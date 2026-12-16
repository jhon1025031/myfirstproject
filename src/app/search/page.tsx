import Link from "next/link";
import MediaCard from "@/components/MediaCard";
import { getCatalogConfig } from "@/lib/config";
import { searchMulti } from "@/lib/tmdb";

export const dynamic = "force-dynamic";

interface SearchPageProps {
  searchParams: Promise<{ q?: string; page?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q = "", page = "1" } = await searchParams;
  const query = q.trim();
  const currentPage = Math.max(1, Number(page) || 1);
  const config = await getCatalogConfig();

  const { results, totalPages } = query
    ? await searchMulti(query, currentPage, config.blockedIds).catch(() => ({
        results: [],
        totalPages: 1,
      }))
    : { results: [], totalPages: 1 };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">
          {query ? `Results for "${query}"` : "Search Catalog"}
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Server-rendered TMDB search results with instant iframe playback
        </p>
      </div>

      {!query ? (
        <p className="text-sm text-slate-400">
          Use the search bar above to find any movie or TV series.
        </p>
      ) : results.length === 0 ? (
        <p className="text-sm text-slate-400">No movies or series found for "{query}".</p>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {results.map((item) => (
              <MediaCard key={`${item.media_type}-${item.id}`} item={item} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-6">
              {currentPage > 1 && (
                <Link
                  href={`/search?q=${encodeURIComponent(query)}&page=${currentPage - 1}`}
                  className="px-4 py-2 rounded-lg bg-[#151D2E] border border-slate-700 text-sm hover:border-red-500 transition"
                >
                  Previous
                </Link>
              )}
              <span className="text-sm text-slate-400">
                Page {currentPage} of {totalPages}
              </span>
              {currentPage < totalPages && (
                <Link
                  href={`/search?q=${encodeURIComponent(query)}&page=${currentPage + 1}`}
                  className="px-4 py-2 rounded-lg bg-[#151D2E] border border-slate-700 text-sm hover:border-red-500 transition"
                >
                  Next
                </Link>
              )}
            </div>
          )}
        </>
      )}
    </main>
  );
}
