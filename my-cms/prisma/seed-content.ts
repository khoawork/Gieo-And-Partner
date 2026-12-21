import { statSync } from "node:fs";
import { join } from "node:path";
import type { Prisma } from "@prisma/client";

type Content = {
  slug: string;
  category: string;
  image: string;
  titleVi: string;
  titleEn: string;
  excerptVi: string;
  excerptEn: string;
  contentVi: string;
  contentEn: string;
  roleVi?: string;
  roleEn?: string;
};

const projects: Content[] = [
  {
    slug: "nep-moi-nhan-dien-thuong-hieu-gao",
    category: "branding",
    image: "brand-story",
    titleVi: "Nếp Mới · Nhận diện thương hiệu gạo",
    titleEn: "Nếp Mới · A rice brand identity",
    excerptVi: "Đề xuất hệ bao bì giúp người mua chọn gạo theo món ăn và độ dẻo mong muốn.",
    excerptEn: "A packaging concept that helps shoppers choose rice by dish and texture.",
    roleVi: "Định vị và thiết kế bao bì",
    roleEn: "Positioning and packaging",
    contentVi: "Người mua có thể biết mình muốn nấu xôi hay cơm rang nhưng chưa quen tên giống gạo. Nếp Mới đưa gợi ý món ăn lên mặt trước, bên cạnh tên giống và thang độ dẻo. Mặt sau dành cho hướng dẫn đong nước, bảo quản và thông tin vùng trồng.\n\nBộ mẫu gồm ba túi gạo và nhãn kệ tương ứng. Trong buổi thử, người tham gia sẽ chọn một túi để nấu món cụ thể, rồi kể lại dấu hiệu đã giúp họ quyết định.",
    contentEn: "A shopper may know they want to make sticky rice or fried rice without knowing the variety. Nếp Mới puts a suggested dish, the grain name and a texture scale on the front. The reverse covers water ratios, storage and origin.\n\nThe prototype includes three bags and matching shelf labels. A test invites shoppers to choose a bag for a particular recipe and explain which detail guided their decision.",
  },
  {
    slug: "so-tay-mau-cua-pho",
    category: "creative",
    image: "design-tools",
    titleVi: "Màu của phố · Sổ tay thị giác",
    titleEn: "Street Colours · A visual notebook",
    excerptVi: "Đề xuất ấn phẩm bỏ túi ghi lại bảng màu của biển hiệu, mái hiên và cửa tiệm.",
    excerptEn: "A pocket publication exploring the colours of shop signs, awnings and storefronts.",
    roleVi: "Chỉ đạo mỹ thuật và thiết kế ấn phẩm",
    roleEn: "Art direction and editorial design",
    contentVi: "Mỗi trang đôi bắt đầu bằng một chi tiết nhỏ trên phố. Bên cạnh ảnh chụp là dải màu lấy từ chi tiết ấy và một dòng ghi chú về thời điểm quan sát. Màu của cùng một cánh cửa có thể thay đổi ra sao sau cơn mưa?\n\nCuối sổ là tờ bản đồ gấp và các ô trống để người đọc tự bổ sung màu sắc trên tuyến đường mình đi. Bản in thử sẽ được đối chiếu dưới ánh sáng tự nhiên trước khi chọn giấy.",
    contentEn: "Each spread starts with a street detail. A photograph sits beside a palette and a note on the time of day. How does the colour of the same door change after rain?\n\nA fold-out map and empty swatches invite readers to record colours along their own walks. Print proofs will be compared in daylight before choosing the paper.",
  },
  {
    slug: "sau-khung-hinh-chuyen-nghe",
    category: "media",
    image: "service-media",
    titleVi: "Sau khung hình · Chuyện nghề sáng tạo",
    titleEn: "Behind the Frame · Creative conversations",
    excerptVi: "Đề xuất chuỗi phim trò chuyện với người làm nghề qua một bản nháp họ còn lưu giữ.",
    excerptEn: "A proposed interview series exploring a creative practice through a draft its maker kept.",
    roleVi: "Kịch bản, sản xuất và biên tập video",
    roleEn: "Scripting, production and editing",
    contentVi: "Mỗi khách mời mang tới một bản nháp cùng phiên bản cuối. Máy quay ghi lại khoảnh khắc họ chỉ ra một chi tiết từng khiến cả nhóm phân vân. Câu chuyện tiếp tục từ lý do thay đổi và phản hồi của người sử dụng.\n\nMột tập gồm cuộc trò chuyện đầy đủ, đoạn phim dọc có phụ đề và bộ ảnh cận cảnh. Trước khi phát hành, khách mời sẽ duyệt các tư liệu được phép xuất hiện.",
    contentEn: "Each guest brings a draft and its final version. The camera follows as they point out a detail that divided the team. The conversation explores why it changed and how people responded.\n\nEach episode includes a full conversation, a captioned vertical clip and close-up stills. Guests will review which materials can appear before release.",
  },
  {
    slug: "dem-thanh-am-ben-song",
    category: "events",
    image: "service-events",
    titleVi: "Thanh âm bên sông · Đêm nhạc ngoài trời",
    titleEn: "Riverside Sounds · An outdoor concert",
    excerptVi: "Ý tưởng đêm nhạc kết hợp bản thu âm thanh đô thị với phần trình diễn trực tiếp.",
    excerptEn: "A concert proposal pairing field recordings from the city with live performances.",
    roleVi: "Kịch bản sân khấu và trải nghiệm khán giả",
    roleEn: "Stage direction and audience experience",
    contentVi: "Tiếng máy ghe, tiếng rao và nhịp chân trên cầu mở đầu cho ba phần của đêm diễn. Giữa hai tiết mục, khán giả nghe một đoạn thu ngắn rồi nhận ra nhịp điệu quen thuộc khi ban nhạc tiếp lời.\n\nKế hoạch sản xuất gồm sơ đồ khu vực nghe, bảng chuyển cảnh và lịch tổng duyệt. Tại lối ra, một bản đồ đánh dấu nơi thu từng âm thanh để khán giả có thể tìm lại chúng vào ngày hôm sau.",
    contentEn: "Boat engines, street calls and footsteps on a bridge introduce three movements. Between songs, the audience hears a short recording and then recognises its rhythm as the musicians take over.\n\nThe production plan includes a listening area map, cue sheet and rehearsal schedule. A map at the exit shows where each sound was recorded so listeners can revisit it the next day.",
  },
  {
    slug: "ky-uc-trong-anh-trien-lam",
    category: "heritage",
    image: "exhibition-space",
    titleVi: "Ký ức trong ảnh · Triển lãm gia đình",
    titleEn: "Memories in Print · A family photo exhibition",
    excerptVi: "Đề xuất triển lãm đưa lời kể của các thế hệ vào bên cạnh những bức ảnh gia đình.",
    excerptEn: "An exhibition concept pairing family photographs with recollections across generations.",
    roleVi: "Giám tuyển nội dung và thiết kế trưng bày",
    roleEn: "Curation and exhibition design",
    contentVi: "Ba cụm ảnh về bữa cơm, ngày đi học và chuyến đi xa tạo thành tuyến tham quan. Ở mỗi cụm, người xem có thể nghe hai thành viên kể về cùng một tấm ảnh và nhận ra những chi tiết khác nhau trong ký ức của họ.\n\nGia đình lựa chọn ảnh, cách ghi tên và phạm vi chia sẻ. Bản sao dùng để trưng bày đi kèm phiếu nguồn gốc, còn bản gốc được trả lại sau khi số hóa.",
    contentEn: "Three groups of photographs trace family meals, school days and journeys away from home. At each stop, visitors can hear two relatives describe one photograph and discover the different details each remembers.\n\nFamilies choose the images, credits and sharing permissions. Exhibition copies carry provenance notes and the original prints return to their owners after scanning.",
  },
  {
    slug: "lop-hoc-ke-chuyen-khu-pho",
    category: "community",
    image: "creative-workshop",
    titleVi: "Kể chuyện khu phố · Lớp học cộng đồng",
    titleEn: "Neighbourhood Stories · A community workshop",
    excerptVi: "Đề xuất lớp học thực hành phỏng vấn và làm báo tường từ những câu chuyện gần nhà.",
    excerptEn: "A workshop proposal for turning neighbourhood interviews into a community newspaper.",
    roleVi: "Thiết kế học liệu và điều phối lớp học",
    roleEn: "Learning design and facilitation",
    contentVi: "Buổi đầu, mỗi nhóm chọn một địa điểm gần nhà và viết ba câu hỏi mở. Các nhóm đổi vai người hỏi và người kể để tập lắng nghe trước khi gặp nhân vật.\n\nBuổi tiếp theo dành cho việc chọn ảnh, biên tập lời kể và dàn trang. Sau khi nhân vật duyệt nội dung, các tờ báo được ghép thành một bức tường chung, có chỗ để người đọc bổ sung ký ức của mình.",
    contentEn: "In the first session, each group chooses a place near home and writes three open questions. Participants swap interviewer and storyteller roles to practise listening before meeting a contributor.\n\nThe next session covers picture selection, editing and layout. Once contributors approve their stories, the pages form a shared wall with room for readers to add their own memories.",
  },
];

