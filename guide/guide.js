/* Kiếm Võng Giang Hồ — Cẩm Nang Đa Trang (Genshin-Inspired Interactive Controller) */
(() => {
  'use strict';

  /* 1. Single Source of Truth: All 31 Focused Guide Pages */
  const GUIDE_ARTICLES = [
    /* ban moi 12/2026 */
    {
      slug: 'te-dan-boss.html',
      cat: 'phoban-pk',
      catLabel: 'Sự Kiện, Phó Bản & PK',
      tag: 'Mới · Tiên Giới',
      keywords: 'tế đàn boss 7 ải đá bát quái công thủ trấn thủ tế đàn nhị lang hiển thánh tề thiên đại thánh côn bằng cang kim bạch long băng lân cự long tinh vân long kết giới vòng đỏ vạch vàng long hồn tinh phách',
      title: 'Tế Đàn Boss 7 Ải & Cách Săn, Khảm Đá Bát Quái',
      desc: 'Hướng dẫn khai đàn tại 5 Tiên Cảnh, bảng chiêu riêng của cả 11 Boss, cách né vòng đỏ · vạch vàng · Kết Giới và cách săn, khảm Đá Bát Quái Công/Thủ đạt 100% chỉ số trần từ Ải 5–7.',
      img: './assets/tdb_07_tinh_van_long_tran_do.webp',
      featured: true,
      date: '27/12/2026'
    },
    {
      slug: 'phim-tat.html',
      cat: 'the-gioi',
      catLabel: 'Nhập Môn & Kết Nối',
      tag: 'Mới · PC & Android',
      keywords: 'phím tắt hotkey biểu tượng ẩn hiện nút auto nhanh cài đặt hệ thống đổi phím chiêu thức chuột 4 chuột 5 numpad về phím mặc định hiện lại tất cả',
      title: 'Setup Phím Tắt, Ẩn Hiện Biểu Tượng & Auto Nhanh',
      desc: 'Hướng dẫn tự đổi toàn bộ phím ra chiêu và mở bảng nhanh trên PC, ẩn/hiện gọn từng biểu tượng trên PC & Android, kèm nút Auto nhanh 1 chạm.',
      img: './assets/hk_02_chien_dau.webp',
      featured: true,
      date: '25/12/2026'
    },
    {
      slug: 'hoi-vien.html',
      cat: 'the-gioi',
      catLabel: 'Nhập Môn & Kết Nối',
      tag: 'Hội viên',
      keywords: 'hội viên 38k 38000 gia hạn điểm danh 30 ngày pháp thiên tượng địa kiếm trận vạn kiếm tiên trận shift dịch chuyển cánh bạch liên bích dao vân hạc dạ hành hiệu ứng bộ cấp tiên tẩy luyện 12 dòng kết tinh bay linh hoạt ngự kiếm',
      title: 'Hội Viên 30 Ngày: Quà Điểm Danh, Hiệu Ứng Bộ & Đồ Cấp Tiên',
      desc: 'Quyền lợi gói Hội viên 38.000đ / 30 ngày: quà 30 ngày, Pháp Thiên Tượng Địa, Kiếm Trận & Shift dịch chuyển, Hiệu ứng 4 Bộ Cấp Tiên (3 món +100% ST Boss Tiên Giới), đổi 12 dòng Mũ/Áo/Giày và bay linh hoạt.',
      img: './assets/hv_phap_tuong_real.webp',
      date: '27/12/2026'
    },
    {
      slug: 'giang-tran-ky.html',
      cat: 'phoban-pk',
      catLabel: 'Sự Kiện, Phó Bản & PK',
      tag: 'Hội viên · 126 bước',
      keywords: 'giáng trần ký hội viên thiên binh rượt đuổi vân mộc thanh khê phượng tường biện kinh dương châu lâm an thiên nguyên tương dương đại lý nam thiên môn tiên pháp côn bằng',
      title: 'Giáng Trần Ký: Chuỗi Hội Viên 10 Nơi, 126 Bước',
      desc: 'Hướng dẫn Giáng Trần Ký: điều kiện nhận, nhận ở Sổ Nhiệm Vụ, 10 nơi từ Vân Mộc tới Nam Thiên Môn, cách qua màn rượt đuổi của thiên binh, mốc học tiên pháp và quà.',
      img: '../updates/assets/kv_map62_namthienmon.webp',
      featured: true,
      date: '12/2026'
    },
    {
      slug: 'hao-huu.html',
      cat: 'the-gioi',
      catLabel: 'Nhập Môn & Kết Nối',
      tag: 'Hội viên',
      keywords: 'hảo hữu thông minh hảo cảm tri kỷ bênh vực tặng quà giao dịch bạch liên song mã quan kim hoa y ngọc diệp lý cánh lưu ly tiên dực bạch vũ thiên dực huyết lôi ma dực truyền thụ chân truyền vô ảnh thức hủy hình kiếm vũ mặc cánh haohuu',
      title: 'Hảo Hữu Thông Minh: Hảo Cảm, Bênh Vực & Truyền Thụ',
      desc: 'Cách tăng hảo cảm, tặng đúng bộ Bạch Liên cho Hảo Hữu Nữ & 3 đôi Cánh cho Hảo Hữu Nam (kèm hình vật phẩm thực tế), học Vô Ảnh Thức Chân Truyền và hủy hình Kiếm Vũ.',
      img: './assets/hh_panel_real.webp',
      date: '12/2026'
    },
    {
      slug: 'simbot-ultra.html',
      cat: 'the-gioi',
      catLabel: 'Nhập Môn & Kết Nối',
      tag: 'Mức Ultra',
      keywords: 'simbot ultra trí thông minh né kháng huyết sát đường chủ tuyệt thế cao thủ khó quá chỉnh thông minh',
      title: 'SimBot Mức Ultra & Huyết Sát Đường Chủ',
      desc: 'Mức Ultra trong bảng Trí Thông Minh SimBot: chọn riêng Đồng Minh và Đối Thủ, cách SimBot Ultra né chiêu, đỡ đòn chí tử, chữ Né và Kháng, Huyết Sát Đường Chủ và cách chỉnh về Thông Minh.',
      img: '../updates/assets/kv_map53_liendau.webp',
      date: '12/2026'
    },
    /* het */
    {
      slug: 'phai-kiem-vu',
      href: '../updates/phai-kiem-vu.html',
      cat: 'phoban-pk',
      catLabel: 'Sự Kiện, Phó Bản & PK',
      tag: 'Đã phát hành · 1.0.17',
      keywords: 'phái kiếm vũ môn phái thứ 11 hàn tuyết thái đao thư giới thiệu vòng quay tiên cô vô ảnh thức thần nguyên sơn đảo huyền bi không hồi chiêu xuyên kháng',
      title: 'Phái Thứ 11 Kiếm Vũ & Vòng Quay Mới (Ver. 1.0.17)',
      desc: 'Hướng dẫn săn Thư Giới Thiệu Kiếm Vũ, nhập phái tại Thần Nguyên Sơn, 6 chiêu Thái Đao không hồi chiêu xuyên Kháng, 5 Học Sĩ Đảo Huyền Bi, Mặt Nạ Tiên Cô làm lại và Bí Tịch Vô Ảnh Thức.',
      img: '../updates/assets/v1017_banner_kiem_vu.webp',
      featured: true,
      date: 'Ver. 1.0.17'
    },
    {
      slug: 'ngu-dai-thanh-thi-ban-do-lon',
      href: '../updates/ngu-dai-thanh-thi-ban-do-lon.html',
      cat: 'the-gioi',
      catLabel: 'Nhập Môn & Kết Nối',
      tag: 'Đã phát hành · 1.0.17',
      keywords: 'ngũ đại thành thị đại lý phượng tường biện kinh tương dương dương châu lâm an bản đồ lớn phím N cổng dịch chuyển vltk hiện quái tiên cảnh',
      title: '6 Thành Thị 3D Mới, 5 Tiên Cảnh & Bản Đồ Lớn Phím N (Ver. 1.0.17)',
      desc: 'Khám phá Đại Lý Cổ Thành cùng 5 Đại Thành Thị kinh điển VLTK, 5 Tiên Cảnh nâng cấp cây cỏ đá rồng, Bản Đồ Lớn phím N phóng x4 · Hiện Quái và mạng lưới 64 cổng dịch chuyển liền mạch.',
      img: '../updates/assets/v1017_banner_ngu_dai_thanh.webp',
      date: 'Ver. 1.0.17'
    },
    {
      slug: 'san-quai-va-cong-thanh',
      href: '../updates/san-quai-va-cong-thanh.html',
      cat: 'phoban-pk',
      catLabel: 'Sự Kiện, Phó Bản & PK',
      tag: 'Đã phát hành · 1.0.17',
      keywords: 'công thành đại lý long kỳ bảng truy nã hung đồ kim thử bảo bối bách thú phổ liên trảm săn quái sổ nhiệm vụ v2 tiên lục cất nhiệm vụ lên kệ bình lộ android macos',
      title: '5 Hoạt Động Săn Quái, Công Thành Đại Lý & Sổ Nhiệm Vụ Mới (Ver. 1.0.17)',
      desc: 'Thủ Long Kỳ Công Thành Đại Lý mỗi giờ, săn Hung Đồ Truy Nã, bắt Kim Thử Bảo Bối, sưu tầm 89 loài Bách Thú Phổ cộng chỉ số vĩnh viễn, Liên Trảm Săn Quái và Sổ Nhiệm Vụ mới giữ tiến độ.',
      img: '../updates/assets/v1017_banner_cong_thanh.webp',
      date: 'Ver. 1.0.17'
    },
    {
      slug: 'su-kien-giang-sinh',
      href: '../updates/su-kien-giang-sinh.html',
      cat: 'phoban-pk',
      catLabel: 'Sự Kiện, Phó Bản & PK',
      tag: 'Ver. 1.0.16',
      hasVideo: true,
      keywords: 'video clip youtube giáng sinh noel người tuyết boss ông già noel',
      title: 'Sự Kiện Giáng Sinh 2026: Người Tuyết Khăn Đỏ & Boss Ông Già Noel',
      desc: 'Hướng dẫn săn Hộp Quà Giáng Sinh ghép Người Tuyết Khăn Đỏ, nhận Quà Mốc 3.000 (Mặt Nạ, Bí Kíp Noel, 50 Tỷ EXP, 500 Vạn Vàng) và đánh Lôi Đài Boss Ông Già Noel 10 lượt/ngày.',
      img: '../updates/assets/v1016_su_kien_noel.webp',
      featured: true,
      date: 'Giáng Sinh'
    },
    {
      slug: 'lan-choi-chung',
      href: '../updates/lan-choi-chung.html',
      cat: 'the-gioi',
      catLabel: 'Nhập Môn & Kết Nối',
      tag: 'Ver. 1.0.16',
      title: 'Chơi Chung Mạng LAN (PC ↔ Android): Tạo Phòng 6 Người & PIN 111111',
      desc: 'Cách tạo phòng LAN, quét phòng hoặc nhập IP thủ công, mở tường lửa Windows 1 chạm cho bạn bè vào chung PC & Android và giữ nguyên 100% nhân vật khi rời phòng.',
      img: '../updates/assets/v1016_lan_choi_chung.webp',
      date: 'LAN Co-op'
    },
    {
      slug: 'chuyen-sinh-6-ky-nang-noel',
      href: '../updates/chuyen-sinh-6-ky-nang-noel.html',
      cat: 'phoban-pk',
      catLabel: 'Sự Kiện, Phó Bản & PK',
      tag: 'Mới 1.0.16',
      hasVideo: true,
      keywords: 'video clip youtube chuyển sinh 6 bí kíp noel túy quyền xung thiên tảo địa địa sát',
      title: 'Chuyển Sinh 6 (Cấp 310) & 4 Bí Kíp Võ Công Giáng Sinh',
      desc: 'Điều kiện mở khóa Chuyển Sinh 6 nâng trần cấp 310 bằng Mật Thư Chuyển Sinh, kèm chi tiết Túy Quyền 7 Thức và 3 Bí Kíp Không Chiến · Quét Ngã · Hút Xoáy không cần mặt nạ.',
      img: '../updates/assets/v1016_cs6_ky_nang_noel.webp',
      date: 'Ver. 1.0.16'
    },
    {
      slug: 'dieu-chinh-1-0-16',
      href: '../updates/dieu-chinh-1-0-16.html',
      cat: 'the-gioi',
      catLabel: 'Nhập Môn & Kết Nối',
      tag: 'Mới 1.0.16',
      title: '14 Vòng Sáng Đồng Đội, 6 Mức AI SimBot & Liên Trảm F→SSS',
      desc: 'Đồng bộ đủ 14 vòng sáng & chiêu hỗ trợ đồng đội, chọn 6 mức AI SimBot theo phe, bỏ dịch chuyển phục kích, thêm bảng Liên Trảm F→SSS và 5 thẻ lọc kênh chat mới.',
      img: '../updates/assets/v1016_dieu_chinh_combat.webp',
      date: 'Ver. 1.0.16'
    },
    {
      slug: 'hoat-dong-hang-ngay.html',
      cat: 'phoban-pk',
      catLabel: 'Sự Kiện, Phó Bản & PK',
      tag: 'Mới · Ver. 1.0.16',
      keywords: 'hoạt động hằng ngày lịch trình giang hồ điểm danh vip tháng giờ vàng vận tiêu tống kim phong lăng độ linh chu độ hải boss hoàng kim thông thiên tháp quét tháp lễ quan long ngũ kỳ tiên võ lâm đại hội phong vân bảng hoa sơn giáng sinh 00:00 reset',
      title: 'Hoạt Động Hằng Ngày & Giờ Vàng (Ver. 1.0.16)',
      desc: 'Đồng hồ reset 00:00, lịch Phong Lăng Độ · Boss Hoàng Kim · 3 Giờ Vàng ×1,5, bảng giới hạn lượt toàn bộ phó bản và 3 NPC nhanh dễ quên (Lễ Quan, Long Ngũ, Kỳ Tiên).',
      img: './assets/hd_lich_trinh_real.webp',
      date: 'Mới nhất'
    },
    {
      slug: 'nhiem-vu-long-de.html',
      cat: 'phoban-pk',
      catLabel: 'Sự Kiện, Phó Bản & PK',
      tag: 'Đã phát hành · 1.0.17',
      keywords: 'long đế tiên đình truyện hoàng kim long đế phi thăng lộ bộ tiên đình long đế 9 món long hồn tinh phách dưỡng long khí kỳ thánh phế vật ván cờ máu côn bằng huyền thiên thần kiếm nam thiên môn khiêu chiến boss 1.0.17 đã phát hành',
      title: 'Chuỗi Nhiệm Vụ Long Đế: Tiên Đình Truyện & Bộ 9 Món (Ver. 1.0.17)',
      desc: 'Hướng dẫn trọn bộ chuỗi Tiên Đình Truyện (7 chặng) sau Phi Thăng Lộ: giải Phế Vật, hạ Hoàng Kim Long Đế, Hiệu ứng Bộ Long Đế 5 mốc mới (4/5/6/7/9 món), Long Hồn cấp 5 và 9 bước Dưỡng Long Khí.',
      img: './assets/ld_bo_long_de_real.webp',
      date: '27/12/2026'
    },
    {
      slug: 'the-gioi.html',
      cat: 'the-gioi',
      catLabel: 'Nhập Môn & Kết Nối',
      tag: 'Tam Giới',
      title: 'Chọn Thế Giới Phù Hợp: Phàm Giới · Linh Giới · Tiên Giới',
      desc: 'Phàm Giới nhẹ nhàng chơi đồ Tím & thú cưỡi Tím; Linh Giới cân bằng săn Hoàng Kim, Bạch Kim & Ngũ Hành Ám; Tiên Giới mở trọn Bộ 7 Vũ Khí Thần Long, 8 Tuyệt Kỹ Tiên Nhân, Cổ Địa Hoa Sơn & Hư Vô Chi Địa.',
      img: './assets/tamgioi_tien_gioi.webp',
      date: 'Tam Giới'
    },
    {
      slug: 'cay-vang.html',
      cat: 'vang-datau',
      catLabel: 'Săn Boss, Vàng & Dã Tẩu',
      tag: 'Kinh Tế',
      title: 'Cách Cày Vàng Không Khóa (KNB) & Quản Lý Tiền Trang',
      desc: 'Phân biệt Vàng Không Khóa (KNB), Vàng Khóa & Xu; tối ưu tỉ lệ 15% nổ 25K–50K KNB từ Dã Tẩu 4–5 Sao, chợ sạp SimBot & tích lũy mốc 1.000 Vạn Vàng mở Vũ Khí Thần.',
      img: './assets/guide_cay_vang.webp',
      date: 'Mẹo cày'
    },
    {
      slug: 'hoa-son.html',
      cat: 'phoban-pk',
      catLabel: 'Sự Kiện, Phó Bản & PK',
      tag: 'Thưởng Khủng',
      title: 'Cổ Địa Hoa Sơn (Map 51): Rèn Kiếm Thần Long & Mặt Nạ 3D',
      desc: 'Vượt 3 Khu Kết Giới, giải đố Kinh Dịch & Tứ Linh Long Mạch, nhận 100 Chuyển Sinh Đan, +200 Tiềm Năng, Kiếm Thần Long và Mặt Nạ Tiên Nhân/Tiên Tử cho phép giao dịch.',
      img: './assets/guide_hoason_chain3.webp',
      date: 'Siêu thưởng'
    },
    {
      slug: 'da-tau.html',
      cat: 'vang-datau',
      catLabel: 'Săn Boss, Vàng & Dã Tẩu',
      tag: 'Boss Giữa Chừng',
      title: 'Nhiệm Vụ Dã Tẩu: Boss Mốc 10 NV, Boss 5★ & Đồ Bạch Kim',
      desc: 'Hướng dẫn chi tiết chuỗi Dã Tẩu 1★–5★, cách gọi lại Boss Mốc Dã Tẩu Thủ Hộ (Map 26) rớt đồ VIP Bạch Kim Ám C10 Tiềm Năng 150 và 7 mốc tích lũy tới 3.000 NV.',
      img: './assets/guide_da_tau_boss.webp',
      date: 'Hướng dẫn'
    },
    {
      slug: 'tho-ren.html',
      cat: 'trang-bi',
      catLabel: 'Trang Bị, Đá & Rèn',
      tag: 'NPC Thợ Rèn',
      title: 'NPC Thợ Rèn: 7 Tính Năng Đập Đồ, Truyền Thừa & Hoàng Kim',
      desc: 'Giải thích đơn giản 7 chức năng tại Thợ Rèn: mua vũ khí tân thủ, cường hóa +1 đến +15, chuyển cấp đập sang đồ mới, nâng tiềm năng không tụt, tẩy luyện dòng đẹp, ghép Hoàng Kim và nâng cấp Ấn / Trang Sức.',
      img: './assets/guide_thoren_live.webp',
      date: 'Toàn tập'
    },
    {
      slug: 'tho-ren-huyen-bi.html',
      cat: 'trang-bi',
      catLabel: 'Trang Bị, Đá & Rèn',
      tag: '23 Vật Phẩm',
      hasVideo: true,
      keywords: 'video clip youtube chiết xuất rút dòng khắc kết tinh thợ rèn thần bí huyền bí bảo thạch',
      title: 'Thợ Rèn Thần Bí: Rút & Khắc Dòng, Bảo Thạch & 23 Vật Phẩm',
      desc: 'Hướng dẫn từng bước 6 tính năng tại Thợ Rèn Thần Bí (hủy khóa, đổi vũ khí/ngựa/An Bang/Định Quốc, rút & khắc Kết Tinh, đục lỗ Cực Phẩm ×2, tách ngọc 100%, Lò Bát Quái, đặt lại Ấn) kèm video thực chiến và kệ ảnh thật bấm nhảy.',
      img: './assets/guide_forge_items_real.webp',
      date: 'Toàn tập'
    },
    {
      slug: 'trang-bi-bat-quai.html',
      cat: 'trang-bi',
      catLabel: 'Trang Bị, Đá & Rèn',
      tag: 'Mới · Dòng ☯',
      hasVideo: true,
      keywords: 'bát quái thái cực ☯ dòng 13 dòng 14 đặc biệt 1 đặc biệt 2 ngũ hành ám tiềm năng 100 ấn ký môn phái boss mốc dã tẩu đổi tạo kết tinh chất tách thợ rèn thần bí',
      title: 'Trang Bị Dòng Bát Quái (☯): 5 Cách Lấy & 5 Lưu Ý',
      desc: 'Giải thích gọn 2 dòng Bát Quái (☯) tự kích hoạt 100%: 5 cách lấy gồm Thợ Rèn, Boss Mốc Dã Tẩu, Ấn Ký Môn Phái, Thợ Rèn Thần Bí & Đá Bát Quái từ Tế Đàn Boss 7 Ải, kèm bảng dòng và lưu ý khóa ô.',
      img: './assets/bq_tooltip_real.webp',
      date: '27/12/2026'
    },
    {
      slug: 'cuong-hoa.html',
      cat: 'trang-bi',
      catLabel: 'Trang Bị, Đá & Rèn',
      tag: '28 Nguyên Liệu',
      title: 'Đập Đồ Cường Hóa & Cách Tìm 28 Nguyên Liệu (Ảnh Thật)',
      desc: 'Danh sách đầy đủ 28 nguyên liệu cường hóa, bùa chống tụt, truyền thừa, hồn tinh tiềm năng, đá tẩy luyện & nâng Ấn/Trang Sức bằng ảnh thật trong game — bấm vào ảnh nhảy thẳng tới cách tìm & chỗ mua.',
      img: './assets/guide_thoren_live.webp',
      date: 'Có ảnh thật'
    },
    {
      slug: 'tay-luyen.html',
      cat: 'trang-bi',
      catLabel: 'Trang Bị, Đá & Rèn',
      tag: 'Tẩy Luyện',
      title: 'Tẩy Luyện Dòng Đẹp (4 Loại Đá) & Nâng Tiềm Năng Không Tụt',
      desc: 'Cách khóa dòng ngon, dùng 4 bậc Đá Tẩy Luyện để giảm tới miễn phí 100% tiền Xu và nâng Tiềm Năng trang bị lên tối đa 150 không bao giờ tụt.',
      img: './assets/guide_xilian_ui_real.webp',
      date: 'Tóm tắt'
    },
    {
      slug: 'kham-tach-da.html',
      cat: 'trang-bi',
      catLabel: 'Trang Bị, Đá & Rèn',
      tag: '32 Nguyên Liệu',
      hasVideo: true,
      keywords: 'video clip youtube đục lỗ cực phẩm khảm bảo thạch tách ngọc chất tách 14 dòng',
      title: 'Đục Lỗ Cực Phẩm ×2, Khảm Bảo Thạch & 14 Chất Tách',
      desc: 'Hướng dẫn chi tiết 9 loại lỗ, Lỗ Cực Phẩm nhân đôi cộng hưởng, ngọc 3 hệ cấp 1–7, Kết Tinh bậc 5–14, 14 Chất Tách 1–14 & mẹo tách ngọc bảo toàn 100% kèm video thao tác và ảnh thật bấm nhảy.',
      img: './assets/guide_forge_items_real.webp',
      date: 'Có ảnh thật'
    },
    {
      slug: 'vat-pham-tieu-hao.html',
      cat: 'trang-bi',
      catLabel: 'Trang Bị, Đá & Rèn',
      tag: '28 Tiêu Hao',
      title: 'Tiên Thảo Lộ & 28 Vật Phẩm Tiêu Hao Kiếm Ở Đâu?',
      desc: 'Giải đáp Tiên Thảo Lộ & Tiên Thảo Lộ Đặc Hiệu, 4 cách nhân đôi/nhân ba EXP, chỗ mua rẻ nhất 5 cấp thuốc máu/nội/dài hạn 15 phút, 16 hoàn buff, Phong Hành Tiêu Dao Tán, Thiết La Hán, Bát Nhã, Tẩy Tủy Kinh, Thần Hành Phù Vô Hạn, Vé Bí Cảnh & Tàng Bảo Đồ.',
      img: './assets/guide_hud_controls_real.webp',
      date: 'Có ảnh thật'
    },
    {
      slug: 'tong-kim.html',
      cat: 'phoban-pk',
      catLabel: 'Sự Kiện, Phó Bản & PK',
      tag: '4 Chiến Trường',
      title: 'Chiến Trường Tống Kim 50v50: 4 Bản Đồ, Quân Hàm & Quà Top',
      desc: '4 Chiến Trường Tống Kim 50v50 (Cổ Mạc · Băng Nguyên · Thanh Liên · Đại Lý), mở mỗi 30 phút, có Bảng Xếp Hạng trực tiếp, ×2 trận đầu ngày & Quà Đua Top Tuần.',
      img: './assets/world_linh_gioi.webp',
      date: 'PvP 50v50'
    },
    {
      slug: 'sao-luu-nhan-vat',
      href: '../updates/v1-0-15.html',
      cat: 'the-gioi',
      catLabel: 'Nhập Môn & Kết Nối',
      tag: 'Ver. 1.0.15',
      title: 'Sao Lưu & Chuyển Máy Nhân Vật (Tại Máy & Cloud Miễn Phí)',
      desc: 'Chỉ 3 bước cất nhân vật an toàn trên máy & lên Cloud miễn phí (3 nhân vật/máy · 10 lượt/ngày), cách lấy Mã chuyển máy và khôi phục khi đổi điện thoại, đổi PC hoặc cài lại game.',
      img: '../updates/assets/v1015_real_cloud_saved.webp',
      date: 'Ver. 1.0.15'
    },
    {
      slug: 'simbot-pk.html',
      cat: 'the-gioi',
      catLabel: 'Nhập Môn & Kết Nối',
      tag: 'AI & Ngũ Hành',
      title: 'SimBot Từng Thế Giới, PK, Tỷ Thí & Tra Ngũ Hành',
      desc: 'Khám phá SimBot riêng biệt ở Phàm/Linh/Tiên Giới, mời 3 SimBot theo mọi phó bản nhân ×4 rơi đồ, Bạn Tâm Giao (/tamsu), Nemesis, Tỷ Thí 5s/10s & tra kích hoạt đồ Ngũ Hành.',
      img: '../updates/assets/ingame_combat_hud.webp',
      date: 'Tương tác'
    },
    {
      slug: 'san-boss-vat-pham-quy.html',
      cat: 'vang-datau',
      catLabel: 'Săn Boss, Vàng & Dã Tẩu',
      tag: '65 Vật Phẩm Quý',
      title: 'Săn Boss & 65 Vật Phẩm Quý: 48 Món 1% & 17 Món Riêng',
      desc: 'Bảng tra đủ 65 vật phẩm quý: 48 món rớt 1% (Boss Hoàng Kim Map 70+/100+ & Vượt Phó Bản) và 17 món phân nguồn riêng (Tháp tầng 40+/50+, Map 130+, Boss Hải Tặc 50%, Huyết Sát 5% & NPC Lễ Quan hằng ngày).',
      img: '../updates/assets/ingame_vong_quay_12bg.webp',
      date: 'Cập nhật mới'
    },
    {
      slug: 'pho-ban.html',
      cat: 'phoban-pk',
      catLabel: 'Sự Kiện, Phó Bản & PK',
      tag: 'Hoạt Động',
      title: '5 Phó Bản Chính, Phúc Lợi & Quà Hồi Hương',
      desc: 'Săn Mật Thư thú cưỡi bay Bạch Long, leo Tháp tầng 25+ săn Tiềm Năng 90, lịch Thuyền Phong Lăng Độ 2h giờ lẻ, Điểm Danh nhận đủ 4 Thẻ VIP 7 ngày, 48 vật phẩm quý 1% & Quà Hồi Hương ×2 EXP.',
      img: '../updates/assets/ingame_phuc_loi_7day.webp',
      date: 'Phúc lợi'
    }
  ];

  /* 2. Mobile Menu Toggle & Dropdown Accessibility */
  const menuBtn = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const open = navLinks.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
  }
  document.querySelectorAll('.nav-drop-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const parent = btn.closest('.nav-item');
      document.querySelectorAll('.nav-item.open').forEach((el) => {
        if (el !== parent) el.classList.remove('open');
      });
      parent?.classList.toggle('open');
    });
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-item')) {
      document.querySelectorAll('.nav-item.open').forEach((el) => el.classList.remove('open'));
    }
  });

  /* 3. Hub Directory: Featured 3-Card Deck + Category Filter + Horizontal Feed (index.html) */
  const fold = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const articleHref = (a) => a.href || `./${a.slug}`;
  const featMount = document.getElementById('featured-deck');
  const feedMount = document.getElementById('hub-feed');
  const hubSearch = document.getElementById('hub-search');
  const catTabs = Array.from(document.querySelectorAll('[data-cat-tab]'));

  if (featMount) {
    featMount.innerHTML = GUIDE_ARTICLES.filter((a) => a.featured).map((a) => `
      <a class="feat-card" href="${articleHref(a)}">
        <div class="feat-thumb"><img src="${a.img}" alt="${a.title}" width="1280" height="720" loading="eager" /></div>
        <div class="feat-body">
          <h2>${a.title}</h2>
          <p>${a.desc}</p>
          <div class="feat-meta">
            <span>${a.catLabel}</span>
            <span style="display:inline-flex;align-items:center;gap:6px;">
              ${a.hasVideo ? '<span class="feed-vid-pill">Có Video</span>' : ''}
              <span class="feat-tag">${a.tag} →</span>
            </span>
          </div>
        </div>
      </a>
    `).join('');
  }

  if (feedMount) {
    let activeCat = 'all';
    const renderFeed = () => {
      const q = fold((hubSearch?.value || '').trim());
      const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
      const rows = GUIDE_ARTICLES.filter((a) => {
        if (activeCat !== 'all' && a.cat !== activeCat) return false;
        if (!tokens.length) return true;
        const hay = fold(`${a.title} ${a.desc} ${a.catLabel} ${a.tag} ${a.hasVideo ? 'video youtube clip' : ''} ${a.keywords || ''}`);
        return tokens.every((tk) => hay.includes(tk));
      });
      if (!rows.length) {
        feedMount.innerHTML = `<div class="feed-card" style="display:block;text-align:center;padding:28px;">Không tìm thấy bài hướng dẫn khớp. Hãy thử từ khóa ngắn như <code>hằng ngày</code>, <code>long đế</code>, <code>video</code>, <code>chiết xuất</code>, <code>đục lỗ</code>, <code>giáng sinh</code>, <code>lan</code>, <code>chuyển sinh 6</code>, <code>vòng sáng</code>, <code>sao lưu</code>, <code>cường hóa</code>, <code>dã tẩu</code>, <code>vàng</code>.</div>`;
        return;
      }
      feedMount.innerHTML = rows.map((a) => `
        <a class="feed-card" href="${articleHref(a)}">
          <div class="feed-thumb"><img src="${a.img}" alt="${a.title}" width="1280" height="720" loading="lazy" /></div>
          <div class="feed-content">
            <h3>${a.title}</h3>
            <p>${a.desc}</p>
            <div class="feed-foot">
              <span style="display:inline-flex;flex-wrap:wrap;align-items:center;gap:6px;">
                <span class="feed-cat-pill">${a.catLabel} · ${a.tag}</span>
                ${a.hasVideo ? '<span class="feed-vid-pill">Có Video</span>' : ''}
              </span>
              <span>Đọc chi tiết →</span>
            </div>
          </div>
        </a>
      `).join('');
    };

    catTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.getAttribute('data-cat-tab') || 'all';
        catTabs.forEach((b) => {
          const on = b === btn;
          b.classList.toggle('active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        renderFeed();
      });
    });
    hubSearch?.addEventListener('input', renderFeed);
    renderFeed();
  }

  /* 4. Interactive Full-Viewport 3-Worlds Switcher (the-gioi.html — Genshin Image 1!) */
  const worldStage = document.getElementById('world-stage');
  if (worldStage) {
    const WORLDS = {
      pham: {
        emblem: '凡',
        badge: 'CẢNH GIỚI NHẬP MÔN · NHẸ NHÀNG ĐỒ TÍM CỔ ĐIỂN',
        title: 'Phàm Giới',
        desc: 'Không gian Võ Lâm thuần khiết, nhẹ nhàng dành cho người thích chơi đồ Tím, thú cưỡi Tím & mặt nạ chuẩn cổ điển. Mở toàn bộ bản đồ dưới cấp 130 cùng các phó bản quen thuộc (Bán Nguyệt, Sa Mạc, Linh Chu, Tống Kim, Thông Thiên Tháp); đồ vượt bậc được tự cất nguyên vẹn về Túi hoặc Hộp Thư, không bao giờ mất.',
        stats: ['Trang bị: Đồ Tím · Thú cưỡi Tím · Mặt nạ', 'Quái: 15% Máu · 30% Công', 'Boss: 8% Máu · 25% Công', 'Nhân vật ảo: 35% Máu · 35% Lực'],
        href: '#chi-tiet-pham',
        btnText: 'Xem Chi Tiết Phàm Giới'
      },
      linh: {
        emblem: '靈',
        badge: 'CẢNH GIỚI THẦN BINH · HOÀNG KIM & BẠCH KIM',
        title: 'Linh Giới',
        desc: 'Thế giới cân bằng dành cho đại hiệp thích săn lùng và hoàn thiện trang bị Hoàng Kim, Bạch Kim, Ngũ Hành Ám, thú cưỡi Rồng, Hào Quang, Ấn và Trang Sức. Mở rộng sang các bản đồ cấp 130+, Lạc Diệp Cổ Lâm và Khu VIP.',
        stats: ['Trang bị: Hoàng Kim · Bạch Kim · Ám · Rồng', 'Quái: 50% Máu · 70% Công', 'Boss: 45% Máu · 65% Công', 'Nhân vật ảo: 70% Máu · 70% Lực'],
        href: '#chi-tiet-linh',
        btnText: 'Xem Chi Tiết Linh Giới'
      },
      tien: {
        emblem: '仙',
        badge: 'CẢNH GIỚI ĐỈNH CAO · 7 THẦN LONG & 8 TUYỆT KỸ',
        title: 'Tiên Giới',
        desc: 'Bước vào thế giới đỉnh cao 100% sức mạnh: mở trọn Bộ 7 Vũ Khí Thần Long phẩm [Thần], phát huy 100% uy lực 8 Tuyệt Kỹ Tiên Nhân, khám phá Cổ Địa Hoa Sơn (đã bỏ điều kiện cấp 200) và vùng đất mới Hư Vô Chi Địa.',
        stats: ['Bộ 7 Vũ Khí Thần Long · 8 Tuyệt Kỹ 100%', 'Cổ Địa Hoa Sơn & Hư Vô Chi Địa', 'Quái & Boss: 100% Máu · 100% Công', 'Nhân vật ảo: 100% Sức Mạnh'],
        href: '#chi-tiet-tien',
        btnText: 'Xem Chi Tiết Tiên Giới'
      },
      simbot: {
        emblem: '俠',
        badge: 'NHÂN VẬT ẢO ĐẶC THÙ TỪNG CẢNH GIỚI',
        title: 'Nhân Vật Ảo Từng Thế Giới',
        desc: 'Mỗi thế giới vận hành một hệ thống nhân vật ảo riêng biệt từ ngoại hình, trang bị, cách bày sạp cho tới sức mạnh chiến đấu: 35% ở Phàm Giới, 70% ở Linh Giới và 100% cao thủ 10 phái ở Tiên Giới — nhớ cẩn thận Huyết Sát Truy Hồn Sứ nếu bạn hạ hơn 20 nhân vật ảo liên tiếp!',
        stats: ['Phàm Giới: 35% sức mạnh · Dễ làm quen', 'Linh Giới: 70% sức mạnh · Kéo Phó Bản ×4', 'Tiên Giới: 100% cao thủ · Đủ 10 môn phái', 'Huyết Sát Truy Hồn Sứ: Thưởng 10 Vạn Vàng'],
        href: '#simbot-cac-the-gioi',
        btnText: 'Xem Hệ Thống Nhân Vật Ảo'
      }
    };

    const bgs = Array.from(worldStage.querySelectorAll('.world-bg-layer'));
    const railBtns = Array.from(worldStage.querySelectorAll('[data-world-id]'));
    const elEmblem = document.getElementById('w-emblem');
    const elBadge = document.getElementById('w-badge');
    const elTitle = document.getElementById('w-title');
    const elDesc = document.getElementById('w-desc');
    const elStats = document.getElementById('w-stats');
    const elLink = document.getElementById('w-detail-link');
    const elBtnTxt = document.getElementById('w-detail-text');

    const activateWorld = (id) => {
      const w = WORLDS[id] || WORLDS.pham;
      bgs.forEach((img) => img.classList.toggle('active', img.getAttribute('data-bg-id') === id));
      railBtns.forEach((b) => {
        const on = b.getAttribute('data-world-id') === id;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      if (elEmblem) elEmblem.textContent = w.emblem;
      if (elBadge) elBadge.textContent = w.badge;
      if (elTitle) elTitle.textContent = w.title;
      if (elDesc) elDesc.textContent = w.desc;
      if (elStats) elStats.innerHTML = w.stats.map((s) => `<span class="world-stat-pill">${s}</span>`).join('');
      if (elLink) elLink.setAttribute('href', w.href);
      if (elBtnTxt) elBtnTxt.textContent = w.btnText;
    };

    railBtns.forEach((b) => b.addEventListener('click', () => activateWorld(b.getAttribute('data-world-id'))));
    const initParam = new URLSearchParams(window.location.search).get('realm');
    activateWorld(initParam && WORLDS[initParam] ? initParam : 'pham');
  }

  /* 5. Auto-Populate Right Sidebar "Bài Viết Liên Quan" on Every Detail Page */
  const relatedRail = document.getElementById('related-rail');
  if (relatedRail) {
    const curSlug = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    const curItem = GUIDE_ARTICLES.find((a) => a.slug === curSlug);
    const siblings = GUIDE_ARTICLES.filter((a) => a.slug !== curSlug && curItem && a.cat === curItem.cat);
    const others = GUIDE_ARTICLES.filter((a) => a.slug !== curSlug && (!curItem || a.cat !== curItem.cat));
    const picks = [...siblings, ...others].slice(0, 6);
    relatedRail.innerHTML = picks.map((a) => `
      <a class="rail-card" href="${articleHref(a)}">
        <div class="rail-thumb"><img src="${a.img}" alt="${a.title}" width="320" height="200" loading="lazy" /></div>
        <div>
          <div class="rail-card-title">${a.title}</div>
          <div class="rail-card-tag">${a.catLabel} · ${a.tag}</div>
        </div>
      </a>
    `).join('');
  }

  /* 6. Click-to-Copy Chat Commands */
  document.querySelectorAll('.cmd-copy').forEach((btn) => {
    btn.addEventListener('click', () => {
      const text = btn.getAttribute('data-copy') || btn.textContent.trim();
      navigator.clipboard?.writeText(text).catch(() => {});
      const orig = btn.getAttribute('data-orig') || btn.innerHTML;
      btn.setAttribute('data-orig', orig);
      btn.classList.add('copied');
      btn.textContent = `Đã chép: ${text}`;
      window.setTimeout(() => { btn.classList.remove('copied'); btn.innerHTML = orig; }, 1400);
    });
  });

  /* 7. Interactive WuXing (Ngũ Hành) Activation Lookup (simbot-pk.html) */
  const wxRoot = document.getElementById('wuxing-calc');
  if (wxRoot) {
    const WUXING = {
      kim: { sects: 'Thiếu Lâm · Thiên Vương', khac: 'Hệ Mộc (+20% ST)', biKhac: 'Hệ Hỏa (-20% ST)', sinh: 'Thổ sinh Kim · Kim sinh Thủy',
        slots: [['Vũ Khí & Mũ', 'Hệ Kim', 'Dây Chuyền & Áo hệ Thổ'], ['Áo & Dây Chuyền', 'Hệ Thổ', 'Thắt Lưng & Nhẫn Dưới hệ Hỏa'], ['Thắt Lưng & Nhẫn Dưới', 'Hệ Hỏa', 'Hộ Uyển & Ngọc Bội hệ Mộc'], ['Hộ Uyển & Ngọc Bội', 'Hệ Mộc', 'Giày & Nhẫn Trên hệ Thủy'], ['Giày & Nhẫn Trên', 'Hệ Thủy', 'Vũ Khí & Mũ hệ Kim']] },
      moc: { sects: 'Đường Môn · Ngũ Độc', khac: 'Hệ Thổ (+20% ST)', biKhac: 'Hệ Kim (-20% ST)', sinh: 'Thủy sinh Mộc · Mộc sinh Hỏa',
        slots: [['Vũ Khí & Mũ', 'Hệ Mộc', 'Dây Chuyền & Áo hệ Thủy'], ['Áo & Dây Chuyền', 'Hệ Thủy', 'Thắt Lưng & Nhẫn Dưới hệ Kim'], ['Thắt Lưng & Nhẫn Dưới', 'Hệ Kim', 'Hộ Uyển & Ngọc Bội hệ Thổ'], ['Hộ Uyển & Ngọc Bội', 'Hệ Thổ', 'Giày & Nhẫn Trên hệ Hỏa'], ['Giày & Nhẫn Trên', 'Hệ Hỏa', 'Vũ Khí & Mũ hệ Mộc']] },
      thuy: { sects: 'Nga Mi · Thúy Yên', khac: 'Hệ Hỏa (+20% ST)', biKhac: 'Hệ Thổ (-20% ST)', sinh: 'Kim sinh Thủy · Thủy sinh Mộc',
        slots: [['Vũ Khí & Mũ', 'Hệ Thủy', 'Dây Chuyền & Áo hệ Kim'], ['Áo & Dây Chuyền', 'Hệ Kim', 'Thắt Lưng & Nhẫn Dưới hệ Thổ'], ['Thắt Lưng & Nhẫn Dưới', 'Hệ Thổ', 'Hộ Uyển & Ngọc Bội hệ Hỏa'], ['Hộ Uyển & Ngọc Bội', 'Hệ Hỏa', 'Giày & Nhẫn Trên hệ Mộc'], ['Giày & Nhẫn Trên', 'Hệ Mộc', 'Vũ Khí & Mũ hệ Thủy']] },
      hoa: { sects: 'Cái Bang · Thiên Nhẫn', khac: 'Hệ Kim (+20% ST)', biKhac: 'Hệ Thủy (-20% ST)', sinh: 'Mộc sinh Hỏa · Hỏa sinh Thổ',
        slots: [['Vũ Khí & Mũ', 'Hệ Hỏa', 'Dây Chuyền & Áo hệ Mộc'], ['Áo & Dây Chuyền', 'Hệ Mộc', 'Thắt Lưng & Nhẫn Dưới hệ Thủy'], ['Thắt Lưng & Nhẫn Dưới', 'Hệ Thủy', 'Hộ Uyển & Ngọc Bội hệ Kim'], ['Hộ Uyển & Ngọc Bội', 'Hệ Kim', 'Giày & Nhẫn Trên hệ Thổ'], ['Giày & Nhẫn Trên', 'Hệ Thổ', 'Vũ Khí & Mũ hệ Hỏa']] },
      tho: { sects: 'Võ Đang · Côn Lôn', khac: 'Hệ Thủy (+20% ST)', biKhac: 'Hệ Mộc (-20% ST)', sinh: 'Hỏa sinh Thổ · Thổ sinh Kim',
        slots: [['Vũ Khí & Mũ', 'Hệ Thổ', 'Dây Chuyền & Áo hệ Hỏa'], ['Áo & Dây Chuyền', 'Hệ Hỏa', 'Thắt Lưng & Nhẫn Dưới hệ Mộc'], ['Thắt Lưng & Nhẫn Dưới', 'Hệ Mộc', 'Hộ Uyển & Ngọc Bội hệ Thủy'], ['Hộ Uyển & Ngọc Bội', 'Hệ Thủy', 'Giày & Nhẫn Trên hệ Kim'], ['Giày & Nhẫn Trên', 'Hệ Kim', 'Vũ Khí & Mũ hệ Thổ']] }
    };
    const out = document.getElementById('wuxing-output');
    const btns = Array.from(wxRoot.querySelectorAll('[data-wx]'));
    const renderWx = (k) => {
      const d = WUXING[k] || WUXING.kim;
      btns.forEach((b) => { const on = b.getAttribute('data-wx') === k; b.classList.toggle('active', on); b.setAttribute('aria-pressed', String(on)); });
      if (!out) return;
      out.innerHTML = `
        <div class="wx-summary">
          <div><span class="wx-k">Môn phái</span><strong>${d.sects}</strong></div>
          <div><span class="wx-k">Khắc chế mạnh</span><strong class="txt-jade">${d.khac}</strong></div>
          <div><span class="wx-k">Bị khắc chế</span><strong class="txt-red">${d.biKhac}</strong></div>
          <div><span class="wx-k">Vòng Tương Sinh</span><strong>${d.sinh}</strong></div>
        </div>
        <div class="table-wrap" style="margin-top:12px;"><table class="data-table">
          <thead><tr><th>Cặp Vị Trí Trang Bị</th><th>Hệ Nên Mang</th><th>Nguồn Kích Hoạt Dòng Ẩn (Đồ Xanh/Tím)</th></tr></thead>
          <tbody>${d.slots.map(([p, e, s]) => `<tr><td><strong>${p}</strong></td><td><code>${e}</code></td><td>Kích bằng ${s}</td></tr>`).join('')}</tbody>
        </table></div>`;
    };
    btns.forEach((b) => b.addEventListener('click', () => renderWx(b.getAttribute('data-wx'))));
    renderWx('kim');
  }

  /* 8. Clickable Material Group Filter & Live Shelf Search */
  document.querySelectorAll('.mat-shelf-wrap').forEach((wrap) => {
    const filterBtns = Array.from(wrap.querySelectorAll('[data-mat-filter]'));
    const tiles = Array.from(wrap.querySelectorAll('[data-mat-group]'));
    const searchInput = wrap.querySelector('[data-mat-search]');
    const grid = wrap.querySelector('.mat-shelf-grid');
    if (!tiles.length) return;

    let activeGroup = 'all';
    let emptyEl = grid ? grid.querySelector('.mat-empty-msg') : null;
    if (grid && !emptyEl) {
      emptyEl = document.createElement('div');
      emptyEl.className = 'mat-empty-msg';
      emptyEl.hidden = true;
      emptyEl.textContent = 'Không thấy vật phẩm khớp — thử xóa dấu hoặc gõ ngắn như: bổ thiên, tiên thảo, kết tinh, chất tách...';
      grid.appendChild(emptyEl);
    }

    const applyFilter = () => {
      const q = fold((searchInput?.value || '').trim());
      const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
      let visibleCount = 0;
      tiles.forEach((tile) => {
        const matchGroup = activeGroup === 'all' || tile.getAttribute('data-mat-group') === activeGroup;
        let matchText = true;
        if (tokens.length) {
          const hay = fold(`${tile.textContent} ${tile.getAttribute('data-mat-kw') || ''}`);
          matchText = tokens.every((tk) => hay.includes(tk));
        }
        const show = matchGroup && matchText;
        tile.hidden = !show;
        if (show) visibleCount += 1;
      });
      if (emptyEl) emptyEl.hidden = visibleCount > 0;
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeGroup = btn.getAttribute('data-mat-filter') || 'all';
        filterBtns.forEach((b) => {
          const on = b === btn;
          b.classList.toggle('active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        applyFilter();
      });
    });

    searchInput?.addEventListener('input', applyFilter);
  });

  /* 9. Accessible Lightbox for All Clickable Figures & Zoom Triggers */
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCap = document.getElementById('lightbox-cap');
  const lbCount = document.getElementById('lightbox-count');
  const lbItems = [];
  const lbIndexBySrc = new Map();
  const addLbItem = (src, alt, cap) => {
    if (!src) return -1;
    if (lbIndexBySrc.has(src)) return lbIndexBySrc.get(src);
    const idx = lbItems.length;
    lbItems.push({ src, alt: alt || cap || '', cap: cap || alt || '' });
    lbIndexBySrc.set(src, idx);
    return idx;
  };
  const figs = Array.from(document.querySelectorAll('.zoomable-fig'));
  figs.forEach((f) => {
    const img = f.querySelector('img');
    const cap = f.querySelector('figcaption span');
    const idx = img ? addLbItem(img.getAttribute('src'), img.getAttribute('alt'), cap ? cap.textContent.trim() : '') : -1;
    if (idx < 0) return;
    f.setAttribute('tabindex', '0'); f.setAttribute('role', 'button');
    f.addEventListener('click', () => showLb(idx));
    f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showLb(idx); } });
  });
  document.querySelectorAll('[data-lightbox-src]').forEach((el) => {
    const idx = addLbItem(el.dataset.lightboxSrc, el.dataset.lightboxCap, el.dataset.lightboxCap);
    if (idx < 0) return;
    el.addEventListener('click', () => showLb(idx));
  });
  let lbIdx = 0;
  function showLb(i) {
    if (!lb || !lbItems.length) return;
    lbIdx = (i + lbItems.length) % lbItems.length;
    const item = lbItems[lbIdx];
    lbImg.src = item.src;
    lbImg.alt = item.alt;
    lbCap.textContent = item.cap;
    lbCount.textContent = `${lbIdx + 1} / ${lbItems.length}`;
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  const closeLb = () => { if (!lb) return; lb.hidden = true; document.body.style.overflow = ''; };
  if (lb) {
    lb.querySelector('.lb-close')?.addEventListener('click', closeLb);
    lb.querySelector('.lb-prev')?.addEventListener('click', () => showLb(lbIdx - 1));
    lb.querySelector('.lb-next')?.addEventListener('click', () => showLb(lbIdx + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', (e) => {
      if (lb.hidden) return;
      if (e.key === 'Escape') closeLb();
      else if (e.key === 'ArrowRight') showLb(lbIdx + 1);
      else if (e.key === 'ArrowLeft') showLb(lbIdx - 1);
    });
  }
  /* 10. Video Hướng Dẫn & Khu Vực: Click-to-Embed YouTube / Direct MP4 Player */
  document.querySelectorAll('.kv-video-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const stage = btn.closest('.kv-video-stage[data-yt-id], .kv-video-stage[data-mp4-src]');
      if (!stage || stage.classList.contains('is-playing')) return;
      const mp4 = (stage.dataset.mp4Src || '').trim();
      if (mp4) {
        document.querySelectorAll('.kv-video-stage video').forEach((v) => { try { v.pause(); } catch (_) {} });
        const poster = btn.querySelector('img')?.getAttribute('src') || '';
        const video = document.createElement('video');
        video.controls = true;
        video.autoplay = true;
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = 'metadata';
        if (poster) video.poster = poster;
        video.setAttribute('aria-label', stage.dataset.mp4Title || 'Video giới thiệu khu vực mới');
        const srcEl = document.createElement('source');
        srcEl.src = mp4;
        srcEl.type = 'video/mp4';
        video.appendChild(srcEl);
        stage.replaceChildren(video);
        stage.classList.add('is-playing');
        video.play().catch(() => {});
        video.focus();
        return;
      }
      const id = (stage.dataset.ytId || '').trim();
      if (!id) return;
      const title = stage.dataset.ytTitle || 'Video hướng dẫn Kiếm Võng Giang Hồ';
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
      iframe.title = title;
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      stage.replaceChildren(iframe);
      stage.classList.add('is-playing');
      iframe.focus();
    });
  });
})();
