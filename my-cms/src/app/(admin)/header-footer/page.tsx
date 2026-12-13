import { getSiteAppearance } from "@/lib/site-appearance";
import { getPageSectionOverrides } from "@/lib/page-content";
import { HeaderFooterEditor } from "@/components/admin/HeaderFooterEditor";

export const dynamic = "force-dynamic";

export default async function AdminHeaderFooterPage() {
  const [appearance, brandingOv] = await Promise.all([
    getSiteAppearance(),
    getPageSectionOverrides("branding"),
  ]);

  return (
    <HeaderFooterEditor
      initialAppearance={appearance}
      initialTaglineVi={
        brandingOv.BR01?.tagline?.vi || "GIEO & PARTNER – SOW IDEAS. GROW IMPACT."
      }
      initialTaglineEn={
        brandingOv.BR01?.tagline?.en || "GIEO & PARTNER – SOW IDEAS. GROW IMPACT."
      }
      initialFooterDescVi={
        brandingOv.BR01?.footerDesc?.vi ||
        "Đối tác sáng tạo và phát triển chiến lược. Đồng hành chuyển hóa ý tưởng thành chiến lược, sản phẩm, trải nghiệm và giá trị dài lâu."
      }
      initialFooterDescEn={
        brandingOv.BR01?.footerDesc?.en ||
        "Your Creative & Strategic Partner. Turning creative ideas into strategies, products, experiences and lasting impact."
      }
    />
  );
}
