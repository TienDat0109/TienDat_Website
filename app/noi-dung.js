// =====================================================================
// NỘI DUNG TRANG WEB — sửa chữ, ảnh, link ở file này là đủ.
// Chỗ nào ghi "TẠM" là nội dung tạm, chờ Đạt gửi nội dung thật.
// =====================================================================

export const THONG_TIN = {
  ten: "Nguyễn Tiến Đạt",
  tenDong1: "TIẾN",
  tenDong2: "ĐẠT",
  vaiTro: "Video Editor · AI Production · Web Designer",
  anhDaiDien: "/avatar.jpg",
  loiChao: "Xin chào, mình là",
  gioiThieuNgan:
    "Mình dựng video, sản xuất hình ảnh và video bằng AI, và thiết kế website, giúp thương hiệu kể câu chuyện của mình đẹp hơn, nhanh hơn.",
  trangThai: "Đang nhận dự án mới",
  nutLienHe: "Liên hệ với mình",
  // TẠM: chờ Đạt xác nhận các con số thật
  danhGia: "Được 12+ khách hàng tin tưởng",
  soLieuPhai: "3M+ lượt xem từ các video đã dựng",
};

export const MUC_MENU = [
  { id: "trang-chu", nhan: "Trang chủ" },
  { id: "gioi-thieu", nhan: "Giới thiệu" },
  { id: "chuyen-mon", nhan: "Chuyên môn" },
  { id: "dung-video", nhan: "Dựng video" },
  { id: "ai-production", nhan: "AI Production" },
  { id: "website", nhan: "Website" },
  { id: "du-an", nhan: "Dự án tiêu biểu" },
  { id: "lien-he", nhan: "Liên hệ" },
];

// TẠM: chờ Đạt gửi danh sách công cụ thật
export const CONG_CU = [
  { ten: "Premiere Pro", chu: "Pr", mau: "#9999FF" },
  { ten: "After Effects", chu: "Ae", mau: "#9999FF" },
  { ten: "Công cụ AI", chu: "AI", mau: "#F0C255" },
];
export const SO_CONG_CU_THEM = "10+";

// TẠM: chờ Đạt gửi link thật
export const MANG_XA_HOI = [
  { ten: "Facebook", chu: "Fb", link: "#" },
  { ten: "TikTok", chu: "Tt", link: "#" },
  { ten: "YouTube", chu: "Yt", link: "#" },
  { ten: "Instagram", chu: "Ig", link: "#" },
];

// Bong bóng ở đầu trang. Có thể là ảnh (anh) hoặc video ngắn (video, file .mp4).
// Hiện dùng ảnh sản phẩm có sẵn trên trang cũ. Khi có video dọc thì thêm "video".
export const BONG_BONG = [
  { anh: "/thumbnails/miami-vice-festival.png" },
  { anh: "/thumbnails/bee-construction.jpg" },
  { anh: "/thumbnails/t98-signs.png" },
  { anh: "/thumbnails/miami-vice-pool.png" },
  { anh: "/video-anh-bia/dang-man-v2.jpg" },
  { anh: "/thumbnails/miami-vice-villa.png" },
  { anh: "/video-anh-bia/video-0728b.jpg" },
  { anh: "/thumbnails/explorer.jpg" },
  { anh: "/video-anh-bia/miami-vice-42.jpg" },
  { anh: "/thumbnails/t98-recovery.png" },
  { anh: "/video-anh-bia/dlg-ad-2.jpg" },
  { anh: "/thumbnails/miami-vice-dolphins.png" },
  { anh: "/video-anh-bia/video-0728.jpg" },
  { anh: "/thumbnails/miami-vice-boating.png" },
  { anh: "/video-anh-bia/dlg-ad-3.jpg" },
  { anh: "/thumbnails/t98-injury.png" },
  { anh: "/video-anh-bia/miami-vice-43.jpg" },
  { anh: "/thumbnails/miami-vice-water.png" },
  { anh: "/thumbnails/t98-exam.png" },
  { anh: "/thumbnails/miami-vice-day.png" },
];

