import { PageSpinner } from "@/components/ui/PageSpinner";

export default function Loading() {
  return (
    <div className="gieo-hero-bg grid min-h-[65vh] place-items-center text-white">
      <PageSpinner />
    </div>
  );
}
