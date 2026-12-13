import { Header } from "@/components/client/Header";
import { Footer } from "@/components/client/Footer";
import { orderNavigation } from "@/data/site-appearance";
import { getServerLocale } from "@/lib/i18n";
import { getSiteAppearance } from "@/lib/site-appearance";

export const dynamic = "force-dynamic";

export default async function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [locale, appearance] = await Promise.all([getServerLocale(), getSiteAppearance()]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        locale={locale}
        logoUrl={appearance.logoUrl}
        navItems={orderNavigation("header", appearance.header)}
      />
      <main className="flex-1">{children}</main>
      <Footer
        locale={locale}
        logoUrl={appearance.logoUrl}
        exploreItems={orderNavigation("footerExplore", appearance.footerExplore)}
        footerLinks={orderNavigation("footerLinks", appearance.footerLinks)}
      />
    </div>
  );
}