export const CHU_HAI_BEN = {
  trai: ["Dựng video", "AI Production", "Thiết kế website"],
  phai: ["Ý tưởng của bạn,", "câu chuyện của thương hiệu,", "kể lại bằng hình ảnh"],
};

// Dải khách hàng chạy ngang. Có "logo" thì hiện logo (màu trắng), không có thì hiện chữ.
// Logo đặt trong thư mục public/logo/. "cao": chiều cao logo (điểm ảnh), logo vuông nên cao hơn logo dài.
export const KHACH_HANG = [
  { ten: "Bee Construction", logo: "/logo/bee-construction.png", cao: 58 },
  { ten: "Dang Law Group", logo: "/logo/dang-law-group.png", cao: 62 },
  { ten: "LT Commercial Group", logo: "/logo/lt-commercial-group.png", cao: 62 },
  { ten: "T98 Rehab & Chiropractic", logo: "/logo/t98.png", cao: 54 },
  { ten: "Miami Vice Luxury Retreat", logo: "/logo/miami-vice.png", cao: 46 },
  { ten: "BOND", logo: "/logo/bond.png", cao: 36 },
];
export const CAU_KHACH_HANG = "Đồng hành cùng các thương hiệu tại Việt Nam và Mỹ";

// =====================================================================
// ĐỢT 2
// =====================================================================

// ----- Giới thiệu -----
export const GIOI_THIEU = {
  doanVan:
    "Mình là Đạt. Mình dựng video, làm hình ảnh và video bằng AI, và thiết kế website, để thương hiệu của bạn được nhìn thấy, được nhớ đến và được chọn.",
  // TẠM: số dự án lấy từ trang cũ, chờ Đạt xác nhận
  soLon: 50,
  soLonDuoi: "+",
  moTaSo:
    "dự án video, hình ảnh AI và website đã hoàn thành cho các thương hiệu tại Việt Nam và Mỹ.",
  anhTrai: "/about-editing.jpg",
  anhGiua: "/chan-dung-ngang.jpg",
  anhPhai: "/about-ai.jpg",
  // Showreel tự dựng, lưu ngay trên trang (thư mục public/showreel)
  // mp4: bản đầy đủ có tiếng (mở khi bấm nút), nen: bản nhẹ không tiếng chạy trong khung điện thoại
  videoGiua: { mp4: "/showreel/showreel.mp4", nen: "/showreel/showreel-nen.mp4" },
  anhVideoGiua: "/showreel/anh-cho.jpg", // ảnh hiện trong lúc chờ video tải
  nutGiua: "Xem showreel",
  nutDuoi: "Liên hệ với mình",
};

// ----- Chuyên môn (6 thẻ) -----
// bieuTuong: tên biểu tượng trong lucide-react
export const CHUYEN_MON = [
  {
    bieuTuong: "Clapperboard",
    ten: "Video ngắn mạng xã hội",
    moTa: "Reels, TikTok, Shorts: mở đầu giữ chân người xem, nhịp cắt nhanh, phụ đề rõ ràng, đúng khung dọc 9:16.",
    anh: "/about-editing.jpg",
  },
  {
    bieuTuong: "Film",
    ten: "Phim thương hiệu & quảng cáo",
    moTa: "Video giới thiệu doanh nghiệp, phim thương hiệu, quảng cáo sản phẩm, kể câu chuyện để khách hàng tin và nhớ.",
    anh: "/video-anh-bia/dang-man-v2.jpg",
  },
  {
    bieuTuong: "Sparkles",
    ten: "Video AI",
    moTa: "Biến ảnh chụp thật thành cảnh quay điện ảnh bằng AI, làm video mà không cần đoàn quay.",
    anh: "/thumbnails/explorer.jpg",
  },
  {
    bieuTuong: "ImagePlus",
    ten: "Hình ảnh AI quảng cáo",
    moTa: "Bộ ảnh quảng cáo, ảnh sự kiện, ảnh phong cách sống tạo bằng AI, đúng tông màu thương hiệu.",
    anh: "/thumbnails/miami-vice-festival.png",
  },
  {
    bieuTuong: "LayoutTemplate",
    ten: "Thiết kế ảnh thông tin",
    moTa: "Ảnh giáo dục, infographic, bài đăng chuỗi cho mạng xã hội, dễ hiểu và dễ chia sẻ.",
    anh: "/thumbnails/t98-recovery.png",
  },
  {
    bieuTuong: "MonitorSmartphone",
    ten: "Website & landing page",
    moTa: "Thiết kế và dựng website, landing page hiện đại bằng vibe code, chạy mượt trên máy tính và điện thoại.",
    anh: "/hero-bg.jpg",
  },
];

