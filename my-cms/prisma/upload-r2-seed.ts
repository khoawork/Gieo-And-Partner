import fs from "fs";
import path from "path";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { createClient } from "@supabase/supabase-js";
import "dotenv/config";

const ACCOUNT_ID = process.env.ACCOUNT_ID!;
const ACCESS_KEY_ID = process.env.ACCESS_KEY_ID!;
const SECRET_ACCESS_KEY = process.env.SECRET_ACCESS_KEY!;
const R2_BUCKET = process.env.R2_BUCKET_NAME || "gieo-and-partner";
const R2_PUBLIC_URL = (process.env.R2_PUBLIC_URL || "").replace(/\/$/, "");

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SUPABASE_KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

const r2 = new S3Client({
  region: "auto",
  endpoint: `https://${ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: ACCESS_KEY_ID,
    secretAccessKey: SECRET_ACCESS_KEY,
  },
});

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const ARTIFACT_DIR =
  "C:/Users/Windows/.gemini/antigravity/brain/3452385b-1144-408d-8f07-9923ea86325b";

const IMAGES = [
  {
    key: "studio",
    file: "gieo_studio_1796609145595.jpg",
    r2Key: "brand-assets/gieo-studio.jpg",
    altVi: "Không gian sáng tạo GIEO & Partner tại TP. Hồ Chí Minh",
    altEn: "GIEO & Partner creative studio workspace in Ho Chi Minh City",
  },
  {
    key: "heritage",
    file: "gieo_heritage_1796609145463.jpg",
    r2Key: "brand-assets/gieo-heritage.jpg",
    altVi: "Triển lãm di sản sơn mài và trống đồng Việt Nam",
    altEn: "Vietnamese lacquer art and bronze drum heritage exhibition",
  },
  {
    key: "events",
    file: "gieo_events_1796609147456.jpg",
    r2Key: "brand-assets/gieo-events.jpg",
    altVi: "Sân khấu diễn đàn kinh tế và sự kiện chuyên nghiệp",
    altEn: "Modern economic forum and conference stage",
  },
  {
    key: "branding",
    file: "gieo_branding_1796609144184.jpg",
    r2Key: "brand-assets/gieo-branding.jpg",
    altVi: "Hệ thống nhận diện thương hiệu và hồ sơ năng lực",
    altEn: "Minimalist brand identity stationery and company profile design",
  },
  {
    key: "media",
    file: "gieo_media_1796609143726.jpg",
    r2Key: "brand-assets/gieo-media.jpg",
    altVi: "Phim trường sản xuất truyền thông số và nội dung",
    altEn: "Digital media production studio set",
  },
  {
    key: "community",
    file: "gieo_community_1796609148776.jpg",
    r2Key: "brand-assets/gieo-community.jpg",
    altVi: "Hoạt động kết nối cộng đồng và giáo dục",
    altEn: "University workshop and community collaboration session",
  },
];

async function main() {
  const uploadedMap: Record<string, { id: string; url: string }> = {};

  for (const img of IMAGES) {
    const fullPath = path.join(ARTIFACT_DIR, img.file);
    const buffer = fs.readFileSync(fullPath);

    console.log(`Uploading ${img.r2Key} (${(buffer.length / 1024).toFixed(1)} KB) to R2 bucket "${R2_BUCKET}"...`);
    await r2.send(
      new PutObjectCommand({
        Bucket: R2_BUCKET,
        Key: img.r2Key,
        Body: buffer,
        ContentType: "image/jpeg",
      })
    );

    const url = R2_PUBLIC_URL
      ? `${R2_PUBLIC_URL}/${img.r2Key}`
      : `/api/media/file?key=${encodeURIComponent(img.r2Key)}`;

    const { data: mediaRow, error } = await supabase
      .from("gieo_media")
      .upsert(
        {
          filename: path.basename(img.r2Key),
          originalName: path.basename(img.r2Key),
          mimeType: "image/jpeg",
          size: buffer.length,
          r2Key: img.r2Key,
          url,
          altVi: img.altVi,
          altEn: img.altEn,
          folder: "brand-assets",
          updatedAt: new Date().toISOString(),
        },
        { onConflict: "r2Key" }
      )
      .select("id, url")
      .single();

    if (error) {
      throw new Error(`Supabase upsert gieo_media failed for ${img.r2Key}: ${error.message}`);
    }

    uploadedMap[img.key] = { id: mediaRow.id, url: mediaRow.url };
    console.log(` -> Saved: ${mediaRow.url}`);
  }

  const settingPairs: { key: string; url: string }[] = [
    { key: "page_about_A01_heroImageUrl", url: uploadedMap.studio.url },
    { key: "page_about_A02_whoImageUrl", url: uploadedMap.studio.url },
    { key: "page_about_A02_meaningImageUrl", url: uploadedMap.heritage.url },
    { key: "page_about_A08_profileImageUrl", url: uploadedMap.branding.url },
    { key: "page_services_S00_heroImageUrl", url: uploadedMap.branding.url },
    { key: "page_projects_P01_heroImageUrl", url: uploadedMap.events.url },
    { key: "page_insights_N01_heroImageUrl", url: uploadedMap.media.url },
    { key: "page_careers_C01_heroImageUrl", url: uploadedMap.community.url },
    { key: "page_contact_L01_heroImageUrl", url: uploadedMap.studio.url },
    { key: "page_advisory_AD01_heroImageUrl", url: uploadedMap.heritage.url },
  ];

  for (const s of settingPairs) {
    await supabase.from("gieo_site_settings").upsert(
      {
        key: s.key,
        valueVi: s.url,
        valueEn: s.url,
        updatedAt: new Date().toISOString(),
      },
      { onConflict: "key" }
    );
  }

  const adsVi = JSON.stringify([
    {
      id: "ad-1",
      title: "Khám phá các dự án của GIEO",
      imageUrl: uploadedMap.heritage.url,
      linkUrl: "/projects",
      variant: "overlay",
    },
    {
      id: "ad-2",
      title: "Bắt đầu dự án cùng GIEO",
      imageUrl: uploadedMap.events.url,
      linkUrl: "/start-a-project",
      variant: "compact",
    },
  ]);
  const adsEn = JSON.stringify([
    {
      id: "ad-1",
      title: "Explore GIEO Projects",
      imageUrl: uploadedMap.heritage.url,
      linkUrl: "/projects",
      variant: "overlay",
    },
    {
      id: "ad-2",
      title: "Start a Project with GIEO",
      imageUrl: uploadedMap.events.url,
      linkUrl: "/start-a-project",
      variant: "compact",
    },
  ]);

  for (const adKey of ["page_insights_ADS_items", "page_projects_ADS_items"]) {
    await supabase.from("gieo_site_settings").upsert(
      {
        key: adKey,
        valueVi: adsVi,
        valueEn: adsEn,
        updatedAt: new Date().toISOString(),
      },
      { onConflict: "key" }
    );
  }

  const { data: posts } = await supabase
    .from("gieo_posts")
    .select("id, slug, category:gieo_categories(slug)");

  const catToImg: Record<string, string> = {
    branding: uploadedMap.branding.id,
    creative: uploadedMap.branding.id,
    media: uploadedMap.media.id,
    events: uploadedMap.events.id,
    heritage: uploadedMap.heritage.id,
    community: uploadedMap.community.id,
    "gieo-news": uploadedMap.studio.id,
    "creative-insights": uploadedMap.branding.id,
    "branding-marketing": uploadedMap.branding.id,
    "culture-heritage": uploadedMap.heritage.id,
  };

  for (const post of posts ?? []) {
    const catObj = post.category as unknown as { slug?: string } | null;
    const imgId = (catObj?.slug && catToImg[catObj.slug]) || uploadedMap.studio.id;
    await supabase
      .from("gieo_posts")
      .update({ featuredImageId: imgId })
      .eq("id", post.id);
  }

  console.log("All 6 images uploaded to Cloudflare R2 and linked in Supabase!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
