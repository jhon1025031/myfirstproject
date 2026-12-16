import MediaCard from "@/components/MediaCard";
import { getPopular, getTopRated } from "@/lib/tmdb";

export const metadata = {
  title: "TV Shows — NetMirrorLive",
};

export default async function ShowsPage() {
  const [popular, topRated] = await Promise.all([
    getPopular("tv", 1),
    getTopRated("tv", 1),
  ]);

  const combined = Array.from(
    new Map([...popular, ...topRated].map((m) => [m.id, m])).values()
  );

  return (
    <main className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-24 pb-10 space-y-6">
      <h1 className="text-2xl sm:text-3xl font-black text-white">TV Shows</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-4">
        {combined.map((item) => (
          <MediaCard key={item.id} item={item} />
        ))}
      </div>
    </main>
  );
}