// ----- Dựng video -----
// Mỗi video có 1 trong 2: "vimeo" (mã video Vimeo) hoặc "wistia" (mã video Wistia, như trên 100bold.co).
// ngang: true nếu là video ngang, bỏ trống nếu là video dọc 9:16.

// Tất cả video thật (dùng cho vòng 3D xoay)
const V = {
  bee: { ten: "Bee Construction", loai: "Built for care · phim dự án AI", thoiLuong: "0:39", anh: "/video-anh-bia/video-0310.jpg", wistia: "u5k7ksohvs" },
  dlg1: { ten: "Dang Law Group", loai: "The paperwork monster · phim ngắn AI", thoiLuong: "0:33", anh: "/video-anh-bia/dang-man-v2.jpg", wistia: "29oyagspnu" },
  dlg2: { ten: "Dang Law Group", loai: "Bills stacking up · phim ngắn AI", thoiLuong: "0:33", anh: "/video-anh-bia/dlg-ad-2.jpg", wistia: "bcb5jimxoh" },
  dlg3: { ten: "Dang Law Group", loai: "The low offer · phim ngắn AI", thoiLuong: "0:29", anh: "/video-anh-bia/dlg-ad-3.jpg", wistia: "81wko7xvvp" },
  dlg4: { ten: "Dang Law Group", loai: "Actor to client · so sánh trước / sau", thoiLuong: "0:24", anh: "/video-anh-bia/portal-compare.jpg", wistia: "64gji135oj", ngang: true },
  ltXmas: { ten: "LT Commercial Group", loai: "Christmas AI Film · phim lễ hội", thoiLuong: "0:32", anh: "/video-anh-bia/video-0728.jpg", wistia: "ir9zpj91ii" },
  ltHalloween: { ten: "LT Commercial Group", loai: "Halloween AI Film · phim lễ hội", thoiLuong: "0:51", anh: "/video-anh-bia/video-0728b.jpg", wistia: "ob713ko3eu" },
  mv42: { ten: "Miami Vice", loai: "A night in · phim thương hiệu", thoiLuong: "0:11", anh: "/video-anh-bia/miami-vice-42.jpg", wistia: "pqxh1z0h28" },
  mv43: { ten: "Miami Vice", loai: "Golden hour · phim thương hiệu", thoiLuong: "0:12", anh: "/video-anh-bia/miami-vice-43.jpg", wistia: "ot3rnxtdd2" },
  explorer: { ten: "The Explorer", loai: "Video AI bất động sản", thoiLuong: "0:22", anh: "/thumbnails/explorer.jpg", vimeo: "1174455352" },
};

export const VONG_VIDEO = [V.dlg1, V.ltHalloween, V.bee, V.mv42, V.dlg2, V.ltXmas, V.explorer, V.mv43, V.dlg3, V.dlg4];

// 4 video nổi bật bên dưới vòng 3D
export const VIDEO_NOI_BAT = [V.dlg1, V.ltHalloween, V.bee, V.explorer];

