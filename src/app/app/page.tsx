import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  Maximize2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Download NetMirrorLive Android App (APK)",
  description:
    "Download the official NetMirrorLive Android APK for smooth, full-screen, popunder-free movie and TV series streaming.",
};

// Direct APK download link.
// VERIFIED 2026-12-15: the file at this URL was downloaded and inspected
// before wiring it in — genuine Capacitor wrapper of netmirrorlive.com
// (appId com.netmirrorlive.app, server url https://netmirrorlive.com only),
// signed with the standard Android debug key, INTERNET permission only,
// no native libs, no unknown hosts. SHA-256:
// 2f54cbfb53c1626934c70cdedc86369be7225cd11e2f6316ba4ae2116bb27c29
// (5,551,613 bytes). If the APK is ever rebuilt, re-check the new file
// and update the hash here before changing this URL.
const APK_DOWNLOAD_URL =
  "https://pub-fc55ef31a12344c4ac7e57a1e48178bc.r2.dev/app-debug.apk";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Built-in Popunder Blocker",
    desc: "Video player popups and unwanted external redirects are automatically blocked at the app level.",
  },
  {
    icon: Maximize2,
    title: "True Fullscreen & Auto-Landscape",
    desc: "Tap fullscreen on any video and your screen rotates automatically into edge-to-edge immersive mode.",
  },
  {
    icon: Zap,
    title: "Lightweight & Fast",
    desc: "Instant access to trending movies, TV shows, and OTT catalogs without opening a mobile browser.",
  },
  {
    icon: Sparkles,
    title: "Continue Watching Sync",
    desc: "Automatically remembers the exact movie or TV episode you left off on so you can resume in one tap.",
  },
];

const INSTALL_STEPS = [
  {
    step: "1",
    title: "Download the APK File",
    desc: 'Tap the "Download NetMirrorLive APK" button above to save the installer file to your Android device.',
  },
  {
    step: "2",
    title: "Allow Unknown Sources",
    desc: 'Open the downloaded file. If Android prompts you, tap Settings and enable "Allow from this source" for your browser.',
  },
  {
    step: "3",
    title: "Install & Start Watching",
    desc: 'Tap "Install", wait a few seconds, and open NetMirrorLive from your home screen—no account needed.',
  },
];

export default function AppDownloadPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-12">
      {/* Back Link */}
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-400 hover:text-white transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>

      {/* Hero Download Card */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#161F33] via-[#121929] to-[#1F121A] border border-slate-800 p-6 sm:p-10 shadow-2xl">
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-red-600/15 blur-3xl pointer-events-none" />

        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/15 border border-red-500/30 text-xs font-semibold text-red-400">
              <Smartphone className="w-3.5 h-3.5" />
              <span>Official Android App • v1.0</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              NetMirrorLive for Android
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Stream trending movies and TV series on your phone with a clean,
              cinema-grade fullscreen player and zero annoying player popunders.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={APK_DOWNLOAD_URL}
                download="NetMirrorLive.apk"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-red-600 hover:bg-red-500 active:scale-[0.98] text-white font-bold text-sm sm:text-base shadow-lg shadow-red-600/30 transition"
              >
                <Download className="w-5 h-5" />
                <span>Download NetMirrorLive APK</span>
              </a>
            </div>

            <p className="text-xs text-slate-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Direct Cloudflare CDN Download • Verified & Safe</span>
            </p>
          </div>

          {/* App Specs Box */}
          <div className="w-full md:w-72 shrink-0 rounded-2xl bg-[#0B0F19]/80 border border-slate-800 p-5 space-y-3 text-sm">
            <div className="flex items-center justify-between py-1.5 border-b border-slate-800/80">
              <span className="text-slate-400">App Name</span>
              <span className="font-semibold text-white">NetMirrorLive</span>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-slate-800/80">
              <span className="text-slate-400">Version</span>
              <span className="font-semibold text-white">1.0 (Latest)</span>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-slate-800/80">
              <span className="text-slate-400">Platform</span>
              <span className="font-semibold text-white">Android 7.0+</span>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-slate-800/80">
              <span className="text-slate-400">Price</span>
              <span className="font-semibold text-emerald-400">100% Free</span>
            </div>
            <div className="flex items-center justify-between py-1.5">
              <span className="text-slate-400">Account</span>
              <span className="font-semibold text-white">Not Required</span>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="space-y-5">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Why Use the Android App?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl bg-[#131A2A] border border-slate-800 p-5 space-y-2.5"
            >
              <div className="w-10 h-10 rounded-xl bg-red-600/15 border border-red-500/25 flex items-center justify-center">
                <Icon className="w-5 h-5 text-red-500" />
              </div>
              <h3 className="text-base font-bold text-white">{title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How to Install */}
      <section className="space-y-5">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          How to Install on Android
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {INSTALL_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl bg-[#131A2A] border border-slate-800 p-5 space-y-3"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-red-600 text-white font-bold text-sm">
                {item.step}
              </span>
              <h3 className="text-base font-bold text-white">{item.title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
