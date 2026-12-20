"use client";

import { useEffect, useState, useCallback } from "react";
import {
  ExternalLink,
  Lock,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Play,
} from "lucide-react";

const DIRECT_LINK = "https://auctionr.org/4/087d2a640cbe34df290b6e077a4d50d7";
const REQUIRED_SECONDS = 20;
const UNLOCK_DURATION_MS = 24 * 60 * 60 * 1000; // 24 Hours
const UNLOCK_KEY = "netmirror_apk_unlocked_until_v2";
const AD_START_KEY = "netmirror_apk_ad_started_at_v2";

function isCapacitorApk(): boolean {
  if (typeof window === "undefined") return false;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const cap = (window as any).Capacitor;
  return Boolean(cap && (cap.isNativePlatform?.() || cap.platform === "android"));
}

function safeGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore WebView storage errors
  }
}

function safeRemove(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore WebView storage errors
  }
}

export default function ApkAdGate() {
  const [isApk, setIsApk] = useState(false);
  const [unlocked, setUnlocked] = useState(true);
  const [adStarted, setAdStarted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(REQUIRED_SECONDS);
  const [canContinue, setCanContinue] = useState(false);

  // Check if running inside APK and whether already unlocked
  useEffect(() => {
    const native = isCapacitorApk();
    setIsApk(native);
    if (!native) return;

    const savedUntil = Number(safeGet(UNLOCK_KEY) || "0");
    if (savedUntil > Date.now()) {
      setUnlocked(true);
      return;
    }

    setUnlocked(false);

    // Resume timer if user already clicked before returning
    const startedAt = Number(safeGet(AD_START_KEY) || "0");
    if (startedAt > 0) {
      const elapsed = Math.floor((Date.now() - startedAt) / 1000);
      if (elapsed >= REQUIRED_SECONDS) {
        setAdStarted(true);
        setSecondsLeft(0);
        setCanContinue(true);
      } else {
        setAdStarted(true);
        setSecondsLeft(REQUIRED_SECONDS - elapsed);
      }
    }
  }, []);

  const syncElapsed = useCallback(() => {
    const startedAt = Number(safeGet(AD_START_KEY) || "0");
    if (!startedAt) return;

    const elapsed = Math.floor((Date.now() - startedAt) / 1000);
    const remaining = Math.max(0, REQUIRED_SECONDS - elapsed);
    setSecondsLeft(remaining);

    if (remaining === 0) {
      setCanContinue(true);
    }
  }, []);

  // Live countdown + visibility/focus return sync
  useEffect(() => {
    if (!isApk || unlocked || !adStarted || canContinue) return;

    const interval = window.setInterval(syncElapsed, 500);
    document.addEventListener("visibilitychange", syncElapsed);
    window.addEventListener("focus", syncElapsed);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", syncElapsed);
      window.removeEventListener("focus", syncElapsed);
    };
  }, [isApk, unlocked, adStarted, canContinue, syncElapsed]);

  if (!isApk || unlocked) return null;

  function handleOpenAd() {
    safeSet(AD_START_KEY, String(Date.now()));
    setAdStarted(true);
    setSecondsLeft(REQUIRED_SECONDS);
    setCanContinue(false);

    // Attempt to open ad externally without blocking the in-app timer
    try {
      window.open(DIRECT_LINK, "_blank", "noopener,noreferrer");
    } catch {
      // Timer still runs as fail-safe
    }
  }

  function handleUnlock() {
    const nextUnlockUntil = Date.now() + UNLOCK_DURATION_MS;
    safeSet(UNLOCK_KEY, String(nextUnlockUntil));
    safeRemove(AD_START_KEY);
    setUnlocked(true);
  }

  const progressPct = Math.min(
    100,
    Math.round(((REQUIRED_SECONDS - secondsLeft) / REQUIRED_SECONDS) * 100)
  );

  return (
    <div className="fixed inset-0 z-[9999] bg-[#0B0F19] flex items-center justify-center p-5">
      <div className="w-full max-w-sm rounded-2xl bg-[#131A2A] border border-slate-800 p-6 text-center space-y-5 shadow-2xl">
        <div
          className={`mx-auto w-14 h-14 rounded-2xl flex items-center justify-center border transition-colors ${
            canContinue
              ? "bg-emerald-500/15 border-emerald-500/30"
              : "bg-red-600/15 border-red-500/30"
          }`}
        >
          {canContinue ? (
            <CheckCircle2 className="w-7 h-7 text-emerald-400" />
          ) : (
            <Lock className="w-7 h-7 text-red-500" />
          )}
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-white">
            {canContinue ? "App Unlocked!" : "Unlock App for 24 Hours"}
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            {canContinue ? (
              "Timer complete ho gaya hai. Neeche button par click karke poore 24 ghante bina kisi ad ke enjoy karein."
            ) : (
              <>
                App use karne ke liye neeche button par click karein aur sirf{" "}
                <strong className="text-white">{REQUIRED_SECONDS} seconds</strong>{" "}
                wait karein. Uske baad 24 ghante ad-free chalega.
              </>
            )}
          </p>
        </div>

        {adStarted && !canContinue && (
          <div className="space-y-2.5 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30">
            <div className="flex items-center justify-between text-xs text-amber-200 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                Waiting...
              </span>
              <span className="font-bold text-amber-300">{secondsLeft}s left</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-amber-400 transition-all duration-300 ease-linear"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {canContinue ? (
          <button
            type="button"
            onClick={handleUnlock}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-[0.98] text-white font-bold text-sm shadow-lg shadow-emerald-600/30 transition"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Continue to App</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={handleOpenAd}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-red-600 hover:bg-red-500 active:scale-[0.98] text-white font-bold text-sm shadow-lg shadow-red-600/30 transition"
          >
            <ExternalLink className="w-4 h-4" />
            <span>
              {adStarted
                ? `Re-open Ad (${secondsLeft}s)`
                : `Open Ad (${REQUIRED_SECONDS} Seconds)`}
            </span>
          </button>
        )}

        <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Sirf 24 ghante mein 1 dafa • Uske baad 100% Ad-Free</span>
        </div>
      </div>
    </div>
  );
}
