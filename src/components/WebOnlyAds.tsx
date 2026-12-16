"use client";

import { useEffect } from "react";

const POPUNDER_SRC = "https://accountut.com/1/6b8d6c316c03c914d6858bbbb41d8764";
const SOCIAL_BAR_SRC = "https://bellnewyork.org/14/e440250d1e763a6ff0b4b07436fd15a5";

export default function WebOnlyAds() {
  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const cap = (window as any).Capacitor;
    const isApk = Boolean(
      cap && (cap.isNativePlatform?.() || cap.platform === "android")
    );

    // APK mein Popunder aur Social Bar bilkul load nahi karni
    if (isApk) return;

    const urls = [POPUNDER_SRC, SOCIAL_BAR_SRC].filter(
      (u) => u && u.startsWith("http")
    );

    const injected: HTMLScriptElement[] = [];
    for (const src of urls) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      document.body.appendChild(s);
      injected.push(s);
    }

    return () => {
      for (const s of injected) {
        s.remove();
      }
    };
  }, []);

  return null;
}
