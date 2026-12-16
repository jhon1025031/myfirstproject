import { NextRequest, NextResponse } from "next/server";
import { getCatalogConfig } from "@/lib/config";
import { getOttById } from "@/lib/ott";
import { fetchOttTrending } from "@/lib/tmdb";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const ottId = searchParams.get("provider") || "netflix";
  const rawType = searchParams.get("type") || "all";
  const filter: "all" | "movie" | "tv" =
    rawType === "movie" || rawType === "tv" ? rawType : "all";

  try {
    const [config, ott] = await Promise.all([
      getCatalogConfig(),
      Promise.resolve(getOttById(ottId)),
    ]);

    const items = await fetchOttTrending(
      ott.providerId,
      ott.region,
      filter,
      config.blockedIds
    );

    return NextResponse.json({ ott, items });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to load OTT catalog";
    return NextResponse.json({ error: message, items: [] }, { status: 500 });
  }
}
