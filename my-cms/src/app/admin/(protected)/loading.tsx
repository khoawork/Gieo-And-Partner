import { PageSpinner } from "@/components/ui/PageSpinner";

export default function Loading() {
  return (
    <div className="grid min-h-[50vh] place-items-center text-gieo-blue">
      <PageSpinner />
    </div>
  );
}
