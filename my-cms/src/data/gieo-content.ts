import type { ServiceItem } from "@/types";

export const HOME_STATS = [
  { number: "06", vi: "Lĩnh vực tích hợp", en: "Six integrated fields" },
  { number: "01", vi: "Hệ giải pháp đồng bộ", en: "One integrated offering" },
  { number: "360°", vi: "Tư duy toàn diện", en: "Holistic thinking" },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    slug: "branding",
    code: "01",
    nameVi: "Chiến lược & Thương hiệu",
    nameEn: "Strategy & Branding",
    taglineVi: "Xây dựng chiến lược, định vị và phát triển thương hiệu khác biệt.",
    taglineEn: "Build strategy, positioning and distinctive brands.",
    heroTitleVi: "Xây dựng thương hiệu – Kiến tạo khác biệt.",
    heroTitleEn: "BUILD BRANDS. CREATE DIFFERENCE.",
    descriptionVi:
      "Một thương hiệu mạnh bắt đầu từ sự thấu hiểu chính mình, khách hàng và thị trường. GIEO đồng hành nghiên cứu, xác lập định vị và phát triển hệ thống thương hiệu có bản sắc, nhất quán với mục tiêu phát triển.",
    descriptionEn:
      "A strong brand begins with understanding itself, its customers and its market. GIEO supports research, positioning and the development of a distinctive brand system aligned with growth objectives.",
    deliverablesVi:
      "Báo cáo nghiên cứu, tài liệu chiến lược, định vị, hệ thông điệp, Brand Guidelines, kế hoạch marketing.",
    deliverablesEn:
      "Research report, strategy document, positioning, messaging, brand guidelines and marketing plan.",
    approachVi: ["Nghiên cứu", "Định vị", "Phát triển hệ thống", "Kiểm thử ứng dụng", "Bàn giao"],
    approachEn: ["Research", "Position", "Develop system", "Test applications", "Deliver"],
    iconName: "Compass",
    capabilities: [
      {
        name: "Brand Research",
        descriptionVi: "Nghiên cứu thị trường, khách hàng, đối thủ và bối cảnh thương hiệu.",
        descriptionEn: "Research markets, audiences, competitors and brand context.",
      },
      {
        name: "Brand Strategy",
        descriptionVi: "Xây dựng tầm nhìn, sứ mệnh, giá trị, nền tảng và chiến lược thương hiệu.",
        descriptionEn: "Define vision, mission, values, brand platform and strategy.",
      },
      {
        name: "Brand Positioning",
        descriptionVi: "Xác định vị trí, đối tượng và giá trị khác biệt.",
        descriptionEn: "Define positioning, target audiences and differentiated value.",
      },
      {
        name: "Brand Architecture",
        descriptionVi: "Tổ chức thương hiệu mẹ, thương hiệu con và hệ sản phẩm.",
        descriptionEn: "Structure parent brands, sub-brands and product portfolios.",
      },
      {
        name: "Naming & Tagline",
        descriptionVi: "Phát triển tên gọi, tagline và hệ thông điệp.",
        descriptionEn: "Develop names, taglines and messaging.",
      },
      {
        name: "Brand Identity",
        descriptionVi: "Xây dựng logo và hệ thống nhận diện nhất quán.",
        descriptionEn: "Develop logos and consistent identity systems.",
      },
      {
        name: "Marketing Strategy",
        descriptionVi: "Hoạch định chiến lược marketing và truyền thông tích hợp.",
        descriptionEn: "Plan integrated marketing and communications.",
      },
      {
        name: "Brand Consulting",
        descriptionVi: "Tư vấn tái định vị, phát triển và mở rộng thương hiệu.",
        descriptionEn: "Advise on repositioning, development and brand expansion.",
      },
    ],
  },
  {
    slug: "creative",
    code: "02",
    nameVi: "Sáng tạo & Thiết kế",
    nameEn: "Creative & Design",
    taglineVi: "Chuyển hóa ý tưởng thành ngôn ngữ thiết kế và trải nghiệm thị giác.",
    taglineEn: "Translate ideas into design and visual experiences.",
    heroTitleVi: "Thiết kế có mục đích.",
    heroTitleEn: "DESIGN WITH PURPOSE.",
    descriptionVi:
      "GIEO chuyển hóa tư duy chiến lược thành ngôn ngữ thị giác. Mỗi sản phẩm cân bằng thẩm mỹ, công năng, bản sắc và mục tiêu truyền thông, từ ý tưởng chủ đạo đến ứng dụng trên các điểm chạm.",
    descriptionEn:
      "GIEO translates strategic thinking into visual language. Each design balances aesthetics, function, identity and communication objectives, from the central concept to its applications across touchpoints.",
    deliverablesVi: "Bộ thiết kế, mockup, file xuất bản và file nguồn theo thỏa thuận.",
    deliverablesEn: "Design assets, mockups, production files and agreed source files.",
    approachVi: ["Brief", "Concept", "Thiết kế", "Hiệu chỉnh", "Kiểm tra kỹ thuật", "Bàn giao"],
    approachEn: ["Brief", "Concept", "Design", "Revise", "Technical checks", "Deliver"],
    iconName: "PenTool",
    capabilities: [
      {
        name: "Creative Concept",
        descriptionVi: "Phát triển ý tưởng chủ đạo cho thương hiệu, chiến dịch và dự án.",
        descriptionEn: "Develop central concepts for brands, campaigns and projects.",
      },
      {
        name: "Visual Identity",
        descriptionVi: "Thiết kế logo, biểu tượng, màu sắc và hệ nhận diện.",
        descriptionEn: "Design logos, symbols, palettes and identity systems.",
      },
      {
        name: "Graphic Design",
        descriptionVi: "Thiết kế poster, banner, infographic và ấn phẩm.",
        descriptionEn: "Design posters, banners, infographics and publications.",
      },
      {
        name: "Editorial Design",
        descriptionVi: "Thiết kế hồ sơ năng lực, catalogue, sách, tạp chí và kỷ yếu.",
        descriptionEn: "Design profiles, catalogues, books, magazines and proceedings.",
      },
      {
        name: "Packaging Design",
        descriptionVi: "Thiết kế bao bì, nhãn mác, nhận diện sản phẩm.",
        descriptionEn: "Design packaging, labels and product identities.",
      },
      {
        name: "Key Visual",
        descriptionVi: "Phát triển hình ảnh chủ đạo của chương trình và chiến dịch.",
        descriptionEn: "Develop key visuals for events and campaigns.",
      },
      {
        name: "Spatial Design",
        descriptionVi: "Thiết kế gian hàng, triển lãm và không gian trải nghiệm.",
        descriptionEn: "Design booths, exhibitions and experiential spaces.",
      },
      {
        name: "Motion & 3D",
        descriptionVi: "Phát triển đồ họa chuyển động, mô phỏng và thiết kế 3D.",
        descriptionEn: "Develop motion graphics, visualizations and 3D designs.",
      },
    ],
  },
  {
    slug: "media",
    code: "03",
    nameVi: "Truyền thông số & Nội dung",
    nameEn: "Digital & Media",
    taglineVi: "Kết nối thương hiệu với công chúng qua nội dung đa nền tảng.",
    taglineEn: "Connect brands and audiences through multi-platform content.",
    heroTitleVi: "Nội dung tạo kết nối.",
    heroTitleEn: "CONTENT THAT CONNECTS.",
    descriptionVi:
      "Mỗi điểm chạm số là cơ hội kể câu chuyện thương hiệu. GIEO kết hợp chiến lược nội dung, hình ảnh, video và công nghệ để tiếp cận đúng đối tượng, duy trì sự nhất quán và phát triển kết nối lâu dài.",
    descriptionEn:
      "Every digital touchpoint is an opportunity to tell a brand story. GIEO combines content strategy, imagery, video and technology to reach relevant audiences, maintain consistency and build lasting connections.",
    deliverablesVi: "Kế hoạch nội dung, lịch đăng, bộ ấn phẩm, video và báo cáo kết quả.",
    deliverablesEn: "Content plan, publishing calendar, creative assets, videos and performance reports.",
    approachVi: ["Audit", "Kế hoạch", "Sản xuất", "Phân phối", "Đo lường", "Tối ưu"],
    approachEn: ["Audit", "Plan", "Produce", "Distribute", "Measure", "Optimize"],
    iconName: "PlaySquare",
    capabilities: [
      {
        name: "Communication Strategy",
        descriptionVi: "Xây dựng chiến lược và kế hoạch truyền thông tổng thể.",
        descriptionEn: "Develop integrated communication strategies and plans.",
      },
      {
        name: "Social Media Management",
        descriptionVi: "Quản trị fanpage và phát triển kênh mạng xã hội.",
        descriptionEn: "Manage social channels and develop their presence.",
      },
      {
        name: "Content Creation",
        descriptionVi: "Biên tập bài viết, hình ảnh, infographic đa nền tảng.",
        descriptionEn: "Create articles, imagery and infographics across platforms.",
      },
      {
        name: "Photography",
        descriptionVi: "Chụp ảnh sản phẩm, doanh nghiệp, chân dung, sự kiện.",
        descriptionEn: "Produce product, corporate, portrait and event photography.",
      },
      {
        name: "Video Production",
        descriptionVi: "Sản xuất TVC, video giới thiệu, recap, reels và short video.",
        descriptionEn: "Produce commercials, profile videos, recaps, reels and short videos.",
      },
      {
        name: "Website Development",
        descriptionVi: "Thiết kế, phát triển và quản trị website.",
        descriptionEn: "Design, develop and maintain websites.",
      },
      {
        name: "Digital Campaign",
        descriptionVi: "Hoạch định và triển khai chiến dịch truyền thông số.",
        descriptionEn: "Plan and execute digital campaigns.",
      },
      {
        name: "PR & Media Relations",
        descriptionVi: "Biên tập nội dung báo chí và kết nối truyền thông.",
        descriptionEn: "Develop press materials and coordinate media outreach.",
      },
      {
        name: "Media Analytics",
        descriptionVi: "Theo dõi, báo cáo và đánh giá hiệu quả truyền thông.",
        descriptionEn: "Track, report and evaluate communication performance.",
      },
    ],
  },
  {
    slug: "events",
    code: "04",
    nameVi: "Sự kiện & Trải nghiệm",
    nameEn: "Event & Experience",
    taglineVi: "Kiến tạo sự kiện và trải nghiệm có dấu ấn.",
    taglineEn: "Create memorable events and experiences.",
    heroTitleVi: "Kiến tạo khoảnh khắc – Để lại dấu ấn.",
    heroTitleEn: "CREATE MOMENTS. LEAVE IMPACT.",
    descriptionVi:
      "GIEO tiếp cận sự kiện như một sản phẩm sáng tạo tổng thể, kết hợp nội dung, thiết kế không gian, công nghệ, truyền thông và vận hành. Mỗi chương trình được định hướng theo mục tiêu và trải nghiệm người tham dự.",
    descriptionEn:
      "GIEO approaches events as integrated creative experiences, combining content, spatial design, technology, communication and operations. Each program is shaped around its objectives and audience experience.",
    deliverablesVi: "Đề án, concept, kịch bản, thiết kế, kế hoạch vận hành, tư liệu và báo cáo tổng kết.",
    deliverablesEn: "Proposal, concept, script, designs, operational plan, event documentation and final report.",
    approachVi: ["Mục tiêu", "Concept", "Kịch bản", "Sản xuất", "Vận hành", "Tổng kết"],
    approachEn: ["Objectives", "Concept", "Script", "Production", "Operations", "Review"],
    iconName: "Sparkles",
    capabilities: [
      {
        name: "Conference & Seminar",
        descriptionVi: "Tổ chức hội nghị, hội thảo khoa học và chuyên ngành.",
        descriptionEn: "Organize conferences, academic seminars and industry meetings.",
      },
      {
        name: "Forum & Talkshow",
        descriptionVi: "Phát triển nội dung, kết nối diễn giả, tổ chức diễn đàn.",
        descriptionEn: "Develop content, coordinate speakers and organize forums.",
      },
      {
        name: "Exhibition & Trade Show",
        descriptionVi: "Thiết kế, tổ chức triển lãm, hội chợ và gian hàng.",
        descriptionEn: "Design and organize exhibitions, trade shows and booths.",
      },
      {
        name: "Launching Ceremony",
        descriptionVi: "Tổ chức lễ ra mắt, khai trương, công bố sản phẩm.",
        descriptionEn: "Organize launches, openings and product announcements.",
      },
      {
        name: "Brand Activation",
        descriptionVi: "Phát triển tương tác và trải nghiệm thương hiệu.",
        descriptionEn: "Develop brand activations and interactive experiences.",
      },
      {
        name: "Awards & Recognition",
        descriptionVi: "Tổ chức chương trình vinh danh và trao giải.",
        descriptionEn: "Organize recognition programs and award ceremonies.",
      },
      {
        name: "Event Production",
        descriptionVi: "Sản xuất sân khấu, thiết bị, ấn phẩm và không gian.",
        descriptionEn: "Coordinate stage, equipment, publications and venue production.",
      },
      {
        name: "Event Operations",
        descriptionVi: "Điều phối nhân sự, hậu cần, tiến độ và vận hành.",
        descriptionEn: "Coordinate staffing, logistics, schedules and event operations.",
      },
    ],
  },
  {
    slug: "heritage",
    code: "05",
    nameVi: "Văn hóa & Di sản",
    nameEn: "Culture & Heritage",
    taglineVi: "Phát huy giá trị văn hóa, di sản bằng giải pháp sáng tạo.",
    taglineEn: "Advance cultural and heritage value through creative solutions.",
    heroTitleVi: "Di sản khơi nguồn tương lai.",
    heroTitleEn: "HERITAGE INSPIRES THE FUTURE.",
    descriptionVi:
      "Văn hóa và di sản là nguồn lực quan trọng của công nghiệp sáng tạo. GIEO kết nối giá trị truyền thống với thiết kế, công nghệ và truyền thông đương đại, hướng đến đưa bản sắc Việt Nam đến gần hơn với công chúng.",
    descriptionEn:
      "Culture and heritage are important resources for the creative industries. GIEO connects traditional values with design, technology and contemporary communication to bring Vietnamese identity closer to audiences.",
    deliverablesVi: "Hồ sơ ý tưởng, nội dung, thiết kế, ấn phẩm văn hóa và giải pháp trải nghiệm.",
    deliverablesEn: "Concept documents, content, designs, cultural publications and experience solutions.",
    approachVi: [
      "Nghiên cứu",
      "Thẩm định tư liệu",
      "Concept",
      "Phối hợp chuyên gia",
      "Triển khai",
      "Đánh giá",
    ],
    approachEn: [
      "Research",
      "Validate materials",
      "Concept",
      "Expert coordination",
      "Delivery",
      "Review",
    ],
    iconName: "Landmark",
    capabilities: [
      {
        name: "Cultural Research",
        descriptionVi: "Nghiên cứu tư liệu, phát triển nội dung văn hóa.",
        descriptionEn: "Research cultural materials and develop cultural content.",
      },
      {
        name: "Heritage Branding",
        descriptionVi: "Xây dựng thương hiệu dựa trên bản sắc bản địa.",
        descriptionEn: "Develop brands rooted in local cultural identity.",
      },
      {
        name: "Cultural Exhibition",
        descriptionVi: "Phát triển nội dung, concept và tổ chức triển lãm.",
        descriptionEn: "Develop exhibition content, concepts and delivery.",
      },
      {
        name: "Heritage Storytelling",
        descriptionVi: "Kể chuyện di sản bằng nội dung, hình ảnh và trải nghiệm.",
        descriptionEn: "Tell heritage stories through content, images and experiences.",
      },
      {
        name: "Digital Heritage",
        descriptionVi: "Kết nối và phối hợp triển khai giải pháp số hóa di sản.",
        descriptionEn: "Connect partners and coordinate heritage digitization solutions.",
      },
      {
        name: "Cultural Products",
        descriptionVi: "Phát triển sản phẩm sáng tạo từ nguồn lực văn hóa.",
        descriptionEn: "Develop creative products from cultural resources.",
      },
      {
        name: "Cultural Programs",
        descriptionVi: "Xây dựng chương trình quảng bá văn hóa và nghệ thuật.",
        descriptionEn: "Develop cultural and arts promotion programs.",
      },
      {
        name: "Creative Industry Projects",
        descriptionVi: "Tư vấn, kết nối, phát triển dự án công nghiệp văn hóa.",
        descriptionEn: "Advise on and connect creative industry projects.",
      },
    ],
  },
  {
    slug: "community",
    code: "06",
    nameVi: "Cộng đồng & Giáo dục",
    nameEn: "Community & Education",
    taglineVi: "Kết nối con người, phát triển tri thức và tác động tích cực.",
    taglineEn: "Connect people, grow knowledge and foster positive impact.",
    heroTitleVi: "Phát triển con người – Cùng nhau trưởng thành.",
    heroTitleEn: "EMPOWER PEOPLE. GROW TOGETHER.",
    descriptionVi:
      "GIEO phát triển định hướng kết nối doanh nghiệp, chuyên gia, tổ chức giáo dục và cộng đồng nhằm mở rộng cơ hội học hỏi, trải nghiệm và phát triển năng lực qua các hoạt động thực tiễn.",
    descriptionEn:
      "GIEO aims to connect businesses, experts, educational organizations and communities, creating opportunities for learning, experience and capability development through practical activities.",
    deliverablesVi: "Đề án chương trình, bộ nội dung, kế hoạch, tài liệu truyền thông và báo cáo đánh giá.",
    deliverablesEn:
      "Program proposal, content package, implementation plan, communication materials and evaluation report.",
    approachVi: ["Thấu hiểu cộng đồng", "Xác định mục tiêu", "Đồng thiết kế", "Triển khai", "Đánh giá"],
    approachEn: ["Understand community", "Define goals", "Co-design", "Deliver", "Evaluate"],
    iconName: "Users",
    capabilities: [
      {
        name: "University Tour",
        descriptionVi: "Phát triển chuỗi chương trình kết nối sinh viên tại trường đại học.",
        descriptionEn: "Develop university-based programs for student engagement.",
      },
      {
        name: "Workshop & Training",
        descriptionVi: "Xây dựng workshop, hội thảo và hoạt động đào tạo.",
        descriptionEn: "Develop workshops, seminars and training activities.",
      },
      {
        name: "Community Development",
        descriptionVi: "Xây dựng mô hình, chiến lược, chương trình phát triển cộng đồng.",
        descriptionEn: "Develop community models, strategies and programs.",
      },
      {
        name: "Youth Engagement",
        descriptionVi: "Kết nối và phát triển năng lực người trẻ.",
        descriptionEn: "Engage young people and develop their capabilities.",
      },
      {
        name: "CSR Programs",
        descriptionVi: "Phát triển chương trình trách nhiệm xã hội doanh nghiệp.",
        descriptionEn: "Develop corporate social responsibility programs.",
      },
      {
        name: "Educational Campaign",
        descriptionVi: "Xây dựng chiến dịch truyền thông giáo dục.",
        descriptionEn: "Develop educational communication campaigns.",
      },
      {
        name: "Social Impact Projects",
        descriptionVi: "Phát triển dự án hướng đến tác động xã hội tích cực.",
        descriptionEn: "Develop projects aimed at positive social impact.",
      },
      {
        name: "Sustainable Development",
        descriptionVi: "Xây dựng chương trình truyền thông và hành động vì phát triển bền vững.",
        descriptionEn: "Develop communication and action programs for sustainable development.",
      },
    ],
  },
];

