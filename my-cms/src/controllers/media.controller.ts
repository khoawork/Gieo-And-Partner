import { NextRequest, NextResponse } from "next/server";
import { mediaService } from "@/services/media.service";
import { updateMediaSchema } from "@/validators/media.validator";
import { requireAuth } from "@/middlewares/auth.middleware";

export const mediaController = {
  async list(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const folder = searchParams.get("folder") ?? undefined;
    const search = searchParams.get("search") ?? undefined;
    const page = Number(searchParams.get("page") ?? "1");
    const limit = Number(searchParams.get("limit") ?? "24");

    const result = await mediaService.listMedia({ folder, search, page, limit });
    return NextResponse.json({
      success: true,
      data: result.items,
      meta: {
        total: result.total,
        page: result.page,
        limit: result.limit,
        totalPages: Math.ceil(result.total / result.limit),
      },
    });
  },

  async upload(req: NextRequest) {
    const auth = await requireAuth(req, ["ADMIN", "EDITOR", "AUTHOR"]);
    if ("response" in auth) return auth.response;

    try {
      const formData = await req.formData();
      const file = formData.get("file");
      if (!(file instanceof File)) {
        return NextResponse.json(
          { success: false, error: "No file provided" },
          { status: 400 }
        );
      }

      const folder = String(formData.get("folder") ?? "uploads");
      const altVi = formData.get("altVi") ? String(formData.get("altVi")) : undefined;
      const altEn = formData.get("altEn") ? String(formData.get("altEn")) : undefined;

      const media = await mediaService.uploadFile({
        file,
        folder,
        altVi,
        altEn,
        uploadedById: auth.user.userId,
      });

      return NextResponse.json({ success: true, data: media }, { status: 201 });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: (error as Error).message },
        { status: 400 }
      );
    }
  },

  async update(req: NextRequest, id: string) {
    const auth = await requireAuth(req, ["ADMIN", "EDITOR"]);
    if ("response" in auth) return auth.response;

    try {
      const body = await req.json();
      const parsed = updateMediaSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input" },
          { status: 400 }
        );
      }
      const updated = await mediaService.updateMedia(id, parsed.data);
      return NextResponse.json({ success: true, data: updated });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: (error as Error).message },
        { status: 400 }
      );
    }
  },

  async remove(req: NextRequest, id: string) {
    const auth = await requireAuth(req, ["ADMIN", "EDITOR"]);
    if ("response" in auth) return auth.response;

    try {
      await mediaService.deleteMedia(id);
      return NextResponse.json({ success: true });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: (error as Error).message },
        { status: 400 }
      );
    }
  },
};
