export interface MediaModel {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  r2Key: string;
  url: string;
  altVi: string | null;
  altEn: string | null;
  folder: string;
  uploadedById: string | null;
  uploadedByName: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface MediaWithUser {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  r2Key: string;
  url: string;
  altVi: string | null;
  altEn: string | null;
  folder: string;
  uploadedById: string | null;
  createdAt: string | Date;
  updatedAt: string | Date;
  uploadedBy?: { id: string; name: string } | null;
}

export function toMediaModel(media: MediaWithUser): MediaModel {
  return {
    id: media.id,
    filename: media.filename,
    originalName: media.originalName,
    mimeType: media.mimeType,
    size: media.size,
    r2Key: media.r2Key,
    url: media.url,
    altVi: media.altVi,
    altEn: media.altEn,
    folder: media.folder,
    uploadedById: media.uploadedById,
    uploadedByName: media.uploadedBy?.name ?? null,
    createdAt: new Date(media.createdAt),
    updatedAt: new Date(media.updatedAt),
  };
}
