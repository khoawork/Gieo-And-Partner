import { NextRequest, NextResponse } from "next/server";
import { getFromR2 } from "@/lib/r2";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const key = searchParams.get("key");
  const isDownload = searchParams.get("download") === "1";
  if (!key) {
    return NextResponse.json({ error: "Missing key" }, { status: 400 });
  }

  try {
    const obj = await getFromR2(key);
    const body = obj.Body;
    if (!body) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const bytes = await body.transformToByteArray();
    const headers: Record<string, string> = {
      "Content-Type": obj.ContentType || "application/octet-stream",
      "Cache-Control": "public, max-age=31536000, immutable",
    };

    if (isDownload) {
      const rawName = key.split("/").pop() || "company-profile";
      const cleanName = rawName.replace(/^\d+-[a-z0-9]+-/, "") || rawName;
      headers["Content-Disposition"] = `attachment; filename="${cleanName}"`;
    }

    return new NextResponse(Buffer.from(bytes), { headers });
  } catch {
    return NextResponse.json({ error: "File not found in R2" }, { status: 404 });
  }
}
