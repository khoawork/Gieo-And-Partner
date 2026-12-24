import Image, { type ImageProps } from "next/image";

export function CmsImage({ src, alt, ...props }: Omit<ImageProps, "src" | "unoptimized"> & { src: string }) {
  const [path, query] = src.split("?", 2);
  const filename = path === "/api/media/file" ? new URLSearchParams(query).get("key") : path;
  const localPhoto = (path.startsWith("/images/") || path === "/api/media/file") &&
    /\.(?:jpe?g|png|webp|avif)$/i.test(filename ?? "");

  return <Image {...props} src={src} alt={alt} unoptimized={!localPhoto} />;
}
