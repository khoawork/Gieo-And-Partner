import { NextRequest } from "next/server";
import { mediaController } from "@/controllers/media.controller";

export async function GET(req: NextRequest) {
  return mediaController.list(req);
}

export async function POST(req: NextRequest) {
  return mediaController.upload(req);
}
