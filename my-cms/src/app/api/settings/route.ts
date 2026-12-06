import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { requireAuth } from "@/middlewares/auth.middleware";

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
    const valueVi = String(body.valueVi ?? "").trim();
    const valueEn = String(body.valueEn ?? valueVi).trim();

    if (!key) {
      return NextResponse.json(
        { success: false, error: "Setting key is required" },
        { status: 400 }
      );
    }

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
    return NextResponse.json({ success: true, data });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 400 }
    );
  }
}
