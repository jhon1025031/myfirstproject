"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Lock,
  Play,
  ShieldCheck,
} from "lucide-react";

const DIRECT_LINK = "https://auctionr.org/4/087d2a640cbe34df290b6e077a4d50d7";
const REQUIRED_SECONDS = 20;
const UNLOCK_DURATION_MS = 24 * 60 * 60 * 1000; // 24 Hours

// Temporary testing flags: set FORCE_RESET_ON_MOUNT = false after testing
const FORCE_RESET_ON_MOUNT = true;
const GATE_VERSION = "v4_test";

const UNLOCK_KEY = `netmirror_apk_unlocked_until_${GATE_VERSION}`;
const AD_LAUNCH_KEY = `netmirror_apk_ad_launched_at_${GATE_VERSION}`;
const AD_LEFT_KEY = `netmirror_apk_ad_left_at_${GATE_VERSION}`;

function isCapacitorApk(): boolean {
  if (typeof window === "undefined") return false;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const cap = (window as any).Capacitor;
  return Boolean(cap && (cap.isNativePlatform?.() || cap.platform === "android"));
}

function readStorage(key: string): string | null {
  try {
    const val = window.localStorage.getItem(key);
    if (val !== null) return val;
  } catch {
    // Fallback to cookie below
  }
  try {
    const match = document.cookie.match(new RegExp(`(?:^|; )${key}=([^;]*)`));
    return match ? decodeURIComponent(match[1]) : null;
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string, maxAgeSeconds: number): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Fallback to cookie below
  }
  try {
    document.cookie = `${key}=${encodeURIComponent(value)}; path=/; max-age=${maxAgeSeconds}; SameSite=Lax`;
  } catch {
    // Ignore cookie restrictions
  }
}

function clearStorage(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore
  }
  try {
    document.cookie = `${key}=; path=/; max-age=0; SameSite=Lax`;
  } catch {
    // Ignore
  }
}

export function resetApkGateStorage(): void {
  if (typeof window === "undefined") return;
  for (const key of [UNLOCK_KEY, AD_LAUNCH_KEY, AD_LEFT_KEY]) {
    clearStorage(key);
  }
}

export default function ApkAdGate() {
  const [isApk, setIsApk] = useState(false);
  const [unlocked, setUnlocked] = useState(true);
  const [adLaunched, setAdLaunched] = useState(false);
  const [leftApp, setLeftApp] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const evaluateState = useCallback(() => {
    const savedUntil = Number(readStorage(UNLOCK_KEY) || "0");
    if (savedUntil > Date.now()) {
      setUnlocked(true);
      return;
    }

    setUnlocked(false);

    const launchedAt = Number(readStorage(AD_LAUNCH_KEY) || "0");
    const leftAt = Number(readStorage(AD_LEFT_KEY) || "0");

    if (!launchedAt) {
      setAdLaunched(false);
      setLeftApp(false);
      setElapsedSeconds(0);
      return;
    }

    setAdLaunched(true);
    if (leftAt > 0) {
      setLeftApp(true);
    }

    const anchor = leftAt > 0 ? leftAt : launchedAt;
    if (leftAt > 0 || document.visibilityState === "visible") {
      const secs = Math.max(0, Math.floor((Date.now() - anchor) / 1000));
      setElapsedSeconds(secs);
    }
  }, []);

  useEffect(() => {
    const native = isCapacitorApk();
    setIsApk(native);
    if (!native) return;

    if (FORCE_RESET_ON_MOUNT) {
      resetApkGateStorage();
    }

    evaluateState();
  }, [evaluateState]);

  useEffect(() => {
    if (!isApk || unlocked || !adLaunched) return;

    const handleVisibilityOrBlur = () => {
      const launchedAt = Number(readStorage(AD_LAUNCH_KEY) || "0");
      if (!launchedAt) return;

      if (document.visibilityState === "hidden") {
        if (!readStorage(AD_LEFT_KEY)) {
          writeStorage(AD_LEFT_KEY, String(Date.now()), 3600);
        }
        setLeftApp(true);
      } else {
        evaluateState();
      }
    };

    const interval = window.setInterval(evaluateState, 500);
    document.addEventListener("visibilitychange", handleVisibilityOrBlur);
    window.addEventListener("blur", handleVisibilityOrBlur);
    window.addEventListener("focus", evaluateState);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibilityOrBlur);
      window.removeEventListener("blur", handleVisibilityOrBlur);
      window.removeEventListener("focus", evaluateState);
    };
  }, [isApk, unlocked, adLaunched, evaluateState]);

  if (!isApk || unlocked) return null;

  const canContinue = adLaunched && leftApp && elapsedSeconds >= REQUIRED_SECONDS;
  const secondsLeft = Math.max(0, REQUIRED_SECONDS - elapsedSeconds);
  const progressPct = Math.min(100, Math.round((elapsedSeconds / REQUIRED_SECONDS) * 100));

  function handleOpenAd() {
    setErrorMsg(null);
    const now = Date.now();
    writeStorage(AD_LAUNCH_KEY, String(now), 3600);
    clearStorage(AD_LEFT_KEY);
    setAdLaunched(true);
    setLeftApp(false);
    setElapsedSeconds(0);

    try {
      const anchor = document.createElement("a");
      anchor.href = DIRECT_LINK;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();

      window.setTimeout(() => {
        if (document.visibilityState === "visible") {
          window.location.assign(DIRECT_LINK);
        }
      }, 600);
    } catch {
      window.location.assign(DIRECT_LINK);
    }
  }

  function handleUnlock() {
    if (!canContinue) {
      setErrorMsg(
        `Pehle Open Ad par click karein, ad page khule, aur ${REQUIRED_SECONDS} seconds baad wapas aayein.`
      );
      return;
    }
    const nextUnlockUntil = Date.now() + UNLOCK_DURATION_MS;
    writeStorage(UNLOCK_KEY, String(nextUnlockUntil), 24 * 60 * 60);
    clearStorage(AD_LAUNCH_KEY);
    clearStorage(AD_LEFT_KEY);
    setUnlocked(true);
  }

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
            App use karne ke liye neeche button par click karein aur ad page ko{" "}
            <strong className="text-white">{REQUIRED_SECONDS} seconds</strong> tak open rakhein.
            Uske baad 24 ghante ad-free chalega.
          </p>
        </div>

        {errorMsg && (
          <div className="flex items-start gap-2 text-left p-3 rounded-xl bg-red-950/50 border border-red-500/40 text-xs text-red-200">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {adLaunched && !canContinue && (
          <div className="space-y-2.5 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30">
            <div className="flex items-center justify-between text-xs text-amber-200 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                {leftApp ? "Ad timer running..." : "Ad page open karein..."}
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
              {adLaunched
                ? `Open Ad Again (${secondsLeft}s)`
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
