import { NextRequest } from "next/server";
import { categoryController } from "@/controllers/category.controller";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  return categoryController.update(req, id);
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  return categoryController.remove(req, id);
}