const insights: Content[] = [
  {
    slug: "ba-cau-hoi-truoc-buoi-khoi-dong",
    category: "gieo-news",
    image: "project-conversation",
    titleVi: "Ba câu hỏi để bắt đầu một dự án cùng GIEO",
    titleEn: "Three questions to start a project with GIEO",
    excerptVi: "Một bản tóm tắt dự án có thể bắt đầu từ người xem, hành động mong đợi và giới hạn thực tế.",
    excerptEn: "Start a brief with the audience, the action you want them to take and the limits of the project.",
    contentVi: "Ai sẽ gặp sản phẩm đầu tiên? Hãy hình dung một người cụ thể, nơi họ đứng và thời gian họ có. Một tấm biển đọc từ xe buýt cần cách trình bày khác với một trang giới thiệu trên điện thoại.\n\nSau khi xem, họ cần làm gì? Chọn một hành động có thể quan sát, chẳng hạn tìm được lối vào. Cuối cùng, điều gì đã cố định? Ghi rõ ngày ra mắt, vị trí đặt biển và người duyệt để nhóm thiết kế biết phần nào còn có thể thử.",
    contentEn: "Who will encounter the work first? Picture one person, where they stand and how much time they have. A sign seen from a bus needs a different layout from a landing page on a phone.\n\nWhat should they do next? Choose an observable action, such as finding the entrance. Finally, what is fixed? Record the launch date, the sign location and who approves it so the team knows where it can experiment.",
  },
  {
    slug: "hoi-an-doc-pho-qua-chi-tiet",
    category: "culture-heritage",
    image: "service-heritage",
    titleVi: "Đọc phố Hội qua những chi tiết nhỏ",
    titleEn: "Reading Hội An through small details",
    excerptVi: "Một bài tập quan sát dành cho người muốn kể chuyện di sản bằng ảnh và lời ghi chép.",
    excerptEn: "A field exercise in telling heritage stories through photographs and notes.",
    contentVi: "Chọn một đoạn phố ngắn và đi qua hai lần. Lần đầu, ghi lại những vật dễ nhận ra từ xa. Lần sau, dừng ở một chiếc đèn, một biển gỗ hay bậc cửa có dấu chân mòn.\n\nKhi ghép hai khung hình, hãy tách điều mình nhìn thấy khỏi điều mình suy đoán. Nếu có thể, xin phép người trông coi ngôi nhà để hỏi thêm. Một chú thích tốt giúp người xem biết chi tiết nào đến từ lời kể của chủ nhà.",
    contentEn: "Walk the same short street twice. First, record what stands out from a distance. Then pause at a lantern, a wooden sign or a doorstep worn by footsteps.\n\nWhen pairing the two frames, separate observation from assumption. Ask the person looking after the house for permission to learn more. A good caption tells readers which details come from the resident’s account.",
  },
  {
    slug: "bien-tap-anh-cho-bai-viet",
    category: "creative-insights",
    image: "editorial-workspace",
    titleVi: "Chọn ba bức ảnh cho một câu chuyện",
    titleEn: "Choosing three photographs for one story",
    excerptVi: "Ba khung hình với ba nhiệm vụ riêng giúp người đọc theo dõi một bài viết từ đầu đến cuối.",
    excerptEn: "Give each frame a different job to guide a reader through an article.",
    contentVi: "Ảnh mở đầu đặt người đọc vào bối cảnh. Nếu bài viết kể về một xưởng in, hãy cho thấy vị trí bàn làm việc và máy in trong cùng khung hình. Ảnh tiếp theo có thể tiến lại gần bàn tay đang căn giấy.\n\nĐể kết bài, thử chọn một chi tiết hé lộ kết quả, như vệt mực còn ướt trên tờ in đầu tiên. Xếp cả ba ảnh cạnh nhau ở kích thước điện thoại và kiểm tra xem người đọc có thể kể lại trình tự chỉ bằng hình ảnh hay không.",
    contentEn: "The opening photograph establishes the setting. For a print studio, show the worktable and the press in one frame. Move closer for the next shot to show hands aligning the paper.\n\nEnd on a detail that reveals the outcome, such as wet ink on the first print. Place the three images side by side at phone size and see if a reader can retell the sequence from the pictures alone.",
  },
  {
    slug: "thu-thong-diep-thuong-hieu",
    category: "branding-marketing",
    image: "service-branding",
    titleVi: "Thử thông điệp thương hiệu trong một phút",
    titleEn: "A one-minute brand message test",
    excerptVi: "Một cách thử nhanh để biết người xem nhớ gì sau lần đầu gặp thương hiệu.",
    excerptEn: "A quick exercise to find out what people recall after a first encounter with a brand.",
    contentVi: "Đưa cho người tham gia xem một mẫu quảng cáo trong vài giây rồi cất đi. Mời họ kể lại sản phẩm dành cho ai và vì sao họ nghĩ vậy. Ghi nguyên văn câu trả lời trước khi giải thích ý tưởng.\n\nĐặt các câu trả lời cạnh thông điệp ban đầu. Nếu người xem chỉ nhớ màu sắc, hãy thử đưa lợi ích chính lên dòng đầu và giữ nguyên các yếu tố khác. Lặp lại với người chưa xem bản cũ.",
    contentEn: "Show a participant an ad for a few seconds, then put it away. Ask who the product is for and what gave them that impression. Write down their exact words before explaining the idea.\n\nCompare these answers with the intended message. If people recall only the colour, move the main benefit to the first line and leave everything else unchanged. Repeat with someone who has not seen the earlier version.",
  },
  {
    slug: "tong-duyet-tu-goc-nhin-khach-moi",
    category: "event-stories",
    image: "strategy-advisory",
    titleVi: "Tổng duyệt từ góc nhìn của khách mời",
    titleEn: "Rehearsing an event as a guest",
    excerptVi: "Thử đi từ cửa vào đến hàng ghế cuối để phát hiện những điểm khách dễ bỏ lỡ.",
    excerptEn: "Walk from the entrance to the back row to discover what guests might miss.",
    contentVi: "Giao thư mời cho một đồng nghiệp chưa xem sơ đồ và để họ tự tìm phòng. Ghi lại nơi họ dừng chân, quay lại hoặc cần hỏi đường. Đây là các vị trí nên kiểm tra biển chỉ dẫn.\n\nTừ hàng ghế cuối, thử đọc tên diễn giả và nghe một câu hỏi từ khán phòng. Gửi từng ghi nhận cho người phụ trách cùng ảnh vị trí cụ thể, sau đó đi lại toàn bộ tuyến khi đã điều chỉnh.",
    contentEn: "Hand an invitation to a colleague who has not seen the floor plan and let them find the room. Note where they pause, turn back or ask for directions. Check the signs at those points.\n\nFrom the back row, read a speaker’s name and listen to a question from the floor. Send each observation to its owner with a photograph of the location, then walk the route again after changes.",
  },
  {
    slug: "gop-y-sau-lop-hoc-cong-dong",
    category: "community-impact",
    image: "studio-collaboration",
    titleVi: "Sau lớp học, người tham gia mang gì về?",
    titleEn: "What stays with people after a workshop?",
    excerptVi: "Dùng một tấm thẻ nhỏ để kết nối phản hồi cuối buổi với hoạt động tiếp theo.",
    excerptEn: "A simple card can connect feedback at the end of a session with the next activity.",
    contentVi: "Cuối buổi, phát cho mỗi người một tấm thẻ hai mặt. Một mặt ghi điều họ muốn thử ngay trong tuần, mặt kia ghi điều có thể khiến họ gặp khó khăn. Người tham gia có thể để thẻ ẩn danh.\n\nNhóm điều phối xếp thẻ theo chủ đề và chọn một vướng mắc để mở đầu buổi sau. Khi giới thiệu bài tập mới, hãy nhắc lại câu hỏi đã gợi ý cho bài tập đó để người học thấy phản hồi của mình được sử dụng ra sao.",
    contentEn: "At the end, give everyone a two-sided card. On one side, write something to try this week. On the other, write what might get in the way. Cards can be anonymous.\n\nGroup the cards by theme and choose one obstacle to open the next session. When introducing the new exercise, repeat the question that inspired it so learners see what happened to their feedback.",
  },
];

