"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Lock,
  Play,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

const DIRECT_LINK = "https://auctionr.org/4/087d2a640cbe34df290b6e077a4d50d7";
const REQUIRED_SECONDS = 20;
const UNLOCK_DURATION_MS = 24 * 60 * 60 * 1000;

// Testing ke liye true rakho; live users ke liye false kar dena
const FORCE_RESET_ON_MOUNT = true;
const GATE_VERSION = "v5_ad_view";

const UNLOCK_KEY = `netmirror_apk_unlocked_${GATE_VERSION}`;
const AD_SESSION_KEY = `netmirror_apk_ad_session_${GATE_VERSION}`;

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
    // Ignore WebView storage restrictions
  }
}

function safeRemove(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore WebView storage restrictions
  }
}

export default function ApkAdGate() {
  const [isApk, setIsApk] = useState(false);
  const [unlocked, setUnlocked] = useState(true);
  const [adActive, setAdActive] = useState(false);
  const [iframeFailed, setIframeFailed] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(REQUIRED_SECONDS);
  const [canContinue, setCanContinue] = useState(false);
  const startedAtRef = useRef<number>(0);

  const tick = useCallback(() => {
    const start = startedAtRef.current || Number(safeGet(AD_SESSION_KEY) || "0");
    if (!start) return;
    startedAtRef.current = start;

    const elapsed = Math.floor((Date.now() - start) / 1000);
    const left = Math.max(0, REQUIRED_SECONDS - elapsed);
    setSecondsLeft(left);

    if (left === 0) {
      setCanContinue(true);
    }
  }, []);

  useEffect(() => {
    const native = isCapacitorApk();
    setIsApk(native);
    if (!native) return;

    if (FORCE_RESET_ON_MOUNT) {
      safeRemove(UNLOCK_KEY);
      safeRemove(AD_SESSION_KEY);
      setUnlocked(false);
      return;
    }

    const savedUntil = Number(safeGet(UNLOCK_KEY) || "0");
    if (savedUntil > Date.now()) {
      setUnlocked(true);
      return;
    }

    setUnlocked(false);
    const savedSession = Number(safeGet(AD_SESSION_KEY) || "0");
    if (savedSession > 0) {
      startedAtRef.current = savedSession;
      setAdActive(true);
      tick();
    }
  }, [tick]);

  useEffect(() => {
    if (!isApk || unlocked || !adActive || canContinue) return;

    const id = window.setInterval(tick, 500);
    document.addEventListener("visibilitychange", tick);
    window.addEventListener("focus", tick);

    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
      window.removeEventListener("focus", tick);
    };
  }, [isApk, unlocked, adActive, canContinue, tick]);

  if (!isApk || unlocked) return null;

  function startAdFlow(openExternal: boolean) {
    const now = Date.now();
    startedAtRef.current = now;
    safeSet(AD_SESSION_KEY, String(now));
    setAdActive(true);
    setIframeFailed(false);
    setSecondsLeft(REQUIRED_SECONDS);
    setCanContinue(false);

    if (openExternal) {
      try {
        window.open(DIRECT_LINK, "_blank", "noopener,noreferrer");
      } catch {
        // Fallback stays in-app iframe
      }
    }
  }

  function handleUnlock() {
    if (!canContinue) return;
    safeSet(UNLOCK_KEY, String(Date.now() + UNLOCK_DURATION_MS));
    safeRemove(AD_SESSION_KEY);
    setUnlocked(true);
  }

  const progressPct = Math.min(
    100,
    Math.round(((REQUIRED_SECONDS - secondsLeft) / REQUIRED_SECONDS) * 100)
  );

  return (
    <div className="fixed inset-0 z-[9999] bg-[#0B0F19] flex flex-col">
      {/* Top Timer / Status Bar */}
      <div className="bg-[#131A2A] border-b border-slate-800 px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
              canContinue
                ? "bg-emerald-500/15 border-emerald-500/30"
                : "bg-red-600/15 border-red-500/30"
            }`}
          >
            {canContinue ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            ) : (
              <Lock className="w-5 h-5 text-red-500" />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-extrabold text-white truncate">
              {canContinue ? "Ad Complete — App Unlocked" : "Sponsored Ad (24h Unlock)"}
            </p>
            <p className="text-[11px] text-slate-400 truncate">
              {canContinue
                ? "Neeche Continue to App dabayein"
                : adActive
                  ? `${secondsLeft}s baad Continue to App khulega`
                  : "Pehle ad load/open karein"}
            </p>
          </div>
        </div>

        {canContinue ? (
          <button
            type="button"
            onClick={handleUnlock}
            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Continue to App</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => startAdFlow(true)}
            className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>{adActive ? `Re-open (${secondsLeft}s)` : "Open Ad"}</span>
          </button>
        )}
      </div>

      {/* Progress Line */}
      <div className="w-full h-1.5 bg-slate-900">
        <div
          className={`h-full transition-all duration-300 ${
            canContinue ? "bg-emerald-500" : "bg-amber-400"
          }`}
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Direct Link Ad Stage */}
      <div className="relative flex-1 bg-slate-950">
        {!adActive ? (
          <div className="h-full flex items-center justify-center p-6 text-center">
            <div className="max-w-sm rounded-2xl bg-[#131A2A] border border-slate-800 p-6 space-y-4">
              <p className="text-base font-bold text-white">
                24 Ghante Ad-Free Ke Liye Ad Dekhein
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">
                Neeche button dabate hi direct link ad yahan load hoga aur upar{" "}
                <strong className="text-white">{REQUIRED_SECONDS}s</strong> timer chalega.
              </p>
              <button
                type="button"
                onClick={() => startAdFlow(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm"
              >
                <Clock className="w-4 h-4" />
                <span>Load Ad & Start {REQUIRED_SECONDS}s Timer</span>
              </button>
              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>24 hours mein sirf 1 dafa</span>
              </div>
            </div>
          </div>
        ) : (
          <>
            <iframe
              src={DIRECT_LINK}
              title="Sponsored Ad"
              className="w-full h-full border-0 bg-white"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              onError={() => setIframeFailed(true)}
            />
            {iframeFailed && (
              <div className="absolute inset-0 bg-[#0B0F19]/95 flex flex-col items-center justify-center p-6 text-center gap-3">
                <p className="text-sm text-slate-200">
                  Ad network ne iframe embed block kar diya hai.
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => startAdFlow(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-red-600 text-white text-xs font-bold"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open in Browser</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIframeFailed(false)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-800 text-white text-xs font-bold"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Retry</span>
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
