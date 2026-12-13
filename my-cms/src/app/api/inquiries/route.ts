import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { requireAuth } from "@/middlewares/auth.middleware";
import { mediaService } from "@/services/media.service";

export async function GET(req: NextRequest) {
  const auth = await requireAuth(req, ["ADMIN", "EDITOR"]);
  if ("response" in auth) return auth.response;

  const { data, error } = await supabase
    .from("gieo_inquiries")
    .select("*")
    .order("createdAt", { ascending: false });

  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
  return NextResponse.json({ success: true, data: data ?? [] });
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const fullName = String(formData.get("fullName") ?? "").trim();
    const company = String(formData.get("company") ?? "").trim() || null;
    const phone = String(formData.get("phone") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const services = String(formData.get("services") ?? "").trim();
    const budget = String(formData.get("budget") ?? "").trim() || null;
    const timeline = String(formData.get("timeline") ?? "").trim() || null;
    const brief = String(formData.get("brief") ?? "").trim();
    const consent = formData.get("consent") === "true";
    const file = formData.get("attachment");

    if (!fullName || !phone || !email || !services || !brief || !consent) {
      return NextResponse.json(
        { success: false, error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    let attachmentUrl = String(formData.get("attachmentUrl") ?? "").trim() || null;
    if (file instanceof File && file.size > 0) {
      const uploaded = await mediaService.uploadFile({
        file,
        folder: "inquiries",
      });
      attachmentUrl = uploaded.url;
    }

    const { data: created, error } = await supabase
      .from("gieo_inquiries")
      .insert({
        fullName,
        company,
        phone,
        email,
        services,
        budget,
        timeline,
        brief,
        attachmentUrl,
        consent,
      })
      .select("*")
      .single();

    if (error) throw new Error(error.message);

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 400 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAuth(req, ["ADMIN", "EDITOR"]);
  if ("response" in auth) return auth.response;

  try {
    const body = await req.json();
    const id = String(body.id ?? "").trim();
    const status = String(body.status ?? "").trim();
    if (!id || !status) {
      return NextResponse.json(
        { success: false, error: "Missing id or status" },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("gieo_inquiries")
      .update({ status })
      .eq("id", id)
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
