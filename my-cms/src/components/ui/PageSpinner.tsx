import { Loader2 } from "lucide-react";

export function PageSpinner() {
  return (
    <div role="status" aria-label="Đang tải trang">
      <Loader2 aria-hidden="true" className="h-9 w-9 motion-safe:animate-spin" />
    </div>
  );
}
