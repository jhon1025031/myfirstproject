export interface OttPlatform {
  id: string;
  name: string;
  shortName: string;
  providerId: string;
  region: string;
  accent: string;
  glow: string;
}

export const OTT_PLATFORMS: OttPlatform[] = [
  {
    id: "netflix",
    name: "Netflix",
    shortName: "N",
    providerId: "8",
    region: "US",
    accent: "from-red-600 to-red-800",
    glow: "shadow-red-600/35 border-red-500/80",
  },
  {
    id: "prime",
    name: "Prime Video",
    shortName: "PRIME",
    providerId: "9",
    region: "US",
    accent: "from-sky-500 to-blue-700",
    glow: "shadow-sky-500/35 border-sky-400/80",
  },
  {
    id: "disney",
    name: "Disney+",
    shortName: "D+",
    providerId: "337",
    region: "US",
    accent: "from-blue-600 to-indigo-800",
    glow: "shadow-blue-500/35 border-blue-400/80",
  },
  {
    id: "max",
    name: "HBO Max",
    shortName: "MAX",
    providerId: "1899",
    region: "US",
    accent: "from-purple-600 to-indigo-900",
    glow: "shadow-purple-500/35 border-purple-400/80",
  },
  {
    id: "appletv",
    name: "Apple TV+",
    shortName: "TV+",
    providerId: "350",
    region: "US",
    accent: "from-zinc-700 to-zinc-900",
    glow: "shadow-white/20 border-white/60",
  },
  {
    id: "hulu",
    name: "Hulu",
    shortName: "HULU",
    providerId: "15",
    region: "US",
    accent: "from-emerald-500 to-green-700",
    glow: "shadow-emerald-500/35 border-emerald-400/80",
  },
  {
    id: "paramount",
    name: "Paramount+",
    shortName: "P+",
    providerId: "531",
    region: "US",
    accent: "from-blue-500 to-cyan-700",
    glow: "shadow-cyan-500/35 border-cyan-400/80",
  },
  {
    id: "crunchyroll",
    name: "Crunchyroll",
    shortName: "CR",
    providerId: "283",
    region: "US",
    accent: "from-orange-500 to-amber-600",
    glow: "shadow-orange-500/35 border-orange-400/80",
  },
  {
    id: "hotstar",
    name: "JioHotstar",
    shortName: "HOT",
    providerId: "122",
    region: "IN",
    accent: "from-cyan-500 to-blue-700",
    glow: "shadow-cyan-500/35 border-cyan-400/80",
  },
  {
    id: "sonyliv",
    name: "SonyLIV",
    shortName: "LIV",
    providerId: "237",
    region: "IN",
    accent: "from-fuchsia-600 to-purple-800",
    glow: "shadow-fuchsia-500/35 border-fuchsia-400/80",
  },
  {
    id: "zee5",
    name: "ZEE5",
    shortName: "Z5",
    providerId: "232",
    region: "IN",
    accent: "from-violet-600 to-pink-700",
    glow: "shadow-violet-500/35 border-violet-400/80",
  },
];

export function getOttById(id: string): OttPlatform {
  return OTT_PLATFORMS.find((p) => p.id === id) || OTT_PLATFORMS[0];
}
