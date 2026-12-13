import type { MediaModel } from "@/models/media.model";

const imageTypes = ["image/png", "image/jpeg", "image/webp", "image/gif"];
export const imageAccept = imageTypes.join(",");

export async function uploadImage(file: File, folder: string): Promise<MediaModel> {
  if (!imageTypes.includes(file.type)) {
    throw new Error("Chọn ảnh PNG, JPEG, WebP hoặc GIF.");
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("folder", folder);

  const response = await fetch("/api/media", { method: "POST", body: formData });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result?.success) {
    throw new Error(result?.error || "Tải ảnh thất bại.");
  }

  return result.data;
}
