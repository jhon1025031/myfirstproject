import { NextRequest, NextResponse } from "next/server";
import { fetchSeasonEpisodes } from "@/lib/tmdb";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const tvId = searchParams.get("tvId");
  const season = Number(searchParams.get("season") || 1);

  if (!tvId) {
    return NextResponse.json({ error: "tvId is required" }, { status: 400 });
  }

  try {
    const episodes = await fetchSeasonEpisodes(tvId, season);
    return NextResponse.json({ episodes });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to fetch episodes";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
