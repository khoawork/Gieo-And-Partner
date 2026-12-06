import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function ensureTables() {
  const statements = [
    `CREATE TABLE IF NOT EXISTS \`gieo_users\` (
      \`id\` VARCHAR(191) NOT NULL,
      \`name\` VARCHAR(191) NOT NULL,
      \`email\` VARCHAR(191) NOT NULL,
      \`passwordHash\` VARCHAR(191) NOT NULL,
      \`role\` ENUM('ADMIN', 'EDITOR', 'AUTHOR') NOT NULL DEFAULT 'EDITOR',
      \`avatarUrl\` VARCHAR(191) NULL,
      \`isActive\` BOOLEAN NOT NULL DEFAULT true,
      \`createdAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
      \`updatedAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
      UNIQUE INDEX \`gieo_users_email_key\`(\`email\`),
      PRIMARY KEY (\`id\`)
    ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`,

    `CREATE TABLE IF NOT EXISTS \`gieo_categories\` (
      \`id\` VARCHAR(191) NOT NULL,
      \`slug\` VARCHAR(191) NOT NULL,
      \`nameVi\` VARCHAR(191) NOT NULL,
      \`nameEn\` VARCHAR(191) NOT NULL,
      \`descriptionVi\` TEXT NULL,
      \`descriptionEn\` TEXT NULL,
      \`type\` ENUM('INSIGHT', 'PROJECT', 'SERVICE') NOT NULL DEFAULT 'INSIGHT',
      \`order\` INT NOT NULL DEFAULT 0,
      \`createdAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
      \`updatedAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
      UNIQUE INDEX \`gieo_categories_slug_key\`(\`slug\`),
      PRIMARY KEY (\`id\`)
    ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`,

    `CREATE TABLE IF NOT EXISTS \`gieo_media\` (
      \`id\` VARCHAR(191) NOT NULL,
      \`filename\` VARCHAR(191) NOT NULL,
      \`originalName\` VARCHAR(191) NOT NULL,
      \`mimeType\` VARCHAR(191) NOT NULL,
      \`size\` INT NOT NULL,
      \`r2Key\` VARCHAR(191) NOT NULL,
      \`url\` TEXT NOT NULL,
      \`altVi\` VARCHAR(191) NULL,
      \`altEn\` VARCHAR(191) NULL,
      \`folder\` VARCHAR(191) NOT NULL DEFAULT 'uploads',
      \`uploadedById\` VARCHAR(191) NULL,
      \`createdAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
      \`updatedAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
      UNIQUE INDEX \`gieo_media_r2Key_key\`(\`r2Key\`),
      PRIMARY KEY (\`id\`),
      CONSTRAINT \`gieo_media_uploadedById_fkey\` FOREIGN KEY (\`uploadedById\`) REFERENCES \`gieo_users\`(\`id\`) ON DELETE SET NULL ON UPDATE CASCADE
    ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`,

    `CREATE TABLE IF NOT EXISTS \`gieo_posts\` (
      \`id\` VARCHAR(191) NOT NULL,
      \`slug\` VARCHAR(191) NOT NULL,
      \`type\` ENUM('INSIGHT', 'PROJECT') NOT NULL DEFAULT 'INSIGHT',
      \`status\` ENUM('DRAFT', 'PUBLISHED', 'ARCHIVED') NOT NULL DEFAULT 'DRAFT',
      \`titleVi\` VARCHAR(191) NOT NULL,
      \`titleEn\` VARCHAR(191) NOT NULL,
      \`excerptVi\` TEXT NULL,
      \`excerptEn\` TEXT NULL,
      \`contentVi\` LONGTEXT NOT NULL,
      \`contentEn\` LONGTEXT NOT NULL,
      \`featuredImageId\` VARCHAR(191) NULL,
      \`categoryId\` VARCHAR(191) NULL,
      \`authorId\` VARCHAR(191) NULL,
      \`clientName\` VARCHAR(191) NULL,
      \`partnerName\` VARCHAR(191) NULL,
      \`timeline\` VARCHAR(191) NULL,
      \`location\` VARCHAR(191) NULL,
      \`roleVi\` VARCHAR(191) NULL,
      \`roleEn\` VARCHAR(191) NULL,
      \`tags\` VARCHAR(191) NULL,
      \`isFeatured\` BOOLEAN NOT NULL DEFAULT false,
      \`publishedAt\` DATETIME(3) NULL,
      \`createdAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
      \`updatedAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
      UNIQUE INDEX \`gieo_posts_slug_key\`(\`slug\`),
      INDEX \`gieo_posts_type_status_idx\`(\`type\`, \`status\`),
      INDEX \`gieo_posts_categoryId_idx\`(\`categoryId\`),
      PRIMARY KEY (\`id\`),
      CONSTRAINT \`gieo_posts_featuredImageId_fkey\` FOREIGN KEY (\`featuredImageId\`) REFERENCES \`gieo_media\`(\`id\`) ON DELETE SET NULL ON UPDATE CASCADE,
      CONSTRAINT \`gieo_posts_categoryId_fkey\` FOREIGN KEY (\`categoryId\`) REFERENCES \`gieo_categories\`(\`id\`) ON DELETE SET NULL ON UPDATE CASCADE,
      CONSTRAINT \`gieo_posts_authorId_fkey\` FOREIGN KEY (\`authorId\`) REFERENCES \`gieo_users\`(\`id\`) ON DELETE SET NULL ON UPDATE CASCADE
    ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`,

    `CREATE TABLE IF NOT EXISTS \`gieo_inquiries\` (
      \`id\` VARCHAR(191) NOT NULL,
      \`fullName\` VARCHAR(191) NOT NULL,
      \`company\` VARCHAR(191) NULL,
      \`phone\` VARCHAR(191) NOT NULL,
      \`email\` VARCHAR(191) NOT NULL,
      \`services\` TEXT NOT NULL,
      \`budget\` VARCHAR(191) NULL,
      \`timeline\` VARCHAR(191) NULL,
      \`brief\` TEXT NOT NULL,
      \`attachmentUrl\` TEXT NULL,
      \`consent\` BOOLEAN NOT NULL DEFAULT true,
      \`status\` VARCHAR(191) NOT NULL DEFAULT 'NEW',
      \`createdAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
      PRIMARY KEY (\`id\`)
    ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`,

    `CREATE TABLE IF NOT EXISTS \`gieo_job_applications\` (
      \`id\` VARCHAR(191) NOT NULL,
      \`fullName\` VARCHAR(191) NOT NULL,
      \`email\` VARCHAR(191) NOT NULL,
      \`phone\` VARCHAR(191) NOT NULL,
      \`position\` VARCHAR(191) NOT NULL,
      \`cvUrl\` TEXT NOT NULL,
      \`portfolioUrl\` TEXT NULL,
      \`about\` TEXT NULL,
      \`consent\` BOOLEAN NOT NULL DEFAULT true,
      \`status\` VARCHAR(191) NOT NULL DEFAULT 'NEW',
      \`createdAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
      PRIMARY KEY (\`id\`)
    ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`,

    `CREATE TABLE IF NOT EXISTS \`gieo_site_settings\` (
      \`id\` VARCHAR(191) NOT NULL,
      \`key\` VARCHAR(191) NOT NULL,
      \`valueVi\` TEXT NOT NULL,
      \`valueEn\` TEXT NOT NULL,
      \`updatedAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
      UNIQUE INDEX \`gieo_site_settings_key_key\`(\`key\`),
      PRIMARY KEY (\`id\`)
    ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`,
  ];

  for (const sql of statements) {
    await prisma.$executeRawUnsafe(sql);
  }
}

