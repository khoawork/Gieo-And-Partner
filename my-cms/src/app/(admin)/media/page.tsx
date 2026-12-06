import { mediaService } from "@/services/media.service";
import { MediaManager } from "@/components/admin/MediaManager";

export const dynamic = "force-dynamic";

export default async function AdminMediaPage() {
  const { items } = await mediaService.listMedia({ limit: 48 });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-[#050C19]">
          Media Library (Cloudflare R2)
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Upload and manage images/documents stored in Cloudflare R2.
        </p>
      </div>
      <MediaManager initialItems={items} />
    </div>
  );
}
