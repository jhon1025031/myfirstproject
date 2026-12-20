import type { MetadataRoute } from "next";
import { discoverCatalog, fetchRowItems } from "@/lib/tmdb";

const BASE_URL = "https://netmirrorlive.com";

export const revalidate = 3600; // Har 1 ghante baad auto-update

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  // Static pages (sirf wo pages jo repo mein asal mein hain)
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/movies`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/tv`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/app`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/search`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  // Dynamic Watch Pages (Trending + Popular + Anime)
  const [trendingAll, popularMovies, popularShows, popularAnime] =
    await Promise.all([
      fetchRowItems({
        id: "sitemap-trending",
        title: "Trending",
        type: "trending",
        mediaType: "all",
        enabled: true,
      }),
      discoverCatalog("movie", { page: 1 }),
      discoverCatalog("tv", { page: 1 }),
      discoverCatalog("tv", { lang: "ja", page: 1 }),
    ]);

  const seen = new Set<string>();
  const dynamicRoutes: MetadataRoute.Sitemap = [];

  for (const item of [
    ...trendingAll,
    ...popularMovies.results,
    ...popularShows.results,
    ...popularAnime.results,
  ]) {
    const type = item.media_type === "movie" ? "movie" : "tv";
    const key = `${type}-${item.id}`;
    if (seen.has(key)) continue;
    seen.add(key);

    dynamicRoutes.push({
      url: `${BASE_URL}/watch/${type}/${item.id}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }

  return [...staticRoutes, ...dynamicRoutes];
}
