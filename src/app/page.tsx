import AppDownloadBanner from "@/components/AppDownloadBanner";
import ContinueWatchingRow from "@/components/ContinueWatchingRow";
import HeroBanner from "@/components/HeroBanner";
import MediaRow from "@/components/MediaRow";
import OttShowcase from "@/components/OttShowcase";
import { getCatalogConfig } from "@/lib/config";
import { OTT_PLATFORMS } from "@/lib/ott";
import {
  discoverCatalog,
  fetchMediaDetail,
  fetchOttLogos,
  fetchOttTrending,
  fetchRowItems,
} from "@/lib/tmdb";
import { MediaDetail, MediaItem } from "@/types/media";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const config = await getCatalogConfig();

  if (!process.env.TMDB_API_KEY) {
    return (
      <main className="max-w-3xl mx-auto px-4 py-28 text-center space-y-4">
        <h1 className="text-2xl font-bold text-white">TMDB API Key Not Configured</h1>
        <p className="text-sm text-slate-300">
          Add <code className="px-1.5 py-0.5 rounded bg-slate-800">TMDB_API_KEY</code> in your
          environment variables and redeploy.
        </p>
      </main>
    );
  }

  const defaultOtt = OTT_PLATFORMS[0];

  // Har page load par randomly Top 6 Movies ya Top 6 Series select hoga
  const heroMediaType: "movie" | "tv" = Math.random() < 0.5 ? "movie" : "tv";

  const [
    heroTrendingItems,
    pinnedDetails,
    rowsWithItems,
    topMovies,
    topSeries,
    initialOttItems,
    ottLogos,
  ] = await Promise.all([
    fetchRowItems(
      {
        id: `hero-trending-${heroMediaType}`,
        title: "Hero Trending",
        type: "trending",
        mediaType: heroMediaType,
        enabled: true,
      },
      config.blockedIds
    ).catch(() => []),
    Promise.all(
      (config.pinnedItems || []).map(async (p) => {
        try {
          const detail = await fetchMediaDetail(p.mediaType, p.tmdbId);
          return {
            ...detail,
            label: p.label || "Featured",
          } as MediaItem;
        } catch {
          return null;
        }
      })
    ),
    Promise.all(
      config.rows
        .filter((r) => r.enabled)
        .map(async (row) => {
          const items = await fetchRowItems(row, config.blockedIds).catch(() => []);
          return { row, items };
        })
    ),
    discoverCatalog("movie", { page: 1, blockedIds: config.blockedIds }).catch(() => ({
      results: [],
      totalPages: 1,
    })),
    discoverCatalog("tv", { page: 1, blockedIds: config.blockedIds }).catch(() => ({
      results: [],
      totalPages: 1,
    })),
    fetchOttTrending(
      defaultOtt.providerId,
      defaultOtt.region,
      "all",
      config.blockedIds
    ).catch(() => []),
    fetchOttLogos(OTT_PLATFORMS.map((p) => p.providerId)),
  ]);

  // 1. Build Top 6 Hero Slides (either 6 Trending Movies OR 6 Trending Series)
  const fallbackPool =
    heroMediaType === "tv" ? topSeries.results : topMovies.results;
  const heroPool = [...heroTrendingItems, ...fallbackPool];

  const heroCandidates: { mediaType: "movie" | "tv"; id: number }[] = [];
  const seenHero = new Set<string>();

  for (const item of heroPool) {
    const key = `${heroMediaType}-${item.id}`;
    if (item.backdrop_path && !seenHero.has(key) && heroCandidates.length < 6) {
      seenHero.add(key);
      heroCandidates.push({ mediaType: heroMediaType, id: item.id });
    }
  }

  const fetchedHeroDetails = await Promise.all(
    heroCandidates.map((c) => fetchMediaDetail(c.mediaType, c.id).catch(() => null))
  );

  let heroItems: MediaDetail[] = fetchedHeroDetails.filter(
    (x): x is MediaDetail => Boolean(x)
  );

  // Safety fallback agar API empty ho
  if (heroItems.length === 0) {
    const fallbackHero = await fetchMediaDetail(
      config.hero.mediaType,
      config.hero.tmdbId
    ).catch(() => null);
    if (fallbackHero) heroItems = [fallbackHero];
  }

  // 2. Build FULL Featured Picks row
  const validPinned = pinnedDetails.filter((x): x is MediaItem => Boolean(x));
  const seenFeatured = new Set(validPinned.map((x) => `${x.media_type}-${x.id}`));
  const featuredPicks: MediaItem[] = [...validPinned];

  const mixedPool: MediaItem[] = [];
  const maxLen = Math.max(topMovies.results.length, topSeries.results.length);
  for (let i = 0; i < maxLen; i++) {
    if (topMovies.results[i]) mixedPool.push(topMovies.results[i]);
    if (topSeries.results[i]) mixedPool.push(topSeries.results[i]);
  }

  for (const item of mixedPool) {
    if (featuredPicks.length >= 14) break;
    const key = `${item.media_type}-${item.id}`;
    if (!seenFeatured.has(key)) {
      seenFeatured.add(key);
      featuredPicks.push({
        ...item,
        label: item.media_type === "tv" ? "Top Series" : "Featured",
      });
    }
  }

  return (
    <main>
      {heroItems.length > 0 && (
        <HeroBanner
          item={heroItems[0]}
          defaultSeason={config.hero.defaultSeason || 1}
          defaultEpisode={config.hero.defaultEpisode || 1}
        />
      )}

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-10 space-y-12">
        <AppDownloadBanner />

        <ContinueWatchingRow />

        <OttShowcase
          initialOttId={defaultOtt.id}
          initialItems={initialOttItems}
          logos={ottLogos}
        />

        {featuredPicks.length > 0 && (
          <MediaRow title="Featured Picks" items={featuredPicks} />
        )}

        {rowsWithItems.map(({ row, items }) => (
          <MediaRow key={row.id} title={row.title} items={items} />
        ))}
      </div>
    </main>
  );
}
