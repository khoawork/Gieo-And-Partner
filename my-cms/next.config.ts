import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/dashboard", destination: "/admin", permanent: false },
      {
        source: "/:section(login|posts|categories|header-footer|settings|users)",
        destination: "/admin/:section",
        permanent: false,
      },
      { source: "/pages/:slug", destination: "/admin/pages/:slug", permanent: false },
    ];
  },
  images: {
    localPatterns: [
      { pathname: "/images/**" },
      { pathname: "/api/media/file" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