// Video TikTok (mã số ở cuối đường link TikTok)
export const TIKTOK = {
  tieuDe: "Video lan truyền",
  moTa: "Bài đăng thật trên TikTok.",
  tenKenh: "@bond.gift247",
  ma: ["7700923038044507412", "7700465086887922964", "7700105320852442420"],
};

export const VIDEO_MIAMI = [V.mv42, V.mv43];

// Video dọc ngắn (file .mp4 đặt trong thư mục public/video/).
// Khi có từ 6 video trở lên, trang sẽ hiện thêm 2 hàng video dọc chạy ngang.
export const VIDEO_DOC = [
  // { ten: "Tên video", loai: "TikTok", video: "/video/ten-file.mp4" },
];

// =====================================================================
// ĐỢT 3
// =====================================================================

// ----- AI Production -----
export const AI_PRODUCTION = {
  nhan: "AI Production",
  tieuDe: "Biến ý tưởng thành hình ảnh",
  tieuDeNhan: "mà không cần đoàn quay",
  moTa: "Ảnh quảng cáo, ảnh sự kiện, ảnh thông tin và video được tạo bằng AI, đúng tông màu thương hiệu.",
};

// Các bộ ảnh AI. Bộ có 5 ảnh: bố cục 1 trái, 1 giữa trên, 2 giữa dưới, 1 phải.
// Bộ có 4 ảnh: lưới 2x2.
export const BO_ANH_AI = [
  {
    ten: "Miami Vice Luxury Retreat",
    moTa: "Bộ ảnh quảng cáo nghỉ dưỡng tại Destin, Florida",
    anh: [
      "/thumbnails/miami-vice-pool.png",
      "/thumbnails/miami-vice-festival.png",
      "/thumbnails/miami-vice-dolphins.png",
      "/thumbnails/miami-vice-boating.png",
      "/thumbnails/miami-vice-villa.png",
    ],
  },
  {
    ten: "T98 Rehab & Chiropractic",
    moTa: "Bộ ảnh thông tin cho chiến dịch phục hồi sau tai nạn",
    anh: [
      "/thumbnails/t98-signs.png",
      "/thumbnails/t98-injury.png",
      "/thumbnails/t98-exam.png",
      "/thumbnails/t98-recovery.png",
    ],
  },
];

// So sánh TRƯỚC / SAU (ảnh chụp thật so với ảnh AI). Khi có ảnh thật thì điền vào,
// trang sẽ tự hiện thêm phần "Trước khi dùng AI / Sau khi dùng AI".
export const TRUOC_SAU = {
  truoc: [], // 5 ảnh chụp gốc
  sau: [], // 5 ảnh AI tương ứng
};

// Phần ảnh tách lát rồi ghép lại thành video khi kéo trang
export const VIDEO_AI_NOI_BAT = {
  anh: "/thumbnails/explorer.jpg",
  vimeo: "1174455352",
  ten: "The Explorer",
  moTa: "Video bất động sản kể chuyện bằng 100% AI: khách hàng hóa thân thành nhà thám hiểm.",
};

// ----- Website -----
export const WEBSITE = [
  {
    ten: "Portfolio Tiến Đạt",
    nam: "2026",
    moTa: "Bản mới, kết hợp 3 mẫu thiết kế, làm bằng vibe code",
    anh: "/website/portfolio-moi.png",
    link: "#trang-chu",
  },
  {
    ten: "Portfolio Tiến Đạt",
    nam: "2025",
    moTa: "Bản đầu tiên, tông tối điện ảnh, Next.js + Vercel",
    anh: "/website/portfolio-cu.png",
    link: "/ban-cu",
  },
];