export async function seedContent(db: Prisma.TransactionClient) {
  const entries = [
    ...projects.map((post) => ({ ...post, type: "PROJECT" })),
    ...insights.map((post) => ({ ...post, type: "INSIGHT" })),
  ];
  const categories = await db.category.findMany({ select: { id: true, slug: true, type: true } });
  const covers = entries.map(({ image, titleVi, titleEn }) => {
    const filename = `${image}.jpg`;
    const url = `/images/editorial/${filename}`;
    return {
      filename, originalName: filename, url, r2Key: `local:${url}`, folder: "post-images",
      mimeType: "image/jpeg", size: statSync(join(process.cwd(), "public", url)).size,
      altVi: titleVi, altEn: titleEn,
    };
  });
  await db.media.createMany({ data: covers, skipDuplicates: true });
  const images = await db.media.findMany({
    where: { r2Key: { in: covers.map((cover) => cover.r2Key) } },
    select: { id: true, r2Key: true },
  });
  const now = Date.now();
  const data = entries.map(({ category, image, ...post }, index) => {
    const cat = categories.find((c) => c.slug === category && c.type === post.type);
    const cover = images.find((m) => m.r2Key === `local:/images/editorial/${image}.jpg`);
    if (!cat || !cover) throw new Error(`Missing category or image for ${post.slug}`);
    return {
      ...post,
      categoryId: cat.id,
      featuredImageId: cover.id,
      status: "PUBLISHED",
      isFeatured: true,
      timeline: post.type === "PROJECT" ? "2026" : null,
      publishedAt: new Date(now - index * 60_000),
    };
  });
  return db.post.createMany({ data, skipDuplicates: true });
}
