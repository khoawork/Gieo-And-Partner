import Link from "next/link";
import { redirect } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { getSession } from "@/lib/auth";
import { getSiteAppearance } from "@/lib/site-appearance";
import { AdminMobileNav, AdminSidebar } from "@/components/admin/AdminSidebar";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session) {
    redirect("/admin/login");
  }
  const { logoUrl } = await getSiteAppearance();

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-slate-50 font-sans text-[#050C19]">
      <AdminSidebar user={session} logoUrl={logoUrl} />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <AdminMobileNav user={session} logoUrl={logoUrl} />
            <span className="truncate text-sm font-semibold text-[#071D42] lg:hidden">
              Quản trị GIEO
            </span>
            <span className="hidden text-sm font-medium text-slate-500 lg:inline">
              GIEO &amp; Partner · Hệ thống quản trị nội dung
            </span>
          </div>

          <Link
            href="/"
            target="_blank"
            rel="noopener"
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-[#050C19] transition-colors hover:bg-slate-100"
          >
            <span>Xem website</span>
            <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
          </Link>
        </header>

        <main className="min-w-0 flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
