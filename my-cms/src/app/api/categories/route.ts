import { NextRequest } from "next/server";
import { categoryController } from "@/controllers/category.controller";

export async function GET(req: NextRequest) {
  return categoryController.list(req);
}

export async function POST(req: NextRequest) {
  return categoryController.create(req);
}
