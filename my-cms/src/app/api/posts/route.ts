import { NextRequest } from "next/server";
import { postController } from "@/controllers/post.controller";

export async function GET(req: NextRequest) {
  return postController.list(req);
}

export async function POST(req: NextRequest) {
  return postController.create(req);
}
