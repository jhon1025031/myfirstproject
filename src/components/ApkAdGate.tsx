"use client";

import { useEffect, useState } from "react";
import { ExternalLink, Lock, ShieldCheck, AlertCircle, Clock } from "lucide-react";

const DIRECT_LINK = "https://auctionr.org/4/087d2a640cbe34df290b6e077a4d50d7";
const REQUIRED_SECONDS = 20;
const UNLOCK_DURATION_MS = 24 * 60 * 60 * 1000; // 24 Hours
const UNLOCK_KEY = "netmirror_apk_unlocked_until_v1";
const AD_START_KEY = "netmirror_apk_ad_started_at_v1";

function isCapacitorApk(): boolean {
  if (typeof window === "undefined") return false;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const cap = (window as any).Capacitor;
  return Boolean(cap && (cap.isNativePlatform?.() || cap.platform === "android"));
}

export default function ApkAdGate() {
  const [isApk, setIsApk] = useState(false);
  const [unlocked, setUnlocked] = useState(true);
  const [waitingForReturn, setWaitingForReturn] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const native = isCapacitorApk();
    setIsApk(native);
    if (!native) return;

    const savedUntil = Number(window.localStorage.getItem(UNLOCK_KEY) || "0");
    if (savedUntil > Date.now()) {
      setUnlocked(true);
    } else {
      setUnlocked(false);
    }
  }, []);

  // Jab user ad dekh kar wapas APK mein aaye to time check karo
  useEffect(() => {
    if (!isApk || unlocked) return;

    function checkElapsedOnReturn() {
      if (document.visibilityState === "hidden") return;

      const startedAt = Number(window.localStorage.getItem(AD_START_KEY) || "0");
      if (!startedAt) return;

      const elapsedSeconds = Math.floor((Date.now() - startedAt) / 1000);
      window.localStorage.removeItem(AD_START_KEY);
      setWaitingForReturn(false);

      if (elapsedSeconds >= REQUIRED_SECONDS) {
        const nextUnlockUntil = Date.now() + UNLOCK_DURATION_MS;
        window.localStorage.setItem(UNLOCK_KEY, String(nextUnlockUntil));
        setErrorMsg(null);
        setUnlocked(true);
      } else {
        setErrorMsg(
          `Aapne sirf ${elapsedSeconds}s wait kiya. App unlock karne ke liye ad ko poore ${REQUIRED_SECONDS} seconds open rakhein, phir wapas aayein.`
        );
      }
    }

    document.addEventListener("visibilitychange", checkElapsedOnReturn);
    window.addEventListener("focus", checkElapsedOnReturn);

    return () => {
      document.removeEventListener("visibilitychange", checkElapsedOnReturn);
      window.removeEventListener("focus", checkElapsedOnReturn);
    };
  }, [isApk, unlocked]);

  if (!isApk || unlocked) return null;

  function handleOpenAd() {
    setErrorMsg(null);
    setWaitingForReturn(true);
    window.localStorage.setItem(AD_START_KEY, String(Date.now()));
    window.open(DIRECT_LINK, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="fixed inset-0 z-[9999] bg-[#0B0F19] flex items-center justify-center p-5">
      <div className="w-full max-w-sm rounded-2xl bg-[#131A2A] border border-slate-800 p-6 text-center space-y-5 shadow-2xl">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-red-600/15 border border-red-500/30 flex items-center justify-center">
          <Lock className="w-7 h-7 text-red-500" />
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-white">
            Unlock App for 24 Hours
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            App use karne ke liye neeche button par click karein aur ad page ko{" "}
            <strong className="text-white">20 seconds</strong> tak open rakhein.
            Uske baad poore 24 ghante bina kisi ad ke jo marzi dekhein.
          </p>
        </div>

        {errorMsg && (
          <div className="flex items-start gap-2 text-left p-3 rounded-xl bg-red-950/50 border border-red-500/40 text-xs text-red-200">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {waitingForReturn && (
          <div className="flex items-center justify-center gap-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200">
            <Clock className="w-4 h-4 text-amber-400 animate-pulse shrink-0" />
            <span>20 seconds complete karke wapas app par aayein...</span>
          </div>
        )}

        <button
          type="button"
          onClick={handleOpenAd}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-red-600 hover:bg-red-500 active:scale-[0.98] text-white font-bold text-sm shadow-lg shadow-red-600/30 transition"
        >
          <ExternalLink className="w-4 h-4" />
          <span>Open Ad (20 Seconds)</span>
        </button>

        <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Sirf 24 ghante mein 1 dafa • Uske baad 100% Ad-Free</span>
        </div>
      </div>
    </div>
  );
}
