import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { CMS_CACHE_TAGS } from "@/lib/cms-cache";
import { siteSettingsRepository } from "@/repositories/site-settings.repository";
import { requireAuth } from "@/middlewares/auth.middleware";
import { SITE_APPEARANCE_KEY, siteAppearanceSchema } from "@/data/site-appearance";

export async function GET() {
  const data = await siteSettingsRepository.list().catch(() => []);
  return NextResponse.json({ success: true, data });
}

function parseSetting(input: unknown) {
  if (!input || typeof input !== "object") {
    throw new Error("Setting must be an object");
  }
  const body = input as { key?: unknown; valueVi?: unknown; valueEn?: unknown };
  const key = String(body.key ?? "").trim();
  if (!key) throw new Error("Setting key is required");

  const value = String(body.valueVi ?? "").trim();
  if (key === SITE_APPEARANCE_KEY) {
    const appearance = siteAppearanceSchema.parse(JSON.parse(value));
    const serialized = JSON.stringify(appearance);
    return { key, valueVi: serialized, valueEn: serialized };
  }
  return { key, valueVi: value, valueEn: String(body.valueEn ?? value).trim() };
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth(req, ["ADMIN", "EDITOR"]);
  if ("response" in auth) return auth.response;

  try {
    const body = await req.json();
    const isBatch = Array.isArray(body?.settings);
    const inputs: unknown[] = isBatch ? body.settings : [body];
    const settings = inputs.map(parseSetting);
    const keys = new Set(settings.map(({ key }) => key));
    if (!keys.size || keys.size !== settings.length) {
      throw new Error("Provide at least one setting with unique keys");
    }

    const data = await siteSettingsRepository.upsertMany(settings);
    if (keys.has(SITE_APPEARANCE_KEY)) {
      revalidateTag(SITE_APPEARANCE_KEY, { expire: 0 });
    }
    if (keys.has("hero_video_url")) {
      revalidateTag(CMS_CACHE_TAGS.heroVideo, { expire: 0 });
    }
    if (settings.some(({ key }) => key.startsWith("page_"))) {
      revalidateTag(CMS_CACHE_TAGS.pageSections, { expire: 0 });
    }
    return NextResponse.json({ success: true, data: isBatch ? data : data[0] });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 400 }
    );
  }
}
