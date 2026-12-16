import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  Film,
  History,
  PlayCircle,
  Smartphone,
  Tv,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Download NetMirrorLive App — Free HD Movies & TV Shows",
  description:
    "Download the NetMirrorLive Android app to stream the latest movies, trending TV series, and top OTT shows in smooth HD quality for free.",
};

const APK_DOWNLOAD_URL =
  "https://pub-fc55ef31a12344c4ac7e57a1e48178bc.r2.dev/app-debug.apk";

const FEATURES = [
  {
    icon: PlayCircle,
    title: "Crisp HD & Full HD Streaming",
    desc: "Enjoy the latest blockbusters and trending series in sharp, smooth quality with fast loading.",
  },
  {
    icon: Tv,
    title: "All Top OTT Shows in One App",
    desc: "Discover trending movies, web series, and daily updated hits from across top streaming platforms.",
  },
  {
    icon: Film,
    title: "Smooth Full-Screen Experience",
    desc: "Clean, distraction-free cinema mode built for comfortable watching on any Android phone.",
  },
  {
    icon: History,
    title: "Continue Watching",
    desc: "Automatically saves what you are watching so you can jump right back into your movie or episode.",
  },
];

const INSTALL_STEPS = [
  {
    step: "1",
    title: "Download the App",
    desc: 'Tap the "Download NetMirrorLive App" button above to save the Android installer to your phone.',
  },
  {
    step: "2",
    title: "Allow Installation",
    desc: 'Open the downloaded file. If prompted by Android, tap Settings and enable "Allow from this source".',
  },
  {
    step: "3",
    title: "Install & Start Watching",
    desc: 'Tap "Install", open NetMirrorLive from your home screen, and start streaming for free—no account needed.',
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
              <span>Official Android App • Free</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              Stream Unlimited Movies & TV Shows in HD
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Watch the newest movies, binge-worthy series, and trending OTT
              releases in one smooth Android app—completely free, with no
              sign-up required.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={APK_DOWNLOAD_URL}
                download="NetMirrorLive.apk"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-red-600 hover:bg-red-500 active:scale-[0.98] text-white font-bold text-sm sm:text-base shadow-lg shadow-red-600/30 transition"
              >
                <Download className="w-5 h-5" />
                <span>Download NetMirrorLive App</span>
              </a>
            </div>

            <p className="text-xs text-slate-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Free Direct Download • Safe & Lightweight</span>
            </p>
          </div>

          {/* App Info Box */}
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
              <span className="text-slate-400">Sign-Up</span>
              <span className="font-semibold text-white">Not Required</span>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="space-y-5">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Everything You Need for Mobile Streaming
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
