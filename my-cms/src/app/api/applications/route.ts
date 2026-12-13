import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { requireAuth } from "@/middlewares/auth.middleware";
import { mediaService } from "@/services/media.service";

export async function GET(req: NextRequest) {
  const auth = await requireAuth(req, ["ADMIN", "EDITOR"]);
  if ("response" in auth) return auth.response;

  const { data, error } = await supabase
    .from("gieo_job_applications")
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
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const position = String(formData.get("position") ?? "").trim();
    const portfolioUrl = String(formData.get("portfolioUrl") ?? "").trim() || null;
    const about = String(formData.get("about") ?? "").trim() || null;
    const consent = formData.get("consent") === "true";
    const cvFile = formData.get("cv");

    if (!fullName || !email || !phone || !position || !consent || !(cvFile instanceof File) || cvFile.size === 0) {
      return NextResponse.json(
        { success: false, error: "Please complete all required fields and attach your CV." },
        { status: 400 }
      );
    }

    const uploadedCv = await mediaService.uploadFile({
      file: cvFile,
      folder: "careers-cv",
    });

    const { data: created, error } = await supabase
      .from("gieo_job_applications")
      .insert({
        fullName,
        email,
        phone,
        position,
        cvUrl: uploadedCv.url,
        portfolioUrl,
        about,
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
      .from("gieo_job_applications")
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
