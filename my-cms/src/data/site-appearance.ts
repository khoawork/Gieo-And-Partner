import { z } from "zod";

export const SITE_APPEARANCE_KEY = "site_appearance";

export const navigationGroups = {
  header: {
    label: "Menu đầu trang",
    items: [
      { href: "/", vi: "Trang chủ", en: "Home" },
      { href: "/about", vi: "Giới thiệu", en: "About Us" },
      { href: "/advisory", vi: "Ban cố vấn", en: "Advisory" },
      { href: "/services", vi: "Lĩnh vực", en: "Services" },
      { href: "/projects", vi: "Dự án", en: "Projects" },
      { href: "/insights", vi: "Tin tức", en: "Insights" },
      { href: "/careers", vi: "Tuyển dụng", en: "Careers" },
      { href: "/contact", vi: "Liên hệ", en: "Contact" },
    ],
  },
  footerExplore: {
    label: "Chân trang · Khám phá",
    items: [
      { href: "/about", vi: "Giới thiệu", en: "About Us" },
      { href: "/services", vi: "Lĩnh vực hoạt động", en: "Services" },
      { href: "/projects", vi: "Dự án", en: "Projects" },
      { href: "/insights", vi: "Tin tức & Góc nhìn", en: "Insights" },
      { href: "/careers", vi: "Tuyển dụng", en: "Careers" },
      { href: "/company-profile", vi: "Hồ sơ năng lực", en: "Company Profile" },
    ],
  },
  footerLinks: {
    label: "Chân trang · Liên kết cuối trang",
    items: [
      { href: "/privacy-policy", vi: "Chính sách bảo mật", en: "Privacy Policy" },
      { href: "/terms-of-use", vi: "Điều khoản sử dụng", en: "Terms of Use" },
      { href: "/admin", vi: "CMS Admin", en: "CMS Admin" },
    ],
  },
};

export type NavigationGroup = keyof typeof navigationGroups;
export type NavigationItem = (typeof navigationGroups.header.items)[number];

export const siteAppearanceSchema = z.object({
  logoUrl: z.string().max(2048).refine(
    (url) => url === "" || /^(?:https?:\/\/[^/\s][^\s]*|\/api\/media\/file\?key=[^\s]+)$/.test(url),
    "Đường dẫn ảnh logo không hợp lệ."
  ),
  header: z.array(z.string()).max(100),
  footerExplore: z.array(z.string()).max(100),
  footerLinks: z.array(z.string()).max(100),
});

export type SiteAppearance = z.infer<typeof siteAppearanceSchema>;

export const defaultSiteAppearance: SiteAppearance = {
  logoUrl: "",
  header: [],
  footerExplore: [],
  footerLinks: [],
};

export function orderNavigation(group: NavigationGroup, order: string[]) {
  const remaining = new Map(navigationGroups[group].items.map((item) => [item.href, item]));
  const ordered: NavigationItem[] = [];

  for (const href of order) {
    const path = group === "footerLinks" && href === "/dashboard" ? "/admin" : href;
    const item = remaining.get(path);
    if (item) {
      ordered.push(item);
      remaining.delete(path);
    }
  }

  return [...ordered, ...remaining.values()];
}
