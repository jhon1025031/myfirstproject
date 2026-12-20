export default function WatchLoading() {
  return (
    <main className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-24 pb-10 space-y-8 animate-pulse">
      {/* Video Player Skeleton */}
      <div className="w-full aspect-video rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-4 border-red-600/30 border-t-red-600 animate-spin" />
      </div>

      {/* Controls Bar Skeleton */}
      <div className="h-16 rounded-2xl bg-[#131A2A] border border-white/10" />

      {/* Title & Details Skeleton */}
      <div className="rounded-2xl bg-[#131A2A] border border-white/10 p-6 space-y-4">
        <div className="h-8 w-2/3 rounded-lg bg-white/10" />
        <div className="flex gap-2">
          <div className="h-6 w-20 rounded-md bg-white/10" />
          <div className="h-6 w-20 rounded-md bg-white/10" />
        </div>
        <div className="space-y-2">
          <div className="h-4 w-full rounded bg-white/5" />
          <div className="h-4 w-5/6 rounded bg-white/5" />
        </div>
      </div>
    </main>
  );
}
