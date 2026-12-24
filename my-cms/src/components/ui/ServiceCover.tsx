import { CmsImage } from "@/components/ui/CmsImage";

export function ServiceCover({ imageUrl, code }: { imageUrl?: string; code: string }) {
  if (!imageUrl) {
    return <span className="px-6 pt-6 text-sm font-bold text-gieo-blue">{code}</span>;
  }
  return (
    <div className="relative aspect-video overflow-hidden bg-slate-100">
      <CmsImage
        src={imageUrl}
        alt=""
        fill
        sizes="(min-width: 1280px) 389px, (min-width: 1024px) 32vw, (min-width: 768px) 48vw, 100vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span className="absolute right-4 top-4 rounded-full bg-white/95 px-3 py-1 font-display text-sm font-bold text-[#071D42]">
        {code}
      </span>
    </div>
  );
}
