import type { Metadata } from "next";
import { Be_Vietnam_Pro, Space_Grotesk } from "next/font/google";
import { getSiteAppearance } from "@/lib/site-appearance";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { logoUrl } = await getSiteAppearance();

  return {
    title: "GIEO & Partner | Đối tác sáng tạo – Sow Ideas. Grow Impact.",
    description:
      "Giải pháp sáng tạo tích hợp trong 6 lĩnh vực: Chiến lược & Thương hiệu, Sáng tạo & Thiết kế, Truyền thông số, Sự kiện, Văn hóa & Di sản, Cộng đồng & Giáo dục.",
    icons: { icon: logoUrl || "/favicon.ico" },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${beVietnamPro.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-white text-[#050C19]"
      >
        {children}
      </body>
    </html>
  );
}