// ----- Dự án tiêu biểu -----
// TẠM: phần Thách thức / Giải pháp do Claude viết từ mô tả trên trang cũ, Đạt sửa lại cho đúng.
// Các con số là số thật (thời lượng lấy từ Vimeo).
export const DU_AN = [
  {
    ten: "Bee Construction: video giới thiệu dự án",
    moTa: "Video giới thiệu các công trình đã hoàn thành của Bee Construction, phần lớn cảnh quay được tạo bằng AI từ ảnh chụp công trình thật.",
    thachThuc: "Có ảnh chụp công trình nhưng không có cảnh quay video để giới thiệu dự án.",
    giaiPhap: "Dùng AI biến ảnh chụp thật thành các cảnh quay chuyển động, dựng thành video dọc cho mạng xã hội.",
    so1: "39s",
    nhan1: "Thời lượng video",
    so2: "9:16",
    nhan2: "Khung dọc mạng xã hội",
    anh: "/video-anh-bia/video-0310.jpg",
    wistia: "u5k7ksohvs",
  },
  {
    ten: "Dang Law Group: loạt phim Dang-Man",
    moTa: "Loạt phim ngắn AI cho văn phòng luật tại Texas: siêu anh hùng Dang-Man ra tay khi nạn nhân tai nạn bị giấy tờ bảo hiểm, hóa đơn viện phí và lời đề nghị bồi thường thấp đè nặng.",
    thachThuc: "Ngành luật dễ khô khan, khó gây chú ý trên mạng xã hội.",
    giaiPhap: "Biến nỗi lo của khách hàng thành quái vật trên màn ảnh và để Dang-Man xử lý, kèm bản so sánh diễn viên thật với chính người sáng lập.",
    so1: "4",
    nhan1: "Video trong loạt phim",
    so2: "0:33",
    nhan2: "Thời lượng mỗi tập",
    anh: "/video-anh-bia/dang-man-v2.jpg",
    wistia: "29oyagspnu",
  },
  {
    ten: "LT Commercial Group: phim lễ hội AI",
    moTa: "Hai phim lễ hội cho tập đoàn bất động sản thương mại, dùng làm thiệp gửi khách hàng và đối tác.",
    thachThuc: "Thiệp chúc mừng của công ty bất động sản thường giống nhau, khách hàng xem xong là quên.",
    giaiPhap: "Kể chuyện bằng AI: ông già Noel ngồi lên kế hoạch xây nhà, và một tòa nhà bỏ hoang được cải tạo thành nơi sáng đèn, kín khách thuê.",
    so1: "2",
    nhan1: "Phim lễ hội",
    so2: "0:51",
    nhan2: "Phim Halloween",
    anh: "/video-anh-bia/video-0728b.jpg",
    wistia: "ob713ko3eu",
  },
  {
    ten: "The Explorer: bất động sản bằng AI",
    moTa: "Cách kể chuyện bất động sản mới lạ bằng 100% AI: khách hàng hóa thân thành nhà thám hiểm, đại diện cho người dẫn đường đáng tin cậy.",
    thachThuc: "Video bất động sản thường rập khuôn, khó tạo khác biệt.",
    giaiPhap: "Xây dựng câu chuyện nhà thám hiểm, tạo toàn bộ cảnh bằng AI để có hình ảnh điện ảnh mà không cần quay.",
    so1: "100%",
    nhan1: "Cảnh tạo bằng AI",
    so2: "22s",
    nhan2: "Thời lượng video",
    anh: "/thumbnails/explorer.jpg",
    vimeo: "1174455352",
  },
];

// =====================================================================
// ĐỢT 4
// =====================================================================

