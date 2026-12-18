import { Suspense } from "react";
import { Header } from "@/components/client/Header";
import { Footer } from "@/components/client/Footer";
import { orderNavigation } from "@/data/site-appearance";
import { getServerLocale } from "@/lib/i18n";
import { getSiteAppearance } from "@/lib/site-appearance";

export const dynamic = "force-dynamic";

async function SiteHeader() {
  const [locale, appearance] = await Promise.all([getServerLocale(), getSiteAppearance()]);
  return (
    <Header
      locale={locale}
      logoUrl={appearance.logoUrl}
      navItems={orderNavigation("header", appearance.header)}
    />
  );
}

async function SiteFooter() {
  const [locale, appearance] = await Promise.all([getServerLocale(), getSiteAppearance()]);
  return (
    <Footer
      locale={locale}
      logoUrl={appearance.logoUrl}
      exploreItems={orderNavigation("footerExplore", appearance.footerExplore)}
      footerLinks={orderNavigation("footerLinks", appearance.footerLinks)}
    />
  );
}

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Suspense fallback={null}>
        <SiteHeader />
      </Suspense>
      <main className="flex-1">{children}</main>
      <Suspense fallback={null}>
        <SiteFooter />
      </Suspense>
    </div>
  );
}
