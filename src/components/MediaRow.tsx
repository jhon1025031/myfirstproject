"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MediaItem } from "@/types/media";
import MediaCard from "./MediaCard";

export default function MediaRow({
  title,
  items,
}: {
  title: string;
  items: MediaItem[];
}) {
  const rowRef = useRef<HTMLDivElement>(null);

  if (!items.length) return null;

  function scrollByOffset(offset: number) {
    rowRef.current?.scrollBy({ left: offset, behavior: "smooth" });
  }

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
          {title}
        </h2>
        <div className="hidden sm:flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollByOffset(-720)}
            aria-label="Scroll left"
            className="p-1.5 rounded-lg bg-[#151D2E] border border-slate-800 hover:border-indigo-500 text-slate-300 hover:text-white transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByOffset(720)}
            aria-label="Scroll right"
            className="p-1.5 rounded-lg bg-[#151D2E] border border-slate-800 hover:border-indigo-500 text-slate-300 hover:text-white transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={rowRef}
        className="flex gap-4 overflow-x-auto no-scrollbar pb-2 scroll-smooth"
      >
        {items.map((item) => (
          <div
            key={`${item.media_type}-${item.id}`}
            className="w-40 sm:w-48 shrink-0"
          >
            <MediaCard item={item} />
          </div>
        ))}
      </div>
    </section>
  );
}
