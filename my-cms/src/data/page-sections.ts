import { SERVICES_DATA } from "@/data/gieo-content";

export interface PageSectionField {
  key: string;
  label: string;
  type:
    | "text"
    | "textarea"
    | "media_video"
    | "media_image"
    | "media_file"
    | "project_picker"
    | "post_picker"
    | "advisory_list"
    | "ads_list"
    | "services_list";
  defaultVi: string;
  defaultEn: string;
  group?: string;
}

export interface PageSectionConfig {
  id: string;
  label: string;
  fields: PageSectionField[];
}

export interface EditablePageConfig {
  slug: string;
  name: string;
  publicPath: string;
  sections: PageSectionConfig[];
}

export const EDITABLE_PAGES: EditablePageConfig[] = [
  {
    slug: "home",
    name: "Trang chủ",
    publicPath: "/",
    sections: [
      {
        id: "H01",
        label: "H01 · Đầu trang (Hero)",
        fields: [
          {
            key: "title",
            label: "Tiêu đề hiển thị (H1)",
            type: "text",
            defaultVi: "SOW IDEAS. GROW IMPACT.",
            defaultEn: "SOW IDEAS. GROW IMPACT.",
          },
          {
            key: "description",
            label: "Đoạn mô tả",
            type: "textarea",
            defaultVi:
              "GIEO & Partner đồng hành cùng doanh nghiệp, tổ chức và cộng đồng chuyển hóa những ý tưởng sáng tạo thành chiến lược, sản phẩm, trải nghiệm và giá trị có sức ảnh hưởng lâu dài.",
            defaultEn:
              "GIEO & Partner works with businesses, organizations and communities to turn creative ideas into strategies, products, experiences and lasting impact.",
          },
          {
            key: "heroImageUrl",
            label: "Ảnh nền Hero",
            type: "media_image",
            group: "Ảnh và video Hero",
            defaultVi: "",
            defaultEn: "",
          },
          {
            key: "videoUrl",
            label: "Video nền Hero",
            type: "media_video",
            group: "Ảnh và video Hero",
            defaultVi: "",
            defaultEn: "",
          },
          {
            key: "ctaPrimary",
            label: "Nút CTA chính",
            type: "text",
            defaultVi: "Khám phá GIEO",
            defaultEn: "Discover GIEO",
          },
          {
            key: "ctaSecondary",
            label: "Nút CTA phụ",
            type: "text",
            defaultVi: "Xem dự án",
            defaultEn: "View projects",
          },
        ],
      },
      {
        id: "H02",
        label: "H02 · Đối tác sáng tạo & 3 Thông số",
        fields: [
          {
            key: "title",
            label: "Tiêu đề",
            type: "text",
            defaultVi: "Hệ giải pháp sáng tạo tích hợp đa lĩnh vực",
            defaultEn: "An integrated multidisciplinary creative offering",
          },
          {
            key: "description",
            label: "Đoạn mô tả",
            type: "textarea",
            defaultVi:
              "GIEO & Partner kết nối chiến lược, thiết kế, truyền thông, tổ chức sự kiện, văn hóa và cộng đồng trong một hệ giải pháp sáng tạo tích hợp. Chúng tôi tin rằng sáng tạo là phương thức tạo khác biệt và thúc đẩy sự phát triển.",
            defaultEn:
              "GIEO & Partner connects strategy, design, communications, events, culture and community in an integrated creative offering. We believe creativity is a way to differentiate, create value and enable growth.",
          },
          {
            key: "ctaLabel",
            label: "Nút Tìm hiểu thêm",
            type: "text",
            defaultVi: "Tìm hiểu thêm",
            defaultEn: "Learn more",
          },
          { key: "stat1Number", label: "Con số", type: "text", defaultVi: "06", defaultEn: "06", group: "Thông số 1" },
          { key: "stat1Label", label: "Mô tả", type: "text", defaultVi: "Lĩnh vực tích hợp", defaultEn: "Six integrated fields", group: "Thông số 1" },
          { key: "stat2Number", label: "Con số", type: "text", defaultVi: "01", defaultEn: "01", group: "Thông số 2" },
          { key: "stat2Label", label: "Mô tả", type: "text", defaultVi: "Hệ giải pháp đồng bộ", defaultEn: "One integrated offering", group: "Thông số 2" },
          { key: "stat3Number", label: "Con số", type: "text", defaultVi: "360°", defaultEn: "360°", group: "Thông số 3" },
          { key: "stat3Label", label: "Mô tả", type: "text", defaultVi: "Tư duy toàn diện", defaultEn: "Holistic thinking", group: "Thông số 3" },
        ],
      },
      {
        id: "H03",
        label: "H03 · Một tầm nhìn – Sáu năng lực",
        fields: [
          {
            key: "title",
            label: "Tiêu đề",
            type: "text",
            defaultVi: "Một tầm nhìn – Sáu năng lực tích hợp",
            defaultEn: "One vision, six integrated capabilities",
          },
          {
            key: "description",
            label: "Mô tả",
            type: "textarea",
            defaultVi:
              "Từ nền tảng chiến lược đến thực thi, chúng tôi phát triển giải pháp phù hợp với từng mục tiêu và bối cảnh.",
            defaultEn:
              "From strategic foundations to execution, we develop solutions tailored to each objective and context.",
          },
          { key: "ctaLabel", label: "Nút Khám phá dịch vụ", type: "text", defaultVi: "Khám phá dịch vụ", defaultEn: "Explore services" },
          { key: "svc1Title", label: "Tên lĩnh vực", type: "text", defaultVi: "Chiến lược & Thương hiệu", defaultEn: "Strategy & Branding", group: "Lĩnh vực 01" },
          { key: "svc1Desc", label: "Mô tả ngắn", type: "text", defaultVi: "Xây dựng chiến lược, định vị và phát triển thương hiệu khác biệt.", defaultEn: "Build strategy, positioning and distinctive brands.", group: "Lĩnh vực 01" },
          { key: "svc2Title", label: "Tên lĩnh vực", type: "text", defaultVi: "Sáng tạo & Thiết kế", defaultEn: "Creative & Design", group: "Lĩnh vực 02" },
          { key: "svc2Desc", label: "Mô tả ngắn", type: "text", defaultVi: "Chuyển hóa ý tưởng thành ngôn ngữ thiết kế và trải nghiệm thị giác.", defaultEn: "Translate ideas into design and visual experiences.", group: "Lĩnh vực 02" },
          { key: "svc3Title", label: "Tên lĩnh vực", type: "text", defaultVi: "Truyền thông số & Nội dung", defaultEn: "Digital & Media", group: "Lĩnh vực 03" },
          { key: "svc3Desc", label: "Mô tả ngắn", type: "text", defaultVi: "Kết nối thương hiệu với công chúng qua nội dung đa nền tảng.", defaultEn: "Connect brands and audiences through multi-platform content.", group: "Lĩnh vực 03" },
          { key: "svc4Title", label: "Tên lĩnh vực", type: "text", defaultVi: "Sự kiện & Trải nghiệm", defaultEn: "Event & Experience", group: "Lĩnh vực 04" },
          { key: "svc4Desc", label: "Mô tả ngắn", type: "text", defaultVi: "Kiến tạo sự kiện và trải nghiệm có dấu ấn.", defaultEn: "Create memorable events and experiences.", group: "Lĩnh vực 04" },
          { key: "svc5Title", label: "Tên lĩnh vực", type: "text", defaultVi: "Văn hóa & Di sản", defaultEn: "Culture & Heritage", group: "Lĩnh vực 05" },
          { key: "svc5Desc", label: "Mô tả ngắn", type: "text", defaultVi: "Phát huy giá trị văn hóa, di sản bằng giải pháp sáng tạo.", defaultEn: "Advance cultural and heritage value through creative solutions.", group: "Lĩnh vực 05" },
          { key: "svc6Title", label: "Tên lĩnh vực", type: "text", defaultVi: "Cộng đồng & Giáo dục", defaultEn: "Community & Education", group: "Lĩnh vực 06" },
          { key: "svc6Desc", label: "Mô tả ngắn", type: "text", defaultVi: "Kết nối con người, phát triển tri thức và tác động tích cực.", defaultEn: "Connect people, grow knowledge and foster positive impact.", group: "Lĩnh vực 06" },
        ],
      },
      {
        id: "H04",
        label: "H04 · Dự án nổi bật (Chọn tối đa 6 dự án)",
        fields: [
          { key: "title", label: "Tiêu đề", type: "text", defaultVi: "Dự án nổi bật", defaultEn: "Featured Projects" },
          {
            key: "description",
            label: "Mô tả",
            type: "textarea",
            defaultVi:
              "Mỗi dự án là hành trình kết nối tư duy sáng tạo với năng lực thực thi. Khám phá những câu chuyện, trải nghiệm và giá trị được hình thành qua hợp tác.",
            defaultEn:
              "Every project connects creative thinking with execution. Discover the stories, experiences and value created through collaboration.",
          },
          { key: "ctaLabel", label: "Nút Xem tất cả", type: "text", defaultVi: "Xem tất cả", defaultEn: "View all projects" },
          {
            key: "selectedProjectIds",
            label: "Chọn tối đa 6 dự án hiển thị tại Trang chủ",
            type: "project_picker",
            defaultVi: "",
            defaultEn: "",
          },
        ],
      },
      {
        id: "H05",
        label: "H05 · Quy trình 6 bước (From Ideas to Impact)",
        fields: [
          { key: "title", label: "Tiêu đề", type: "text", defaultVi: "Từ ý tưởng đến giá trị", defaultEn: "From ideas to impact" },
          { key: "description", label: "Mô tả", type: "textarea", defaultVi: "Chúng tôi tiếp cận dự án theo một quy trình có mục tiêu, từ thấu hiểu nhu cầu đến đánh giá và phát triển kết quả.", defaultEn: "We follow a goal-driven process, from understanding needs to evaluating and developing outcomes." },
          { key: "step1Name", label: "Tên bước", type: "text", defaultVi: "Discover", defaultEn: "Discover", group: "Bước 01" },
          { key: "step1Desc", label: "Mô tả", type: "text", defaultVi: "Thấu hiểu nhu cầu, mục tiêu và bối cảnh.", defaultEn: "Understand needs, objectives and context.", group: "Bước 01" },
          { key: "step2Name", label: "Tên bước", type: "text", defaultVi: "Strategize", defaultEn: "Strategize", group: "Bước 02" },
          { key: "step2Desc", label: "Mô tả", type: "text", defaultVi: "Hoạch định chiến lược và cách tiếp cận.", defaultEn: "Define strategy and approach.", group: "Bước 02" },
          { key: "step3Name", label: "Tên bước", type: "text", defaultVi: "Create", defaultEn: "Create", group: "Bước 03" },
          { key: "step3Desc", label: "Mô tả", type: "text", defaultVi: "Phát triển ý tưởng, nội dung và thiết kế.", defaultEn: "Develop ideas, content and design.", group: "Bước 03" },
          { key: "step4Name", label: "Tên bước", type: "text", defaultVi: "Execute", defaultEn: "Execute", group: "Bước 04" },
          { key: "step4Desc", label: "Mô tả", type: "text", defaultVi: "Sản xuất, điều phối, quản lý chất lượng.", defaultEn: "Produce, coordinate and manage quality.", group: "Bước 04" },
          { key: "step5Name", label: "Tên bước", type: "text", defaultVi: "Evaluate", defaultEn: "Evaluate", group: "Bước 05" },
          { key: "step5Desc", label: "Mô tả", type: "text", defaultVi: "Đánh giá kết quả và tối ưu giải pháp.", defaultEn: "Evaluate outcomes and refine solutions.", group: "Bước 05" },
          { key: "step6Name", label: "Tên bước", type: "text", defaultVi: "Grow", defaultEn: "Grow", group: "Bước 06" },
          { key: "step6Desc", label: "Mô tả", type: "text", defaultVi: "Tiếp nối giá trị và mở rộng cơ hội.", defaultEn: "Build on value and expand opportunities.", group: "Bước 06" },
        ],
      },
      {
        id: "H06",
        label: "H06 · Tại sao chọn GIEO? (5 Nguyên tắc)",
        fields: [
          { key: "title", label: "Tiêu đề", type: "text", defaultVi: "Tại sao lựa chọn GIEO?", defaultEn: "Why choose GIEO?" },
          { key: "description", label: "Mô tả", type: "text", defaultVi: "Năm nguyên tắc cốt lõi chúng tôi theo đuổi trong mỗi dự án.", defaultEn: "The five guiding principles we pursue in every project." },
          { key: "item1", label: "Nguyên tắc 1", type: "text", defaultVi: "Tư duy sáng tạo tích hợp", defaultEn: "Integrated creative thinking", group: "5 Nguyên tắc cốt lõi" },
          { key: "item2", label: "Nguyên tắc 2", type: "text", defaultVi: "Bản sắc khác biệt", defaultEn: "Distinctive identity", group: "5 Nguyên tắc cốt lõi" },
          { key: "item3", label: "Nguyên tắc 3", type: "text", defaultVi: "Năng lực thực thi", defaultEn: "Execution capability", group: "5 Nguyên tắc cốt lõi" },
          { key: "item4", label: "Nguyên tắc 4", type: "text", defaultVi: "Tinh thần đồng hành", defaultEn: "Collaborative partnership", group: "5 Nguyên tắc cốt lõi" },
          { key: "item5", label: "Nguyên tắc 5", type: "text", defaultVi: "Định hướng giá trị dài hạn", defaultEn: "Long-term value orientation", group: "5 Nguyên tắc cốt lõi" },
        ],
      },
      {
        id: "H08",
        label: "H08 · Tin tức & Góc nhìn mới (Chọn bài viết)",
        fields: [
          { key: "title", label: "Tiêu đề", type: "text", defaultVi: "Tin tức & Góc nhìn mới", defaultEn: "Latest Stories & Insights" },
          { key: "ctaLabel", label: "Nút Đọc thêm", type: "text", defaultVi: "Đọc thêm", defaultEn: "Explore insights" },
          { key: "selectedInsightIds", label: "Chọn tối đa 3 bài viết hiển thị tại Trang chủ", type: "post_picker", defaultVi: "", defaultEn: "" },
        ],
      },
      {
        id: "H09",
        label: "H09 · Kêu gọi hợp tác (CTA)",
        fields: [
          {
            key: "title",
            label: "Tiêu đề CTA",
            type: "text",
            defaultVi: "HAVE AN IDEA? LET’S GROW IT TOGETHER.",
            defaultEn: "HAVE AN IDEA? LET’S GROW IT TOGETHER.",
          },
          {
            key: "description",
            label: "Mô tả CTA",
            type: "textarea",
            defaultVi:
              "Bạn có ý tưởng, dự án hoặc kế hoạch phát triển thương hiệu? Hãy cùng GIEO biến những khả năng đó thành hiện thực.",
            defaultEn:
              "Have an idea, project or plan to grow your brand? Let’s turn those possibilities into reality together.",
          },
          {
            key: "ctaLabel",
            label: "Nút CTA",
            type: "text",
            defaultVi: "Bắt đầu dự án",
            defaultEn: "Start a project",
          },
        ],
      },
    ],
  },
  {
    slug: "about",
    name: "Giới thiệu",
    publicPath: "/about",
    sections: [
      {
        id: "A01",
        label: "A01 · Đầu trang Giới thiệu",
        fields: [
          { key: "title", label: "Tiêu đề chính", type: "text", defaultVi: "EVERY IMPACT BEGINS WITH AN IDEA.", defaultEn: "EVERY IMPACT BEGINS WITH AN IDEA." },
          {
            key: "description",
            label: "Mô tả mở đầu",
            type: "textarea",
            defaultVi:
              "Mọi giá trị lớn đều bắt đầu từ một ý tưởng. GIEO tin rằng những thay đổi có ý nghĩa được khởi nguồn từ sự thấu hiểu, tư duy sáng tạo và tinh thần chủ động hành động.",
            defaultEn:
              "Every impact begins with an idea. At GIEO, we believe meaningful change starts with understanding, creative thinking and proactive action.",
          },
          {
            key: "heroImageUrl",
            label: "Ảnh nền / Ảnh đội ngũ Hero",
            type: "media_image",
            defaultVi: "",
            defaultEn: "",
          },
        ],
      },
      {
        id: "A02",
        label: "A02 & A03 · Chúng tôi là ai & Câu chuyện",
        fields: [
          { key: "whoTitle", label: "Tiêu đề", type: "text", defaultVi: "Chúng tôi là ai?", defaultEn: "Multidisciplinary Creative Partner", group: "A02 · Chúng tôi là ai?" },
          { key: "whoImageUrl", label: "Ảnh minh họa bên phải", type: "media_image", defaultVi: "", defaultEn: "", group: "A02 · Chúng tôi là ai?" },
          {
            key: "whoDesc",
            label: "Nội dung",
            type: "textarea",
            defaultVi:
              "GIEO & Partner định hướng trở thành đối tác sáng tạo đa lĩnh vực, đồng hành cùng doanh nghiệp, tổ chức và cộng đồng trong xây dựng thương hiệu, truyền thông, kiến tạo trải nghiệm và phát huy giá trị văn hóa. Bằng cách kết hợp chiến lược, nghệ thuật, công nghệ và năng lực tổ chức, GIEO hướng đến giải pháp có tính ứng dụng cao và giá trị lâu dài.",
            defaultEn:
              "GIEO & Partner aims to be a multidisciplinary creative partner, working with businesses, organizations and communities on branding, communications, experiences and cultural value. By combining strategy, art, technology and delivery capabilities, we aim to develop practical solutions with lasting value.",
            group: "A02 · Chúng tôi là ai?",
          },
          { key: "meaningTitle", label: "Tiêu đề", type: "text", defaultVi: "Câu chuyện thương hiệu", defaultEn: "Our Brand Story", group: "A03 · Câu chuyện thương hiệu" },
          { key: "meaningImageUrl", label: "Ảnh minh họa bên trái", type: "media_image", defaultVi: "", defaultEn: "", group: "A03 · Câu chuyện thương hiệu" },
          {
            key: "meaningDesc",
            label: "Nội dung",
            type: "textarea",
            defaultVi:
              "GIEO bắt nguồn từ hành động gieo một hạt giống để khởi đầu sự phát triển. Trong sáng tạo, đó là ý tưởng; trong kinh doanh, đó là cơ hội; trong cộng đồng, đó là giá trị được trao truyền. PARTNER thể hiện tinh thần đồng hành, hợp tác và cùng phát triển trên nền tảng tin cậy.",
            defaultEn:
              "GIEO takes its name from the act of sowing a seed to begin a journey of growth. In creativity, that seed is an idea; in business, an opportunity; in community, a value passed forward. PARTNER expresses a commitment to collaboration, trust and shared growth.",
            group: "A03 · Câu chuyện thương hiệu",
          },
        ],
      },
      {
        id: "A05",
        label: "A05 · Tầm nhìn / Sứ mệnh / Khát vọng",
        fields: [
          { key: "vision", label: "Tầm nhìn", type: "textarea", defaultVi: "Trở thành đối tác sáng tạo đa lĩnh vực có bản sắc riêng tại Việt Nam.", defaultEn: "To become a distinctive multidisciplinary creative partner in Vietnam." },
          { key: "mission", label: "Sứ mệnh", type: "textarea", defaultVi: "Đồng hành chuyển hóa ý tưởng thành giải pháp sáng tạo, hiệu quả, phát huy giá trị bản địa.", defaultEn: "To turn ideas into creative, effective solutions and advance local cultural value." },
          { key: "ambition", label: "Khát vọng", type: "textarea", defaultVi: "Gieo những ý tưởng mang bản sắc Việt, phát triển giá trị có khả năng vươn xa.", defaultEn: "To sow ideas rooted in Vietnamese identity and grow value that can reach further." },
        ],
      },
      {
        id: "A08",
        label: "A08 & A09 · Đội ngũ & Hồ sơ năng lực",
        fields: [
          { key: "founder", label: "Họ tên & Chức danh", type: "text", defaultVi: "Nguyễn Quốc Kiệt – Founder & CEO", defaultEn: "Nguyễn Quốc Kiệt – Founder & CEO", group: "A08 · Founder & Đội ngũ" },
          { key: "titles", label: "Vai trò chuyên môn", type: "text", defaultVi: "Creative Designer | Creative Strategist | Event Organizer", defaultEn: "Creative Designer | Creative Strategist | Event Organizer", group: "A08 · Founder & Đội ngũ" },
          { key: "bio", label: "Mô tả", type: "textarea", defaultVi: "Định hướng chiến lược thương hiệu, phát triển hệ sinh thái sáng tạo và kết nối nguồn lực triển khai dự án.", defaultEn: "Guides brand strategy, creative ecosystem development and project resource coordination.", group: "A08 · Founder & Đội ngũ" },
          { key: "founderImageUrl", label: "Ảnh chân dung Founder", type: "media_image", defaultVi: "", defaultEn: "", group: "A08 · Founder & Đội ngũ" },
          { key: "profileImageUrl", label: "Ảnh Mockup Hồ sơ năng lực", type: "media_image", defaultVi: "", defaultEn: "", group: "A09 · Hồ sơ năng lực" },
          { key: "profileFileUrl", label: "File Hồ sơ năng lực (PDF / DOCX)", type: "media_file", defaultVi: "", defaultEn: "", group: "A09 · Hồ sơ năng lực" },
        ],
      },
    ],
  },
  {
    slug: "branding",
    name: "Nhận diện & Chính sách",
    publicPath: "/privacy-policy",
    sections: [
      {
        id: "BR01",
        label: "BR01 · Chân trang & Tagline",
        fields: [
          { key: "tagline", label: "Tagline thương hiệu", type: "text", defaultVi: "GIEO & PARTNER – SOW IDEAS. GROW IMPACT.", defaultEn: "GIEO & PARTNER – SOW IDEAS. GROW IMPACT." },
          { key: "footerDesc", label: "Mô tả chân trang", type: "textarea", defaultVi: "Đối tác sáng tạo và phát triển chiến lược. Đồng hành chuyển hóa ý tưởng thành chiến lược, sản phẩm, trải nghiệm và giá trị dài lâu.", defaultEn: "Your Creative & Strategic Partner. Turning creative ideas into strategies, products, experiences and lasting impact." },
        ],
      },
      {
        id: "BR02",
        label: "BR02 · Chính sách bảo mật & Điều khoản",
        fields: [
          { key: "privacyContent", label: "Nội dung Chính sách bảo mật", type: "textarea", defaultVi: "Trang chính sách giải thích loại dữ liệu thu thập, mục đích, căn cứ xử lý, lưu trữ, chia sẻ, bảo mật, quyền của người dùng và kênh liên hệ của GIEO & Partner.", defaultEn: "This policy explains the types of data collected, purposes, processing basis, retention, sharing, security, user rights and contact channels for GIEO & Partner." },
          { key: "termsContent", label: "Nội dung Điều khoản sử dụng", type: "textarea", defaultVi: "Trang điều khoản quy định phạm vi sử dụng website, quyền sở hữu nội dung, trách nhiệm và cách liên hệ khi có yêu cầu đối với GIEO & Partner.", defaultEn: "These terms set out website use, content ownership, responsibilities and contact procedures for GIEO & Partner." },
        ],
      },
    ],
  },
  {
    slug: "services",
    name: "Lĩnh vực",
    publicPath: "/services",
    sections: [
      {
        id: "S00",
        label: "S00 · Tổng quan 6 lĩnh vực",
        fields: [
          { key: "title", label: "Tiêu đề", type: "text", defaultVi: "INTEGRATED CREATIVE SOLUTIONS", defaultEn: "INTEGRATED CREATIVE SOLUTIONS" },
          {
            key: "description",
            label: "Mô tả",
            type: "textarea",
            defaultVi:
              "GIEO phát triển hệ giải pháp sáng tạo đa lĩnh vực, từ nghiên cứu và hoạch định chiến lược đến thiết kế, truyền thông, tổ chức thực hiện và phát triển giá trị.",
            defaultEn:
              "GIEO develops multidisciplinary creative solutions, from research and strategic planning to design, communications, implementation and value creation.",
          },
          { key: "heroImageUrl", label: "Ảnh nền Hero", type: "media_image", defaultVi: "", defaultEn: "" },
        ],
      },
      {
        id: "S01",
        label: "S01 · Danh sách Lĩnh vực (Thêm / Sửa / Xóa / Hiển thị)",
        fields: [
          {
            key: "items",
            label: "Quản lý các Lĩnh vực hoạt động",
            type: "services_list",
            defaultVi: JSON.stringify(
              SERVICES_DATA.map((s) => ({
                slug: s.slug,
                code: s.code,
                name: s.nameVi,
                tagline: s.taglineVi,
                heroTitle: s.heroTitleVi,
                description: s.descriptionVi,
                iconName: s.iconName,
                isVisible: true,
                capabilities: s.capabilities.map((c) => ({
                  name: c.name,
                  description: c.descriptionVi,
                })),
              }))
            ),
            defaultEn: JSON.stringify(
              SERVICES_DATA.map((s) => ({
                slug: s.slug,
                code: s.code,
                name: s.nameEn,
                tagline: s.taglineEn,
                heroTitle: s.heroTitleEn,
                description: s.descriptionEn,
                iconName: s.iconName,
                isVisible: true,
                capabilities: s.capabilities.map((c) => ({
                  name: c.name,
                  description: c.descriptionEn,
                })),
              }))
            ),
          },
        ],
      },
    ],
  },
  {
    slug: "projects",
    name: "Dự án",
    publicPath: "/projects",
    sections: [
      {
        id: "P01",
        label: "P01 · Đầu trang Dự án",
        fields: [
          { key: "title", label: "Tiêu đề", type: "text", defaultVi: "IDEAS IN ACTION.", defaultEn: "IDEAS IN ACTION." },
          {
            key: "description",
            label: "Mô tả",
            type: "textarea",
            defaultVi:
              "Khám phá những câu chuyện sáng tạo, hành trình triển khai và giá trị hình thành từ các dự án mà GIEO cùng đội ngũ, khách hàng và đối tác tham gia thực hiện.",
            defaultEn:
              "Discover creative stories, delivery journeys and the value developed through projects involving GIEO, its team, clients and partners.",
          },
          { key: "heroImageUrl", label: "Ảnh nền Hero", type: "media_image", defaultVi: "", defaultEn: "" },
          { key: "selectedProjectIds", label: "Chọn dự án hiển thị (để trống = hiển thị tất cả)", type: "project_picker", defaultVi: "", defaultEn: "" },
        ],
      },
      {
        id: "ADS",
        label: "ADS · Quảng cáo Sidebar trang Chi tiết Dự án",
        fields: [
          {
            key: "items",
            label: "Danh sách Banner Quảng cáo",
            type: "ads_list",
            defaultVi: JSON.stringify([
              {
                id: "ad-1",
                title: "Khám phá các dự án của GIEO",
                imageUrl: "",
                linkUrl: "/projects",
                variant: "overlay",
              },
              {
                id: "ad-2",
                title: "Bắt đầu dự án cùng GIEO",
                imageUrl: "",
                linkUrl: "/start-a-project",
                variant: "compact",
              },
            ]),
            defaultEn: JSON.stringify([
              {
                id: "ad-1",
                title: "Explore GIEO Projects",
                imageUrl: "",
                linkUrl: "/projects",
                variant: "overlay",
              },
              {
                id: "ad-2",
                title: "Start a Project with GIEO",
                imageUrl: "",
                linkUrl: "/start-a-project",
                variant: "compact",
              },
            ]),
          },
        ],
      },
    ],
  },
  {
    slug: "insights",
    name: "Tin tức",
    publicPath: "/insights",
    sections: [
      {
        id: "N01",
        label: "N01 · Đầu trang Tin tức",
        fields: [
          { key: "title", label: "Tiêu đề", type: "text", defaultVi: "INSIGHTS. STORIES. INSPIRATION.", defaultEn: "INSIGHTS. STORIES. INSPIRATION." },
          {
            key: "description",
            label: "Mô tả",
            type: "textarea",
            defaultVi:
              "Nơi GIEO chia sẻ góc nhìn về sáng tạo, thương hiệu, truyền thông, sự kiện, văn hóa và cộng đồng; đồng thời cập nhật những hoạt động trong hành trình kiến tạo giá trị.",
            defaultEn:
              "A place to share perspectives on creativity, branding, media, events, culture and community, alongside updates from GIEO’s value-creation journey.",
          },
          { key: "heroImageUrl", label: "Ảnh nền Hero", type: "media_image", defaultVi: "", defaultEn: "" },
          { key: "selectedInsightIds", label: "Chọn bài viết hiển thị (để trống = hiển thị tất cả)", type: "post_picker", defaultVi: "", defaultEn: "" },
        ],
      },
      {
        id: "ADS",
        label: "ADS · Quảng cáo Sidebar trang Chi tiết Tin tức",
        fields: [
          {
            key: "items",
            label: "Danh sách Banner Quảng cáo",
            type: "ads_list",
            defaultVi: JSON.stringify([
              {
                id: "ad-1",
                title: "Khám phá các dự án của GIEO",
                imageUrl: "",
                linkUrl: "/projects",
                variant: "overlay",
              },
              {
                id: "ad-2",
                title: "Bắt đầu dự án cùng GIEO",
                imageUrl: "",
                linkUrl: "/start-a-project",
                variant: "compact",
              },
            ]),
            defaultEn: JSON.stringify([
              {
                id: "ad-1",
                title: "Explore GIEO Projects",
                imageUrl: "",
                linkUrl: "/projects",
                variant: "overlay",
              },
              {
                id: "ad-2",
                title: "Start a Project with GIEO",
                imageUrl: "",
                linkUrl: "/start-a-project",
                variant: "compact",
              },
            ]),
          },
        ],
      },
    ],
  },
  {
    slug: "advisory",
    name: "Ban cố vấn",
    publicPath: "/advisory",
    sections: [
      {
        id: "AD01",
        label: "AD01 · Đầu trang Ban cố vấn",
        fields: [
          { key: "title", label: "Tiêu đề", type: "text", defaultVi: "BAN CỐ VẤN CHUYÊN MÔN", defaultEn: "ADVISORY BOARD" },
          {
            key: "description",
            label: "Mô tả",
            type: "textarea",
            defaultVi:
              "Đội ngũ chuyên gia, nhà nghiên cứu và cố vấn chiến lược đồng hành cùng GIEO & Partner trong các dự án sáng tạo, văn hóa, di sản và cộng đồng.",
            defaultEn:
              "Experts, researchers and strategic advisors accompanying GIEO & Partner across creative, cultural, heritage and community projects.",
          },
          { key: "heroImageUrl", label: "Ảnh nền Hero", type: "media_image", defaultVi: "", defaultEn: "" },
        ],
      },
      {
        id: "AD02",
        label: "AD02 · Danh sách Ban cố vấn",
        fields: [
          { key: "heading", label: "Tiêu đề danh sách", type: "text", defaultVi: "Thành viên Ban cố vấn", defaultEn: "Our Advisors" },
          {
            key: "members",
            label: "Danh sách thành viên (Ảnh, Tên, Chức vụ)",
            type: "advisory_list",
            defaultVi: JSON.stringify([
              {
                id: "adv-1",
                name: "Nguyễn Quốc Kiệt",
                role: "Founder & CEO · Creative Strategist",
                imageUrl: "",
              },
            ]),
            defaultEn: JSON.stringify([
              {
                id: "adv-1",
                name: "Nguyen Quoc Kiet",
                role: "Founder & CEO · Creative Strategist",
                imageUrl: "",
              },
            ]),
          },
        ],
      },
    ],
  },
  {
    slug: "careers",
    name: "Tuyển dụng",
    publicPath: "/careers",
    sections: [
      {
        id: "C01",
        label: "C01 · Đầu trang Tuyển dụng",
        fields: [
          { key: "title", label: "Tiêu đề", type: "text", defaultVi: "GROW WITH GIEO.", defaultEn: "GROW WITH GIEO." },
          {
            key: "description",
            label: "Mô tả",
            type: "textarea",
            defaultVi:
              "Mỗi con người mang trong mình những khả năng riêng. GIEO hướng đến môi trường nơi ý tưởng được lắng nghe, năng lực được phát triển và tinh thần sáng tạo được nuôi dưỡng.",
            defaultEn:
              "Everyone brings unique potential. GIEO aims to create an environment where ideas are heard, capabilities grow and creativity is nurtured.",
          },
          { key: "heroImageUrl", label: "Ảnh nền Hero", type: "media_image", defaultVi: "", defaultEn: "" },
        ],
      },
      {
        id: "C02",
        label: "C02 · Văn hóa làm việc",
        fields: [
          { key: "title", label: "Tiêu đề", type: "text", defaultVi: "CREATE. CONNECT. GROW.", defaultEn: "CREATE. CONNECT. GROW." },
          {
            key: "description",
            label: "Mô tả",
            type: "textarea",
            defaultVi:
              "Chúng tôi đề cao sự chủ động, hợp tác, trách nhiệm và học hỏi liên tục. Mỗi thành viên được khuyến khích đóng góp vào ý tưởng, phát triển dự án và kiến tạo giá trị.",
            defaultEn:
              "We value initiative, collaboration, accountability and continuous learning. Every team member is encouraged to contribute ideas, develop projects and create value.",
          },
        ],
      },
    ],
  },
  {
    slug: "contact",
    name: "Liên hệ",
    publicPath: "/contact",
    sections: [
      {
        id: "L01",
        label: "L01 · Đầu trang Liên hệ",
        fields: [
          { key: "title", label: "Tiêu đề", type: "text", defaultVi: "LET’S CREATE SOMETHING MEANINGFUL.", defaultEn: "LET’S CREATE SOMETHING MEANINGFUL." },
          {
            key: "description",
            label: "Mô tả",
            type: "textarea",
            defaultVi:
              "Bạn đang tìm kiếm một đối tác sáng tạo, giải pháp thương hiệu, chiến dịch truyền thông hay đội ngũ đồng hành phát triển dự án? GIEO sẵn sàng lắng nghe, kết nối và cùng bạn phát triển những ý tưởng mới.",
            defaultEn:
              "Looking for a creative partner, brand solution, communication campaign or team to develop a project with? GIEO is ready to listen, connect and develop new ideas with you.",
          },
          { key: "heroImageUrl", label: "Ảnh nền Hero", type: "media_image", defaultVi: "", defaultEn: "" },
        ],
      },
      {
        id: "L02",
        label: "L02 · Thông tin liên hệ",
        fields: [
          { key: "company", label: "Tên đơn vị", type: "text", defaultVi: "GIEO & PARTNER | Creative & Communication Agency", defaultEn: "GIEO & PARTNER | Creative & Communication Agency" },
          { key: "founder", label: "Người đại diện", type: "text", defaultVi: "Nguyễn Quốc Kiệt – Founder & CEO", defaultEn: "Nguyễn Quốc Kiệt – Founder & CEO" },
          { key: "address", label: "Địa chỉ", type: "text", defaultVi: "229 Phạm Văn Đồng, Phường Hạnh Thông, TP. Hồ Chí Minh, Việt Nam", defaultEn: "229 Pham Van Dong, Hanh Thong Ward, Ho Chi Minh City, Vietnam" },
          { key: "phone", label: "Điện thoại", type: "text", defaultVi: "0397 588 756", defaultEn: "0397 588 756" },
          { key: "email", label: "Email", type: "text", defaultVi: "gieoparner@gmail.com", defaultEn: "gieoparner@gmail.com" },
        ],
      },
    ],
  },
];