async function seed() {
  console.log("Ensuring GIEO CMS tables exist...");
  await ensureTables();

  const adminHash = await bcrypt.hash("GieoAdmin2027!", 10);
  const admin = await prisma.user.upsert({
    where: { email: "admin@gieopartner.vn" },
    update: {},
    create: {
      name: "Nguyễn Quốc Kiệt",
      email: "admin@gieopartner.vn",
      passwordHash: adminHash,
      role: "ADMIN",
      isActive: true,
    },
  });

  const projectCategories = [
    {
      slug: "branding",
      nameVi: "Chiến lược & Thương hiệu",
      nameEn: "Strategy & Branding",
      descriptionVi: "Xây dựng chiến lược, định vị và phát triển thương hiệu khác biệt.",
      descriptionEn: "Build strategy, positioning and distinctive brands.",
      type: "PROJECT" as const,
      order: 1,
    },
    {
      slug: "creative",
      nameVi: "Sáng tạo & Thiết kế",
      nameEn: "Creative & Design",
      descriptionVi: "Chuyển hóa ý tưởng thành ngôn ngữ thiết kế và trải nghiệm thị giác.",
      descriptionEn: "Translate ideas into design and visual experiences.",
      type: "PROJECT" as const,
      order: 2,
    },
    {
      slug: "media",
      nameVi: "Truyền thông số & Nội dung",
      nameEn: "Digital & Media",
      descriptionVi: "Kết nối thương hiệu với công chúng qua nội dung đa nền tảng.",
      descriptionEn: "Connect brands and audiences through multi-platform content.",
      type: "PROJECT" as const,
      order: 3,
    },
    {
      slug: "events",
      nameVi: "Sự kiện & Trải nghiệm",
      nameEn: "Event & Experience",
      descriptionVi: "Kiến tạo sự kiện và trải nghiệm có dấu ấn.",
      descriptionEn: "Create memorable events and experiences.",
      type: "PROJECT" as const,
      order: 4,
    },
    {
      slug: "heritage",
      nameVi: "Văn hóa & Di sản",
      nameEn: "Culture & Heritage",
      descriptionVi: "Phát huy giá trị văn hóa, di sản bằng giải pháp sáng tạo.",
      descriptionEn: "Advance cultural and heritage value through creative solutions.",
      type: "PROJECT" as const,
      order: 5,
    },
    {
      slug: "community",
      nameVi: "Cộng đồng & Giáo dục",
      nameEn: "Community & Education",
      descriptionVi: "Kết nối con người, phát triển tri thức và tác động tích cực.",
      descriptionEn: "Connect people, grow knowledge and foster positive impact.",
      type: "PROJECT" as const,
      order: 6,
    },
  ];

  const insightCategories = [
    { slug: "gieo-news", nameVi: "Tin tức GIEO", nameEn: "GIEO News", descriptionVi: "Tin tức và thông báo", descriptionEn: "Agency news and announcements", type: "INSIGHT" as const, order: 1 },
    { slug: "project-highlights", nameVi: "Dấu ấn dự án", nameEn: "Project Highlights", descriptionVi: "Dấu ấn dự án", descriptionEn: "Project highlights", type: "INSIGHT" as const, order: 2 },
    { slug: "creative-insights", nameVi: "Góc nhìn sáng tạo", nameEn: "Creative Insights", descriptionVi: "Xu hướng thiết kế, sáng tạo", descriptionEn: "Design and creativity perspectives", type: "INSIGHT" as const, order: 3 },
    { slug: "branding-marketing", nameVi: "Thương hiệu & Marketing", nameEn: "Branding & Marketing", descriptionVi: "Kiến thức chiến lược", descriptionEn: "Brand and marketing insights", type: "INSIGHT" as const, order: 4 },
    { slug: "event-stories", nameVi: "Câu chuyện sự kiện", nameEn: "Event Stories", descriptionVi: "Hậu trường và kinh nghiệm", descriptionEn: "Behind-the-scenes and lessons", type: "INSIGHT" as const, order: 5 },
    { slug: "culture-heritage", nameVi: "Văn hóa & Di sản", nameEn: "Culture & Heritage", descriptionVi: "Văn hóa, nghệ thuật, di sản", descriptionEn: "Culture, arts and heritage", type: "INSIGHT" as const, order: 6 },
    { slug: "community-impact", nameVi: "Tác động cộng đồng", nameEn: "Community Impact", descriptionVi: "Giáo dục, cộng đồng", descriptionEn: "Education and community", type: "INSIGHT" as const, order: 7 },
    { slug: "press-media", nameVi: "Báo chí & Truyền thông", nameEn: "Press & Media", descriptionVi: "Báo chí liên quan", descriptionEn: "Relevant press coverage", type: "INSIGHT" as const, order: 8 },
  ];

  const categoryMap: Record<string, string> = {};
  for (const cat of [...projectCategories, ...insightCategories]) {
    const saved = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
    categoryMap[cat.slug] = saved.id;
  }

  const projects = [
    {
      slug: "dien-dan-kinh-te-ky-luc",
      titleVi: "Diễn đàn Kinh tế Kỷ lục",
      titleEn: "Record Economy Forum",
      cat: "events",
      timeline: "2026",
      location: "TP. Hồ Chí Minh",
      roleVi: "Tổ chức & Định hướng sáng tạo",
      roleEn: "Event Strategy & Creative Direction",
      isFeatured: true,
    },
    {
      slug: "hanh-trinh-100-nam-son-mai-hoi-hoa-viet-nam",
      titleVi: "Hành trình 100 năm Sơn mài Hội họa Việt Nam",
      titleEn: "100 Years of Vietnamese Lacquer Painting",
      cat: "heritage",
      timeline: "2026",
      location: "TP. Hồ Chí Minh & Hà Nội",
      roleVi: "Nghiên cứu di sản & Thiết kế triển lãm",
      roleEn: "Heritage Research & Exhibition Design",
      isFeatured: true,
    },
    {
      slug: "khong-gian-di-san-cong-dong-van-hoa-trong-dong-viet-nam",
      titleVi: "Không gian Di sản Cộng đồng – Văn hóa Trống đồng Việt Nam",
      titleEn: "Community Heritage Space – Vietnamese Bronze Drum Culture",
      cat: "heritage",
      timeline: "2026",
      location: "Việt Nam",
      roleVi: "Phát triển concept & Không gian trải nghiệm",
      roleEn: "Concept Development & Spatial Experience",
      isFeatured: true,
    },
    {
      slug: "tu-ban-lang-den-giang-duong",
      titleVi: "Từ bản làng đến giảng đường",
      titleEn: "From the Village to the Lecture Hall",
      cat: "community",
      timeline: "2026",
      location: "Việt Nam",
      roleVi: "Chiến dịch giáo dục & Kết nối cộng đồng",
      roleEn: "Educational Campaign & Community Engagement",
      isFeatured: true,
    },
    {
      slug: "tuan-le-triet-hoc-phat-trien",
      titleVi: "Tuần lễ Triết học Phát triển",
      titleEn: "Development Philosophy Week",
      cat: "media",
      timeline: "2026",
      location: "Đa nền tảng",
      roleVi: "Chiến lược truyền thông số & Nội dung",
      roleEn: "Digital Communication & Content Strategy",
      isFeatured: true,
    },
    {
      slug: "du-an-nhan-dien-thuong-hieu",
      titleVi: "Dự án nhận diện thương hiệu",
      titleEn: "Brand Identity Project",
      cat: "branding",
      timeline: "2026",
      location: "TP. Hồ Chí Minh",
      roleVi: "Nghiên cứu, Định vị & Nhận diện",
      roleEn: "Research, Positioning & Brand Identity",
      isFeatured: true,
    },
    {
      slug: "thiet-ke-ho-so-nang-luc-va-an-pham",
      titleVi: "Thiết kế hồ sơ năng lực và ấn phẩm",
      titleEn: "Company Profile & Publication Design",
      cat: "creative",
      timeline: "2026",
      location: "TP. Hồ Chí Minh",
      roleVi: "Editorial Design & Key Visual",
      roleEn: "Editorial Design & Key Visual",
      isFeatured: false,
    },
    {
      slug: "dien-dan-kinh-te-di-san",
      titleVi: "Diễn đàn Kinh tế Di sản",
      titleEn: "Heritage Economy Forum",
      cat: "events",
      timeline: "2027",
      location: "Việt Nam",
      roleVi: "Định hướng nội dung & Vận hành sự kiện",
      roleEn: "Forum Content & Event Operations",
      isFeatured: false,
    },
  ];

  for (const p of projects) {
    await prisma.post.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        slug: p.slug,
        type: "PROJECT",
        status: "PUBLISHED",
        titleVi: p.titleVi,
        titleEn: p.titleEn,
        excerptVi: `Dự án đề xuất thuộc lĩnh vực ${p.cat} — kết nối tư duy sáng tạo với năng lực thực thi của GIEO & Partner.`,
        excerptEn: `Proposed ${p.cat} portfolio project connecting creative thinking with GIEO & Partner execution.`,
        contentVi: `## Tổng quan\n\n${p.titleVi} là một trong những dự án trọng điểm trong hệ sinh thái sáng tạo của GIEO & Partner.\n\n## Phương pháp tiếp cận\n\nTừ nghiên cứu bối cảnh đến xây dựng concept, thiết kế thị giác và vận hành thực tế, GIEO đảm bảo sự nhất quán giữa ý tưởng và giá trị mang lại.`,
        contentEn: `## Overview\n\n${p.titleEn} is part of GIEO & Partner's multidisciplinary creative portfolio.\n\n## Approach\n\nFrom contextual research to concept development, visual design and execution, GIEO aligns creative ideas with lasting impact.`,
        categoryId: categoryMap[p.cat],
        authorId: admin.id,
        timeline: p.timeline,
        location: p.location,
        roleVi: p.roleVi,
        roleEn: p.roleEn,
        isFeatured: p.isFeatured,
        publishedAt: new Date(),
      },
    });
  }

  const insights = [
    {
      slug: "gieo-partner-hanh-trinh-gieo-y-tuong-lan-toa-gia-tri",
      titleVi: "GIEO & Partner – Hành trình gieo ý tưởng, lan tỏa giá trị",
      titleEn: "GIEO & Partner: A Journey from Ideas to Impact",
      cat: "gieo-news",
      featured: true,
    },
    {
      slug: "sow-ideas-grow-impact-triet-ly-sang-tao-cua-gieo",
      titleVi: "Sow Ideas. Grow Impact. – Triết lý sáng tạo của GIEO",
      titleEn: "Sow Ideas. Grow Impact: Our Creative Philosophy",
      cat: "creative-insights",
      featured: true,
    },
    {
      slug: "sau-linh-vuc-kien-tao-he-sinh-thai-sang-tao-gieo",
      titleVi: "Sáu lĩnh vực kiến tạo hệ sinh thái sáng tạo GIEO",
      titleEn: "Six Fields, One Creative Ecosystem",
      cat: "gieo-news",
      featured: true,
    },
    {
      slug: "tu-chien-luoc-den-ban-sac-thuong-hieu",
      titleVi: "Từ chiến lược đến bản sắc thương hiệu",
      titleEn: "From Strategy to Brand Identity",
      cat: "branding-marketing",
      featured: false,
    },
    {
      slug: "di-san-va-co-hoi-phat-trien-cong-nghiep-sang-tao",
      titleVi: "Di sản và cơ hội phát triển công nghiệp sáng tạo",
      titleEn: "Heritage and Creative Industry Opportunities",
      cat: "culture-heritage",
      featured: false,
    },
  ];

  for (const i of insights) {
    await prisma.post.upsert({
      where: { slug: i.slug },
      update: {},
      create: {
        slug: i.slug,
        type: "INSIGHT",
        status: "PUBLISHED",
        titleVi: i.titleVi,
        titleEn: i.titleEn,
        excerptVi: "Góc nhìn từ GIEO & Partner về hành trình chuyển hóa ý tưởng sáng tạo thành giá trị bền vững.",
        excerptEn: "Perspectives from GIEO & Partner on turning creative ideas into lasting value.",
        contentVi: `${i.titleVi}\n\nTại GIEO & Partner, mọi giá trị lớn đều bắt đầu từ một ý tưởng được nuôi dưỡng bằng sự thấu hiểu thực tiễn, tư duy sáng tạo và tinh thần hành động có trách nhiệm.`,
        contentEn: `${i.titleEn}\n\nAt GIEO & Partner, every meaningful impact begins with an idea nurtured by real-world understanding, creative thinking, and accountable execution.`,
        categoryId: categoryMap[i.cat],
        authorId: admin.id,
        isFeatured: i.featured,
        publishedAt: new Date(),
      },
    });
  }

  console.log("GIEO & Partner CMS seed completed!");
}

seed()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
