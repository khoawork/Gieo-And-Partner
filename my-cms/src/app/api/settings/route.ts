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

export async function POST(req: NextRequest) {
  const auth = await requireAuth(req, ["ADMIN", "EDITOR"]);
  if ("response" in auth) return auth.response;

  try {
    const body = await req.json();
    const key = String(body.key ?? "").trim();
    let valueVi = String(body.valueVi ?? "").trim();

    if (!key) {
      return NextResponse.json(
        { success: false, error: "Setting key is required" },
        { status: 400 }
      );
    }

    if (key === SITE_APPEARANCE_KEY) {
      const appearance = siteAppearanceSchema.parse(JSON.parse(valueVi));
      valueVi = JSON.stringify(appearance);
    }
    const valueEn = key === SITE_APPEARANCE_KEY
      ? valueVi
      : String(body.valueEn ?? valueVi).trim();

    const data = await siteSettingsRepository.upsert({ key, valueVi, valueEn });
    if (key === SITE_APPEARANCE_KEY) {
      revalidateTag(SITE_APPEARANCE_KEY, { expire: 0 });
    } else if (key === "hero_video_url") {
      revalidateTag(CMS_CACHE_TAGS.heroVideo, { expire: 0 });
    } else if (key.startsWith("page_")) {
      revalidateTag(CMS_CACHE_TAGS.pageSections, { expire: 0 });
    }
    return NextResponse.json({ success: true, data });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 400 }
    );
  }
}
