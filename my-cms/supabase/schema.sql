-- ============================================================
-- GIEO & PARTNER CMS - SUPABASE POSTGRESQL SCHEMA & SEED
-- Paste and run this script in Supabase Dashboard -> SQL Editor
-- ============================================================

-- Enable pgcrypto for gen_random_uuid()
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Users table
CREATE TABLE IF NOT EXISTS gieo_users (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  "passwordHash" TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'EDITOR' CHECK (role IN ('ADMIN', 'EDITOR', 'AUTHOR')),
  "avatarUrl" TEXT,
  "isActive" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Categories table
CREATE TABLE IF NOT EXISTS gieo_categories (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  slug TEXT UNIQUE NOT NULL,
  "nameVi" TEXT NOT NULL,
  "nameEn" TEXT NOT NULL,
  "descriptionVi" TEXT,
  "descriptionEn" TEXT,
  type TEXT NOT NULL DEFAULT 'INSIGHT' CHECK (type IN ('INSIGHT', 'PROJECT', 'SERVICE')),
  "order" INT NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Media table (Cloudflare R2 metadata)
CREATE TABLE IF NOT EXISTS gieo_media (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  filename TEXT NOT NULL,
  "originalName" TEXT NOT NULL,
  "mimeType" TEXT NOT NULL,
  size INT NOT NULL,
  "r2Key" TEXT UNIQUE NOT NULL,
  url TEXT NOT NULL,
  "altVi" TEXT,
  "altEn" TEXT,
  folder TEXT NOT NULL DEFAULT 'uploads',
  "uploadedById" TEXT REFERENCES gieo_users(id) ON DELETE SET NULL,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. Posts & Projects table
CREATE TABLE IF NOT EXISTS gieo_posts (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  slug TEXT UNIQUE NOT NULL,
  type TEXT NOT NULL DEFAULT 'INSIGHT' CHECK (type IN ('INSIGHT', 'PROJECT')),
  status TEXT NOT NULL DEFAULT 'DRAFT' CHECK (status IN ('DRAFT', 'PUBLISHED', 'ARCHIVED')),
  "titleVi" TEXT NOT NULL,
  "titleEn" TEXT NOT NULL,
  "excerptVi" TEXT,
  "excerptEn" TEXT,
  "contentVi" TEXT NOT NULL,
  "contentEn" TEXT NOT NULL,
  "featuredImageId" TEXT REFERENCES gieo_media(id) ON DELETE SET NULL,
  "categoryId" TEXT REFERENCES gieo_categories(id) ON DELETE SET NULL,
  "authorId" TEXT REFERENCES gieo_users(id) ON DELETE SET NULL,
  "clientName" TEXT,
  "partnerName" TEXT,
  timeline TEXT,
  location TEXT,
  "roleVi" TEXT,
  "roleEn" TEXT,
  tags TEXT,
  "isFeatured" BOOLEAN NOT NULL DEFAULT false,
  "publishedAt" TIMESTAMPTZ,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS gieo_posts_type_status_idx ON gieo_posts(type, status);
CREATE INDEX IF NOT EXISTS gieo_posts_category_idx ON gieo_posts("categoryId");

-- 5. Inquiries table (/contact & /start-a-project)
CREATE TABLE IF NOT EXISTS gieo_inquiries (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "fullName" TEXT NOT NULL,
  company TEXT,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  services TEXT NOT NULL,
  budget TEXT,
  timeline TEXT,
  brief TEXT NOT NULL,
  "attachmentUrl" TEXT,
  consent BOOLEAN NOT NULL DEFAULT true,
  status TEXT NOT NULL DEFAULT 'NEW',
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 6. Job Applications table (/careers)
CREATE TABLE IF NOT EXISTS gieo_job_applications (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "fullName" TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  position TEXT NOT NULL,
  "cvUrl" TEXT NOT NULL,
  "portfolioUrl" TEXT,
  about TEXT,
  consent BOOLEAN NOT NULL DEFAULT true,
  status TEXT NOT NULL DEFAULT 'NEW',
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 7. Site Settings table
CREATE TABLE IF NOT EXISTS gieo_site_settings (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  key TEXT UNIQUE NOT NULL,
  "valueVi" TEXT NOT NULL,
  "valueEn" TEXT NOT NULL,
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Disable RLS or allow anon access for CMS server-side API calls
ALTER TABLE gieo_users DISABLE ROW LEVEL SECURITY;
ALTER TABLE gieo_categories DISABLE ROW LEVEL SECURITY;
ALTER TABLE gieo_media DISABLE ROW LEVEL SECURITY;
ALTER TABLE gieo_posts DISABLE ROW LEVEL SECURITY;
ALTER TABLE gieo_inquiries DISABLE ROW LEVEL SECURITY;
ALTER TABLE gieo_job_applications DISABLE ROW LEVEL SECURITY;
ALTER TABLE gieo_site_settings DISABLE ROW LEVEL SECURITY;

-- ============================================================
-- SEED INITIAL DATA
-- ============================================================

-- Default Admin: admin@gieopartner.vn / GieoAdmin2027!
INSERT INTO gieo_users (id, name, email, "passwordHash", role, "isActive")
VALUES (
  'admin-gieo-01',
  'Nguyễn Quốc Kiệt',
  'admin@gieopartner.vn',
  '$2b$10$t8VXuC58N8K1pSvKauCmDOZN/mkS756mQmTy6o/e9W75/SyLChOUy',
  'ADMIN',
  true
)
ON CONFLICT (email) DO NOTHING;

-- Project Categories
INSERT INTO gieo_categories (slug, "nameVi", "nameEn", "descriptionVi", "descriptionEn", type, "order") VALUES
('branding', 'Chiến lược & Thương hiệu', 'Strategy & Branding', 'Xây dựng chiến lược, định vị và phát triển thương hiệu khác biệt.', 'Build strategy, positioning and distinctive brands.', 'PROJECT', 1),
('creative', 'Sáng tạo & Thiết kế', 'Creative & Design', 'Chuyển hóa ý tưởng thành ngôn ngữ thiết kế và trải nghiệm thị giác.', 'Translate ideas into design and visual experiences.', 'PROJECT', 2),
('media', 'Truyền thông số & Nội dung', 'Digital & Media', 'Kết nối thương hiệu với công chúng qua nội dung đa nền tảng.', 'Connect brands and audiences through multi-platform content.', 'PROJECT', 3),
('events', 'Sự kiện & Trải nghiệm', 'Event & Experience', 'Kiến tạo sự kiện và trải nghiệm có dấu ấn.', 'Create memorable events and experiences.', 'PROJECT', 4),
('heritage', 'Văn hóa & Di sản', 'Culture & Heritage', 'Phát huy giá trị văn hóa, di sản bằng giải pháp sáng tạo.', 'Advance cultural and heritage value through creative solutions.', 'PROJECT', 5),
('community', 'Cộng đồng & Giáo dục', 'Community & Education', 'Kết nối con người, phát triển tri thức và tác động tích cực.', 'Connect people, grow knowledge and foster positive impact.', 'PROJECT', 6),
('gieo-news', 'Tin tức GIEO', 'GIEO News', 'Tin tức và thông báo', 'Agency news and announcements', 'INSIGHT', 1),
('project-highlights', 'Dấu ấn dự án', 'Project Highlights', 'Dấu ấn dự án', 'Project highlights', 'INSIGHT', 2),
('creative-insights', 'Góc nhìn sáng tạo', 'Creative Insights', 'Xu hướng thiết kế, sáng tạo', 'Design and creativity perspectives', 'INSIGHT', 3),
('branding-marketing', 'Thương hiệu & Marketing', 'Branding & Marketing', 'Kiến thức chiến lược', 'Brand and marketing insights', 'INSIGHT', 4),
('event-stories', 'Câu chuyện sự kiện', 'Event Stories', 'Hậu trường và kinh nghiệm', 'Behind-the-scenes and lessons', 'INSIGHT', 5),
('culture-heritage', 'Văn hóa & Di sản', 'Culture & Heritage', 'Văn hóa, nghệ thuật, di sản', 'Culture, arts and heritage', 'INSIGHT', 6),
('community-impact', 'Tác động cộng đồng', 'Community Impact', 'Giáo dục, cộng đồng', 'Education and community', 'INSIGHT', 7),
('press-media', 'Báo chí & Truyền thông', 'Press & Media', 'Báo chí liên quan', 'Relevant press coverage', 'INSIGHT', 8)
ON CONFLICT (slug) DO NOTHING;

-- Proposed Projects (8 items)
INSERT INTO gieo_posts (slug, type, status, "titleVi", "titleEn", "excerptVi", "excerptEn", "contentVi", "contentEn", "categoryId", "authorId", timeline, location, "roleVi", "roleEn", "isFeatured", "publishedAt")
SELECT
  p.slug, 'PROJECT', 'PUBLISHED', p.title_vi, p.title_en, p.excerpt_vi, p.excerpt_en, p.content_vi, p.content_en,
  (SELECT id FROM gieo_categories WHERE slug = p.cat_slug LIMIT 1),
  'admin-gieo-01', p.timeline, p.location, p.role_vi, p.role_en, p.is_featured, now()
FROM (VALUES
  ('dien-dan-kinh-te-ky-luc', 'Diễn đàn Kinh tế Kỷ lục', 'Record Economy Forum', 'events', '2026', 'TP. Hồ Chí Minh', 'Tổ chức & Định hướng sáng tạo', 'Event Strategy & Creative Direction', true,
   'Dự án diễn đàn kết nối tư duy sáng tạo và năng lực thực thi của GIEO & Partner.', 'A forum project connecting creative thinking with GIEO & Partner execution.',
   'Diễn đàn Kinh tế Kỷ lục là một trong những dự án trọng điểm trong hệ sinh thái sáng tạo của GIEO & Partner.', 'Record Economy Forum is part of GIEO & Partner''s multidisciplinary creative portfolio.'),
  ('hanh-trinh-100-nam-son-mai-hoi-hoa-viet-nam', 'Hành trình 100 năm Sơn mài Hội họa Việt Nam', '100 Years of Vietnamese Lacquer Painting', 'heritage', '2026', 'TP. Hồ Chí Minh & Hà Nội', 'Nghiên cứu di sản & Thiết kế triển lãm', 'Heritage Research & Exhibition Design', true,
   'Dự án tôn vinh di sản sơn mài Việt Nam qua ngôn ngữ triển lãm đương đại.', 'A project honoring Vietnamese lacquer heritage through contemporary exhibition design.',
   'Hành trình 100 năm Sơn mài Hội họa Việt Nam kết nối giá trị truyền thống với thiết kế và truyền thông đương đại.', '100 Years of Vietnamese Lacquer Painting connects traditional values with contemporary design and communication.'),
  ('khong-gian-di-san-cong-dong-van-hoa-trong-dong-viet-nam', 'Không gian Di sản Cộng đồng – Văn hóa Trống đồng Việt Nam', 'Community Heritage Space – Vietnamese Bronze Drum Culture', 'heritage', '2026', 'Việt Nam', 'Phát triển concept & Không gian trải nghiệm', 'Concept Development & Spatial Experience', true,
   'Không gian trải nghiệm văn hóa Trống đồng dành cho cộng đồng.', 'A community experiential space dedicated to Vietnamese Bronze Drum culture.',
   'Không gian Di sản Cộng đồng – Văn hóa Trống đồng Việt Nam đưa bản sắc Việt đến gần hơn với công chúng.', 'Community Heritage Space brings Vietnamese Bronze Drum heritage closer to the public.'),
  ('tu-ban-lang-den-giang-duong', 'Từ bản làng đến giảng đường', 'From the Village to the Lecture Hall', 'community', '2026', 'Việt Nam', 'Chiến dịch giáo dục & Kết nối cộng đồng', 'Educational Campaign & Community Engagement', true,
   'Chương trình kết nối tri thức, sinh viên và cộng đồng.', 'An educational program connecting knowledge, students, and communities.',
   'Từ bản làng đến giảng đường mở rộng cơ hội học hỏi và phát triển năng lực qua các hoạt động thực tiễn.', 'From the Village to the Lecture Hall creates opportunities for learning and capability development.'),
  ('tuan-le-triet-hoc-phat-trien', 'Tuần lễ Triết học Phát triển', 'Development Philosophy Week', 'media', '2026', 'Đa nền tảng', 'Chiến lược truyền thông số & Nội dung', 'Digital Communication & Content Strategy', true,
   'Chuỗi nội dung truyền thông đa nền tảng về tư duy phát triển.', 'A multi-platform communication series on development philosophy.',
   'Tuần lễ Triết học Phát triển kết hợp chiến lược nội dung, hình ảnh và công nghệ để lan tỏa tri thức.', 'Development Philosophy Week combines content strategy, imagery, and technology.'),
  ('du-an-nhan-dien-thuong-hieu', 'Dự án nhận diện thương hiệu', 'Brand Identity Project', 'branding', '2026', 'TP. Hồ Chí Minh', 'Nghiên cứu, Định vị & Nhận diện', 'Research, Positioning & Brand Identity', true,
   'Xây dựng hệ thống nhận diện thương hiệu nhất quán và khác biệt.', 'Developing a consistent and distinctive brand identity system.',
   'Dự án nhận diện thương hiệu giúp doanh nghiệp xác lập định vị và phát triển hệ thống thương hiệu có bản sắc.', 'Brand Identity Project helps businesses establish positioning and distinctive brand systems.')
) AS p(slug, title_vi, title_en, cat_slug, timeline, location, role_vi, role_en, is_featured, excerpt_vi, excerpt_en, content_vi, content_en)
ON CONFLICT (slug) DO NOTHING;

-- Launch Editorial Insights (3 items)
INSERT INTO gieo_posts (slug, type, status, "titleVi", "titleEn", "excerptVi", "excerptEn", "contentVi", "contentEn", "categoryId", "authorId", "isFeatured", "publishedAt")
SELECT
  i.slug, 'INSIGHT', 'PUBLISHED', i.title_vi, i.title_en,
  'Góc nhìn từ GIEO & Partner về hành trình chuyển hóa ý tưởng sáng tạo thành giá trị bền vững.',
  'Perspectives from GIEO & Partner on turning creative ideas into lasting value.',
  i.title_vi || E'\n\nTại GIEO & Partner, mọi giá trị lớn đều bắt đầu từ một ý tưởng được nuôi dưỡng bằng sự thấu hiểu thực tiễn, tư duy sáng tạo và tinh thần hành động có trách nhiệm.',
  i.title_en || E'\n\nAt GIEO & Partner, every meaningful impact begins with an idea nurtured by real-world understanding, creative thinking, and accountable execution.',
  (SELECT id FROM gieo_categories WHERE slug = i.cat_slug LIMIT 1),
  'admin-gieo-01', true, now()
FROM (VALUES
  ('gieo-partner-hanh-trinh-gieo-y-tuong-lan-toa-gia-tri', 'GIEO & Partner – Hành trình gieo ý tưởng, lan tỏa giá trị', 'GIEO & Partner: A Journey from Ideas to Impact', 'gieo-news'),
  ('sow-ideas-grow-impact-triet-ly-sang-tao-cua-gieo', 'Sow Ideas. Grow Impact. – Triết lý sáng tạo của GIEO', 'Sow Ideas. Grow Impact: Our Creative Philosophy', 'creative-insights'),
  ('sau-linh-vuc-kien-tao-he-sinh-thai-sang-tao-gieo', 'Sáu lĩnh vực kiến tạo hệ sinh thái sáng tạo GIEO', 'Six Fields, One Creative Ecosystem', 'gieo-news')
) AS i(slug, title_vi, title_en, cat_slug)
ON CONFLICT (slug) DO NOTHING;
