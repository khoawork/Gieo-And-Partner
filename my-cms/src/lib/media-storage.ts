import { DeleteObjectCommand, GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { deleteFromR2, getFromR2, uploadToR2 } from "@/lib/r2";

const endpoint = process.env.MEDIA_S3_ENDPOINT?.trim();
const bucket = process.env.MEDIA_S3_BUCKET?.trim();
const publicUrl = process.env.MEDIA_S3_PUBLIC_URL?.trim().replace(/\/+$/, "");
const s3KeyPrefix = "vietnix:";
const objectPrefix = "gieo-media/";
let client: S3Client | undefined;

export const mediaStorageInfo = {
  provider: endpoint ? "Vietnix Object Storage" : "Cloudflare R2",
  bucket: endpoint ? bucket : process.env.R2_BUCKET_NAME,
  publicUrl: endpoint ? publicUrl : process.env.R2_PUBLIC_URL,
};

function getVietnixStorage() {
  const accessKeyId = process.env.MEDIA_S3_ACCESS_KEY_ID?.trim();
  const secretAccessKey = process.env.MEDIA_S3_SECRET_ACCESS_KEY?.trim();
  if (!endpoint || !bucket || !accessKeyId || !secretAccessKey) {
    throw new Error("Vietnix Object Storage chưa được cấu hình đầy đủ.");
  }

  client ??= new S3Client({
    endpoint,
    region: process.env.MEDIA_S3_REGION?.trim() || "vn-hcm-1",
    forcePathStyle: true,
    credentials: { accessKeyId, secretAccessKey },
    requestChecksumCalculation: "WHEN_REQUIRED",
    responseChecksumValidation: "WHEN_REQUIRED",
  });
  return { client, bucket };
}

function vietnixObjectKey(key: string) {
  const objectKey = key.slice(s3KeyPrefix.length);
  if (!objectKey.startsWith(objectPrefix) || objectKey.length === objectPrefix.length) {
    throw new Error("Invalid media key");
  }
  return objectKey;
}

export async function uploadMediaObject(params: { key: string; buffer: Buffer; contentType: string }) {
  if (!endpoint) return uploadToR2(params);

  const storage = getVietnixStorage();
  const objectKey = objectPrefix + params.key;
  await storage.client.send(new PutObjectCommand({
    Bucket: storage.bucket,
    Key: objectKey,
    Body: params.buffer,
    ContentType: params.contentType,
  }));

  const key = s3KeyPrefix + objectKey;
  const url = publicUrl
    ? `${publicUrl}/${objectKey.split("/").map(encodeURIComponent).join("/")}`
    : `/api/media/file?key=${encodeURIComponent(key)}`;

  return { key, url, bucket: storage.bucket };
}

export async function readMediaObject(key: string, range?: string) {
  if (!key.startsWith(s3KeyPrefix)) return getFromR2(key, range);

  const storage = getVietnixStorage();
  return storage.client.send(new GetObjectCommand({
    Bucket: storage.bucket,
    Key: vietnixObjectKey(key),
    Range: range,
  }));
}

export async function deleteMediaObject(key: string) {
  if (!key.startsWith(s3KeyPrefix)) return deleteFromR2(key);

  const storage = getVietnixStorage();
  await storage.client.send(new DeleteObjectCommand({
    Bucket: storage.bucket,
    Key: vietnixObjectKey(key),
  }));
}