// Keep existing H03 settings for the six built-in services, even when some are hidden.
export function homeServiceKey(slug: string) {
  const index = SERVICES_DATA.findIndex((service) => service.slug === slug);
  return index < 0 ? `svc-${slug}-` : `svc${index + 1}`;
}

export const PROCESS_STEPS = [
  {
    step: "01",
    name: "Discover",
    vi: "Thấu hiểu nhu cầu, mục tiêu và bối cảnh.",
    en: "Understand needs, objectives and context.",
  },
  {
    step: "02",
    name: "Strategize",
    vi: "Hoạch định chiến lược và cách tiếp cận.",
    en: "Define strategy and approach.",
  },
  {
    step: "03",
    name: "Create",
    vi: "Phát triển ý tưởng, nội dung và thiết kế.",
    en: "Develop ideas, content and design.",
  },
  {
    step: "04",
    name: "Execute",
    vi: "Sản xuất, điều phối, quản lý chất lượng.",
    en: "Produce, coordinate and manage quality.",
  },
  {
    step: "05",
    name: "Evaluate",
    vi: "Đánh giá kết quả và tối ưu giải pháp.",
    en: "Evaluate outcomes and refine solutions.",
  },
  {
    step: "06",
    name: "Grow",
    vi: "Tiếp nối giá trị và mở rộng cơ hội.",
    en: "Build on value and expand opportunities.",
  },
];

