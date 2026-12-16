"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Flame, Loader2 } from "lucide-react";
import { MediaItem } from "@/types/media";
import { OTT_PLATFORMS, OttPlatform } from "@/lib/ott";
import MediaCard from "./MediaCard";

interface OttShowcaseProps {
  initialOttId: string;
  initialItems: MediaItem[];
  logos: Record<string, string>;
}

export default function OttShowcase({
  initialOttId,
  initialItems,
  logos,
}: OttShowcaseProps) {
  const [selectedOtt, setSelectedOtt] = useState<OttPlatform>(
    OTT_PLATFORMS.find((p) => p.id === initialOttId) || OTT_PLATFORMS[0]
  );
  const [filter, setFilter] = useState<"all" | "movie" | "tv">("all");
  const [items, setItems] = useState<MediaItem[]>(initialItems);
  const [loading, setLoading] = useState(false);

  const cacheRef = useRef<Record<string, MediaItem[]>>({
    [`${initialOttId}:all`]: initialItems,
  });
  const ottStripRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  async function loadOttData(ott: OttPlatform, nextFilter: "all" | "movie" | "tv") {
    const cacheKey = `${ott.id}:${nextFilter}`;
    setSelectedOtt(ott);
    setFilter(nextFilter);

    if (cacheRef.current[cacheKey]) {
      setItems(cacheRef.current[cacheKey]);
      rowRef.current?.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/ott?provider=${ott.id}&type=${nextFilter}`);
      if (res.ok) {
        const data = (await res.json()) as { items?: MediaItem[] };
        const fetched = data.items || [];
        cacheRef.current[cacheKey] = fetched;
        setItems(fetched);
        rowRef.current?.scrollTo({ left: 0, behavior: "smooth" });
      }
    } finally {
      setLoading(false);
    }
  }

  function scrollOttStrip(offset: number) {
    ottStripRef.current?.scrollBy({ left: offset, behavior: "smooth" });
  }

  function scrollRow(offset: number) {
    rowRef.current?.scrollBy({ left: offset, behavior: "smooth" });
  }

  const activeLogo = logos[selectedOtt.providerId];

  return (
    <section className="space-y-5">
      {/* Header + OTT Platform Selector Strip */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-red-500" />
            <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              Browse by OTT Platform
            </h2>
          </div>

          {/* OTT Strip Scroll Arrows */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollOttStrip(-420)}
              aria-label="Previous OTT platforms"
              className="p-2 rounded-lg bg-[#151D2E] border border-slate-800 hover:border-red-500 text-slate-300 hover:text-white transition"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollOttStrip(420)}
              aria-label="More OTT platforms"
              className="p-2 rounded-lg bg-[#151D2E] border border-slate-800 hover:border-red-500 text-slate-300 hover:text-white transition"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={ottStripRef}
          className="flex gap-3 overflow-x-auto no-scrollbar pb-1.5 scroll-smooth"
        >
          {OTT_PLATFORMS.map((ott) => {
            const isActive = ott.id === selectedOtt.id;
            const logoUrl = logos[ott.providerId];

            return (
              <button
                key={ott.id}
                type="button"
                onClick={() => loadOttData(ott, filter)}
                className={`group flex items-center gap-3 px-3.5 py-2.5 rounded-xl border transition-all shrink-0 ${
                  isActive
                    ? `bg-white/10 text-white shadow-lg ${ott.glow}`
                    : "bg-[#151D2E]/85 border-slate-800 text-slate-300 hover:border-slate-600 hover:text-white"
                }`}
              >
                {logoUrl ? (
                  <img
                    src={logoUrl}
                    alt={ott.name}
                    loading="lazy"
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg object-cover shadow-md shrink-0 group-hover:scale-105 transition-transform"
                  />
                ) : (
                  <span
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br ${ott.accent} flex items-center justify-center text-xs font-black text-white tracking-tight shadow-md shrink-0 group-hover:scale-105 transition-transform`}
                  >
                    {ott.shortName}
                  </span>
                )}
                <span className="text-sm font-semibold whitespace-nowrap">
                  {ott.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected OTT Trending Results */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            {activeLogo && (
              <img
                src={activeLogo}
                alt={selectedOtt.name}
                className="w-7 h-7 rounded-lg object-cover shadow"
              />
            )}
            <h3 className="text-base sm:text-lg font-bold text-white">
              Top Trending on{" "}
              <span className="text-red-500">{selectedOtt.name}</span>
            </h3>
            {loading && <Loader2 className="w-4 h-4 text-red-500 animate-spin" />}
          </div>

          <div className="flex items-center gap-2">
            {/* All / Movies / Shows Pills */}
            <div className="flex items-center p-0.5 rounded-lg bg-[#151D2E] border border-slate-800 text-xs">
              {(["all", "movie", "tv"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => loadOttData(selectedOtt, tab)}
                  className={`px-2.5 py-1 rounded-md font-medium transition ${
                    filter === tab
                      ? "bg-red-600 text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {tab === "all" ? "All" : tab === "movie" ? "Movies" : "Shows"}
                </button>
              ))}
            </div>

            {/* Desktop Scroll Arrows */}
            <div className="hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollRow(-720)}
                aria-label="Scroll left"
                className="p-1.5 rounded-lg bg-[#151D2E] border border-slate-800 hover:border-red-500 text-slate-300 hover:text-white transition"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRow(720)}
                aria-label="Scroll right"
                className="p-1.5 rounded-lg bg-[#151D2E] border border-slate-800 hover:border-red-500 text-slate-300 hover:text-white transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Cards Row */}
        {loading ? (
          <div className="flex gap-4 overflow-hidden pb-2">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="w-40 sm:w-48 shrink-0 aspect-[2/3] rounded-xl bg-[#151D2E] border border-slate-800 animate-pulse"
              />
            ))}
          </div>
        ) : items.length === 0 ? (
          <p className="text-sm text-slate-400 py-6">
            No trending titles found for {selectedOtt.name} right now.
          </p>
        ) : (
          <div
            ref={rowRef}
            className="flex gap-4 overflow-x-auto no-scrollbar pb-2 scroll-smooth"
          >
            {items.map((item) => (
              <div
                key={`${selectedOtt.id}-${item.media_type}-${item.id}`}
                className="w-40 sm:w-48 shrink-0"
              >
                <MediaCard item={item} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
