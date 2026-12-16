import HeroSlider from "@/components/HeroSlider";
import AppDownloadBanner from "@/components/AppDownloadBanner";
import ContinueWatchingRow from "@/components/ContinueWatchingRow";
import MediaRow from "@/components/MediaRow";
import {
  getAnime,
  getKDramas,
  getPopular,
  getTopRated,
  getTrending,
} from "@/lib/tmdb";

export default async function HomePage() {
  const [trendingAll, trendingMovies, trendingShows, topMovies, anime, kdramas] =
    await Promise.all([
      getTrending("all"),
      getPopular("movie"),
      getPopular("tv"),
      getTopRated("movie"),
      getAnime(),
      getKDramas(),
    ]);

  return (
    <main>
      <HeroSlider items={trendingAll} />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-8 space-y-10">
        <AppDownloadBanner />

        <ContinueWatchingRow />

        <MediaRow title="Trending Now" items={trendingAll} />
        <MediaRow title="Popular Movies" items={trendingMovies} />
        <MediaRow title="Popular TV Shows" items={trendingShows} />
        <MediaRow title="Trending K-Dramas" items={kdramas} />
        <MediaRow title="Popular Anime" items={anime} />
        <MediaRow title="Top Rated Movies" items={topMovies} />
      </div>
    </main>
  );
}
