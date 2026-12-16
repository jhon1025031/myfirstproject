"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Smartphone } from "lucide-react";

export default function AppDownloadBanner() {
  const [showBanner, setShowBanner] = useState(true);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const cap = (window as any).Capacitor;
    const isApk = Boolean(
      cap && (cap.isNativePlatform?.() || cap.platform === "android")
    );
    if (isApk) {
      setShowBanner(false);
    }
  }, []);

  if (!showBanner) return null;

  return (
    <section className="relative overflow-hidden rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-white/15 backdrop-blur-md transition-colors px-5 py-4 sm:px-7 sm:py-5">
      {/* Subtle ambient red glow */}
      <div className="pointer-events-none absolute -left-10 top-1/2 -translate-y-1/2 w-40 h-40 rounded-full bg-red-600/15 blur-3xl" />

      <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0">
            <Smartphone className="w-4 h-4 text-red-500" />
          </div>

          <div className="space-y-0.5">
            <h2 className="text-sm sm:text-base font-bold text-white tracking-tight">
              NetMirrorLive for Android
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400">
              Faster HD streaming & cinema fullscreen right on your phone.
            </p>
          </div>
        </div>

        <Link
          href="/app"
          className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-white hover:bg-zinc-200 active:scale-[0.98] text-black text-xs sm:text-sm font-bold transition shrink-0"
        >
          <span>Get the App</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
