import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
  GetObjectCommand,
  ListBucketsCommand,
} from "@aws-sdk/client-s3";

const ACCOUNT_ID = process.env.ACCOUNT_ID ?? "";
const ACCESS_KEY_ID = process.env.ACCESS_KEY_ID ?? "";
const SECRET_ACCESS_KEY = process.env.SECRET_ACCESS_KEY ?? "";
const DEFAULT_BUCKET = process.env.R2_BUCKET_NAME ?? "gieo-partner-media";
const R2_PUBLIC_URL = (process.env.R2_PUBLIC_URL ?? "").replace(/\/$/, "");

export const r2Client = new S3Client({
  region: "auto",
  endpoint: `https://${ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: ACCESS_KEY_ID,
    secretAccessKey: SECRET_ACCESS_KEY,
  },
});

let resolvedBucketCache: string | null = null;

/**
 * Resolve the target R2 bucket. Uses R2_BUCKET_NAME if present,
 * otherwise falls back to the first bucket returned by ListBuckets.
 */
export async function getR2BucketName(): Promise<string> {
  if (resolvedBucketCache) return resolvedBucketCache;
  try {
    const res = await r2Client.send(new ListBucketsCommand({}));
    const buckets = res.Buckets ?? [];
    const exactMatch = buckets.find((b) => b.Name === DEFAULT_BUCKET);
    if (exactMatch?.Name) {
      resolvedBucketCache = exactMatch.Name;
      return resolvedBucketCache;
    }
    if (buckets[0]?.Name) {
      resolvedBucketCache = buckets[0].Name;
      return resolvedBucketCache;
    }
  } catch {
    // Fallback to configured bucket name if ListBuckets is restricted by token scope
  }
  resolvedBucketCache = DEFAULT_BUCKET;
  return resolvedBucketCache;
}

export function getPublicOrProxyUrl(r2Key: string): string {
  if (R2_PUBLIC_URL) {
    return `${R2_PUBLIC_URL}/${r2Key}`;
  }
  return `/api/media/file?key=${encodeURIComponent(r2Key)}`;
}

export async function uploadToR2(params: {
  buffer: Buffer;
  key: string;
  contentType: string;
}): Promise<{ key: string; url: string; bucket: string }> {
  const bucket = await getR2BucketName();
  await r2Client.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: params.key,
      Body: params.buffer,
      ContentType: params.contentType,
    })
  );

  return {
    key: params.key,
    url: getPublicOrProxyUrl(params.key),
    bucket,
  };
}

export async function deleteFromR2(key: string): Promise<void> {
  const bucket = await getR2BucketName();
  await r2Client.send(
    new DeleteObjectCommand({
      Bucket: bucket,
      Key: key,
    })
  );
}

export async function getFromR2(key: string, range?: string) {
  const bucket = await getR2BucketName();
  return r2Client.send(
    new GetObjectCommand({
      Bucket: bucket,
      Key: key,
      Range: range,
    })
  );
}