// ----- Cách làm việc (3 bước) -----
// TẠM: Claude viết, Đạt sửa lại cho đúng cách làm thật
export const CACH_LAM_VIEC = {
  nhan: "Cách làm việc",
  tieuDe: "Ba bước, rõ ràng từ đầu đến cuối",
  moTa: "Từ ý tưởng đến sản phẩm hoàn chỉnh, bạn luôn biết dự án đang ở đâu.",
  buoc: [
    {
      ten: "Trao đổi & lên ý tưởng",
      moTa: "Bạn kể mục tiêu, đối tượng xem và nền tảng đăng. Mình đề xuất ý tưởng, kịch bản hoặc bố cục trước khi bắt tay làm.",
    },
    {
      ten: "Sản xuất",
      moTa: "Dựng video, tạo hình ảnh và video bằng AI, hoặc thiết kế và dựng website. Bạn xem bản nháp sớm để góp ý.",
    },
    {
      ten: "Chỉnh sửa & bàn giao",
      moTa: "Chỉnh theo góp ý của bạn, rồi bàn giao bản hoàn chỉnh đúng khung hình cho từng nền tảng.",
    },
  ],
};

// ----- Câu hỏi thường gặp -----
// TẠM: Claude viết câu trả lời chung chung, Đạt sửa lại cho đúng (thời gian, số lần sửa...)
export const CAU_HOI = {
  nhan: "Câu hỏi thường gặp",
  tieuDe: "Bạn có câu hỏi?",
  tieuDe2: "Mình trả lời ngay.",
  moTa: "Những điều khách hàng hay hỏi trước khi bắt đầu một dự án.",
  danhSach: [
    {
      hoi: "Mình bắt đầu một dự án thế nào?",
      dap: "Bạn nhắn cho mình mục tiêu, nền tảng sẽ đăng, thời hạn và tài liệu đang có (cảnh quay, ảnh, logo). Mình sẽ trả lời kèm hướng làm và báo giá.",
    },
    {
      hoi: "Làm một video mất bao lâu?",
      dap: "Tùy độ dài và độ phức tạp. Mình sẽ báo thời gian cụ thể ngay khi nhận yêu cầu, trước khi bắt đầu làm.",
    },
    {
      hoi: "Mình gửi cảnh quay dung lượng lớn bằng cách nào?",
      dap: "Google Drive, Dropbox hoặc WeTransfer đều được. Bạn chỉ cần gửi đường link.",
    },
    {
      hoi: "Không có cảnh quay thì có làm video được không?",
      dap: "Được. Mình có thể tạo cảnh bằng AI từ ảnh chụp có sẵn, như dự án Bee Construction và The Explorer.",
    },
    {
      hoi: "Bạn có nhận khách ở nước ngoài không?",
      dap: "Có. Mình đang làm cho các thương hiệu tại Việt Nam và Mỹ, trao đổi bằng tiếng Việt hoặc tiếng Anh.",
    },
    {
      hoi: "Bạn có làm website không?",
      dap: "Có. Mình thiết kế và dựng website, landing page bằng vibe code, chạy tốt trên máy tính và điện thoại. Chính trang này là một ví dụ.",
    },
  ],
};

// ----- Liên hệ -----
// TẠM: email đang lấy từ trang cũ, Đạt xác nhận email thật
export const LIEN_HE = {
  doanVan: "Bạn có ý tưởng, mình biến nó thành video, hình ảnh hoặc website khiến người ta phải dừng lại xem.",
  email: "hello@hasagency.com",
  thoiGianTraLoi: "Mình thường trả lời trong vòng 24 giờ",
  theTrai: ["Cùng kể", "câu chuyện", "của bạn"],
  tieuDePhai: ["Vì sao", "chọn mình?"],
  // TẠM: Đạt sửa lại cho đúng điểm mạnh của mình
  diemManh: [
    "Kể chuyện bằng hình ảnh",
    "Thành thạo công cụ AI",
    "Video dọc chuẩn mạng xã hội",
    "Làm trọn gói",
    "Video + AI + Website",
    "Hiểu khách Việt và Mỹ",
    "Trao đổi rõ ràng",
    "Dễ làm việc",
  ],
  luaChon: ["Dựng video", "Video AI", "Hình ảnh AI", "Website / landing page", "Khác"],
};
