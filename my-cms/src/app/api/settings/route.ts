import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { supabase } from "@/lib/supabase";
import { requireAuth } from "@/middlewares/auth.middleware";
import { SITE_APPEARANCE_KEY, siteAppearanceSchema } from "@/data/site-appearance";

export async function GET() {
  const { data, error } = await supabase
    .from("gieo_site_settings")
    .select("*");
  if (error) {
    return NextResponse.json({ success: true, data: [] });
  }
  return NextResponse.json({ success: true, data: data ?? [] });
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

    const { data, error } = await supabase
      .from("gieo_site_settings")
      .upsert(
        {
          key,
          valueVi,
          valueEn,
          updatedAt: new Date().toISOString(),
        },
        { onConflict: "key" }
      )
      .select("*")
      .single();

    if (error) throw new Error(error.message);
    if (key === SITE_APPEARANCE_KEY) {
      revalidateTag(SITE_APPEARANCE_KEY, { expire: 0 });
    }
    revalidateTag("cms-data", "max");
    revalidatePath("/", "layout");
    return NextResponse.json({ success: true, data });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 400 }
    );
  }
}
