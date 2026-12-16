import Link from "next/link";
import MediaCard from "@/components/MediaCard";
import { getCatalogConfig } from "@/lib/config";
import { discoverCatalog } from "@/lib/tmdb";

export const dynamic = "force-dynamic";

const LANG_FILTERS = [
  { code: "all", label: "All Languages" },
  { code: "hi", label: "Hindi / Bollywood" },
  { code: "en", label: "English / Hollywood" },
  { code: "ta", label: "Tamil" },
  { code: "te", label: "Telugu" },
  { code: "ko", label: "Korean" },
];

export default async function MoviesPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; page?: string }>;
}) {
  const { lang = "all", page = "1" } = await searchParams;
  const currentPage = Math.max(1, Number(page) || 1);
  const config = await getCatalogConfig();

  const { results, totalPages } = await discoverCatalog("movie", {
    lang,
    page: currentPage,
    blockedIds: config.blockedIds,
  }).catch(() => ({ results: [], totalPages: 1 }));

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-extrabold text-white">Movies</h1>
        <div className="flex flex-wrap gap-2">
          {LANG_FILTERS.map((f) => (
            <Link
              key={f.code}
              href={`/movies?lang=${f.code}&page=1`}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                lang === f.code
                  ? "bg-red-600 border-red-500 text-white"
                  : "bg-[#151D2E] border-slate-800 text-slate-300 hover:border-indigo-500"
              }`}
            >
              {f.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
        {results.map((item) => (
          <MediaCard key={item.id} item={item} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 pt-6">
          {currentPage > 1 && (
            <Link
              href={`/movies?lang=${lang}&page=${currentPage - 1}`}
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
              href={`/movies?lang=${lang}&page=${currentPage + 1}`}
              className="px-4 py-2 rounded-lg bg-[#151D2E] border border-slate-700 text-sm hover:border-red-500 transition"
            >
              Next
            </Link>
          )}
        </div>
      )}
    </main>
  );
}
