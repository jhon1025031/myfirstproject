"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Download } from "lucide-react";

export default function GetAppButton() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const cap = (window as any).Capacitor;
    const isApk = Boolean(
      cap && (cap.isNativePlatform?.() || cap.platform === "android")
    );
    if (isApk) {
      setShow(false);
    }
  }, []);

  if (!show) return null;

  return (
    <Link
      href="/app"
      className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-black/40 hover:bg-red-950/40 border border-red-500/50 hover:border-red-500 text-white text-xs sm:text-sm font-semibold tracking-tight backdrop-blur-md transition shrink-0"
    >
      <Download className="w-4 h-4 text-red-500 shrink-0" />
      <span>Get the app</span>
    </Link>
  );
}
