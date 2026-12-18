import { NextRequest, NextResponse } from "next/server";
import { readMediaObject } from "@/lib/media-storage";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const key = searchParams.get("key");
  const isDownload = searchParams.get("download") === "1";
  if (!key) {
    return NextResponse.json({ error: "Missing key" }, { status: 400 });
  }

  try {
    const obj = await readMediaObject(key, req.headers.get("range") ?? undefined);
    const body = obj.Body;
    if (!body) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const headers: Record<string, string> = {
      "Content-Type": obj.ContentType || "application/octet-stream",
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "sandbox; default-src 'none'",
    };
    if (obj.AcceptRanges) headers["Accept-Ranges"] = obj.AcceptRanges;
    if (obj.ContentRange) headers["Content-Range"] = obj.ContentRange;
    if (obj.ContentLength !== undefined) headers["Content-Length"] = String(obj.ContentLength);

    if (isDownload) {
      const rawName = key.split("/").pop() || "company-profile";
      const cleanName = (rawName.replace(/^\d+-[a-z0-9]+-/, "") || rawName)
        .replace(/[^\x20-\x7e]|["\\]/g, "_");
      headers["Content-Disposition"] = `attachment; filename="${cleanName}"`;
    }

    return new NextResponse(body.transformToWebStream(), {
      status: obj.ContentRange ? 206 : 200,
      headers,
    });
  } catch (error) {
    if (error instanceof Error && error.name === "InvalidRange") {
      return NextResponse.json({ error: "Invalid byte range" }, { status: 416 });
    }
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }
}
