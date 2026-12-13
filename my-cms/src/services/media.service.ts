import { mediaRepository } from "@/repositories/media.repository";
import { toMediaModel, type MediaModel } from "@/models/media.model";
import { deleteFromR2, uploadToR2 } from "@/lib/r2";
import type { UpdateMediaInput } from "@/validators/media.validator";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/svg+xml",
  "video/mp4",
  "video/webm",
  "video/ogg",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/zip",
  "application/x-zip-compressed",
]);

const MAX_FILE_SIZE_BYTES = 50 * 1024 * 1024; // 50MB

function sanitizeFilename(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9.\-_]/g, "-")
    .replace(/-+/g, "-");
}

export const mediaService = {
  async listMedia(params: {
    folder?: string;
    search?: string;
    page?: number;
    limit?: number;
  }): Promise<{ items: MediaModel[]; total: number; page: number; limit: number }> {
    const page = Math.max(1, params.page ?? 1);
    const limit = Math.min(60, Math.max(1, params.limit ?? 24));
    const [rows, total] = await mediaRepository.findMany({ ...params, page, limit });
    return {
      items: rows.map(toMediaModel),
      total,
      page,
      limit,
    };
  },

  async uploadFile(params: {
    file: File;
    folder?: string;
    altVi?: string;
    altEn?: string;
    uploadedById?: string;
  }): Promise<MediaModel> {
    const { file } = params;
    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      throw new Error(`Unsupported file type: ${file.type}`);
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      throw new Error("File size exceeds 50MB limit");
    }

    const folder = (params.folder || "uploads").replace(/[^a-z0-9/_-]/gi, "");
    const safeName = sanitizeFilename(file.name || "file");
    const uniqueName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safeName}`;
    const r2Key = `${folder}/${uniqueName}`;

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const { url } = await uploadToR2({
      buffer,
      key: r2Key,
      contentType: file.type,
    });

    const created = await mediaRepository.create({
      filename: uniqueName,
      originalName: file.name,
      mimeType: file.type,
      size: file.size,
      r2Key,
      url,
      altVi: params.altVi || null,
      altEn: params.altEn || null,
      folder,
      uploadedById: params.uploadedById || null,
    });

    return toMediaModel(created);
  },

  async updateMedia(id: string, input: UpdateMediaInput): Promise<MediaModel> {
    const existing = await mediaRepository.findById(id);
    if (!existing) {
      throw new Error("Media not found");
    }
    const updated = await mediaRepository.update(id, input);
    return toMediaModel(updated);
  },

  async deleteMedia(id: string): Promise<void> {
    const existing = await mediaRepository.findById(id);
    if (!existing) {
      throw new Error("Media not found");
    }
    try {
      await deleteFromR2(existing.r2Key);
    } catch {
      // Continue DB deletion even if R2 object was already removed
    }
    await mediaRepository.delete(id);
  },
};
