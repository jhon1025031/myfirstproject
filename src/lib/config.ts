import fs from "fs/promises";
import path from "path";
import { CatalogConfig } from "@/types/media";

const CONFIG_PATH = path.join(process.cwd(), "data", "catalog-config.json");

const FALLBACK_CONFIG: CatalogConfig = {
  siteName: "StreamFlix",
  hero: {
    mediaType: "tv",
    tmdbId: 1396,
    defaultSeason: 1,
    defaultEpisode: 1,
  },
  pinnedItems: [],
  blockedIds: [],
  rows: [
    {
      id: "trending-all",
      title: "Trending Now",
      type: "trending",
      mediaType: "all",
      enabled: true,
    },
  ],
};

export async function getCatalogConfig(): Promise<CatalogConfig> {
  try {
    const raw = await fs.readFile(CONFIG_PATH, "utf-8");
    return JSON.parse(raw) as CatalogConfig;
  } catch {
    return FALLBACK_CONFIG;
  }
}

export async function saveCatalogConfig(nextConfig: CatalogConfig): Promise<void> {
  await fs.mkdir(path.dirname(CONFIG_PATH), { recursive: true });
  await fs.writeFile(CONFIG_PATH, JSON.stringify(nextConfig, null, 2), "utf-8");
}