export const CORE_VALUES_GIEOA = [
  {
    letter: "G",
    name: "Grounded",
    vi: "Bén rễ sâu: lấy thực tiễn, tri thức và sự thấu hiểu làm nền tảng.",
    en: "Build on real-world context, knowledge and understanding.",
  },
  {
    letter: "I",
    name: "Imagination",
    vi: "Nghĩ rộng mở: khám phá khả năng mới, vượt giới hạn tư duy.",
    en: "Explore new possibilities beyond conventional thinking.",
  },
  {
    letter: "E",
    name: "Empathy",
    vi: "Hiểu lòng người: đặt con người ở trung tâm.",
    en: "Put people at the heart of creativity.",
  },
  {
    letter: "O",
    name: "Originality",
    vi: "Giữ chất riêng: tôn trọng bản sắc và tính nguyên bản.",
    en: "Respect identity and originality.",
  },
  {
    letter: "A",
    name: "Action",
    vi: "Làm đến cùng: biến ý tưởng thành hành động có trách nhiệm.",
    en: "Turn ideas into action with accountability.",
  },
];

export const CONTACT_INFO = {
  company: "GIEO & PARTNER | Creative & Communication Agency",
  founder: "Nguyễn Quốc Kiệt – Founder & CEO",
  founderTitles: "Creative Designer | Creative Strategist | Event Organizer",
  addressVi: "229 Phạm Văn Đồng, Phường Hạnh Thông, TP. Hồ Chí Minh, Việt Nam",
  addressEn: "229 Pham Van Dong, Hanh Thong Ward, Ho Chi Minh City, Vietnam",
  phone: "0397 588 756",
  email: "gieoparner@gmail.com",
  website: "gieopartner.vn",
};

export const JOB_FAMILIES = [
  { dept: "Strategy & Account", roles: "Strategic Planner, Account Executive" },
  { dept: "Creative & Design", roles: "Graphic Designer, Creative Executive" },
  { dept: "Digital & Media", roles: "Content Creator, Photographer, Video Editor" },
  { dept: "Event & Production", roles: "Event Executive, Event Coordinator" },
  { dept: "Business & Partnership", roles: "Business Development, Partnership Executive" },
  {
    dept: "Internship",
    rolesVi: "Thực tập sinh, cộng tác viên",
    rolesEn: "Interns, collaborators",
  },
];
