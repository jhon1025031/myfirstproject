import { NextRequest, NextResponse } from "next/server";
import { getCatalogConfig, saveCatalogConfig } from "@/lib/config";
import { CatalogConfig } from "@/types/media";

export async function GET() {
  const config = await getCatalogConfig();
  return NextResponse.json(config);
}

export async function POST(request: NextRequest) {
  const expectedPassword = process.env.ADMIN_PASSWORD || "changeme123";
  const providedPassword = request.headers.get("x-admin-password") || "";

  if (providedPassword !== expectedPassword) {
    return NextResponse.json({ error: "Invalid admin password" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as CatalogConfig;
    if (!body || !body.hero || !Array.isArray(body.rows)) {
      return NextResponse.json({ error: "Invalid catalog payload" }, { status: 400 });
    }
    await saveCatalogConfig(body);
    return NextResponse.json({ ok: true, config: body });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to save config";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
