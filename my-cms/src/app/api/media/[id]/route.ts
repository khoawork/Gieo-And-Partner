import { NextRequest } from "next/server";
import { mediaController } from "@/controllers/media.controller";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  return mediaController.update(req, id);
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  return mediaController.remove(req, id);
}
