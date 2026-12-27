/*
  FILE NÀY CHỨA TOÀN BỘ NỘI DUNG CỦA WEB. Muốn sửa chữ thì chỉ cần sửa ở đây.

  Mỗi video là một khối { ... }:
    id     : mã video YouTube (phần sau "watch?v=")
    title  : tiêu đề
    type   : thể loại
    client : khách hàng, nhiều khách hàng thì cách nhau bằng dấu phẩy: "VNG, LG"
    date   : ngày đăng trên YouTube theo giờ Việt Nam (năm-tháng-ngày)
    desc   : mô tả ở trang chi tiết

  Các dòng không bắt buộc:
    series : tên series. Các video ghi tên GIỐNG HỆT nhau sẽ gom thành một ô ở trang chủ.
    cover  : true = tập tiêu biểu, lấy làm ảnh ở trang chủ. Mỗi series chỉ để ở một tập,
             muốn đổi thì chuyển dòng này sang tập khác. Không ghi thì web lấy tập mới nhất.
    ep     : số tập, chỉ cần ghi khi ngày đăng không đúng thứ tự tập (đã ghi thì ghi cho cả series).
    featured : số thứ tự ở mục "Tiêu biểu" đầu trang chủ, số 1 là ô lớn. Bố cục đẹp nhất khi có đủ 6 video.
    team   : ghi đội ngũ riêng cho video đó, bỏ trống thì web lấy theo mục TEAMS bên dưới.
             Video tự làm một mình thì ghi team: false để ẩn dòng này

  Web tự xếp theo ngày, nên thêm video mới vào chỗ nào trong danh sách cũng được.
*/

const PROFILE = {
  name: "Gensou304",
  bio: "Editor với chút tài mọn cùng niềm vui nho nhỏ khi chỉnh sửa/dựng phim"
};

// Dòng "Đạo diễn, Quay phim và Biên kịch" ở trang chi tiết, web tự chọn theo khách hàng
const TEAMS = {
  "VNG": "Đội ngũ media 500Bros, đội ngũ VNG và các thành viên out-source",
  "default": "Đội ngũ media 500Bros và các thành viên out-source"
};

// Các nút lọc ở trang chủ: tên nút, rồi tới những thể loại (type) nằm trong nút đó.
// Thể loại nào chưa có trong đây thì web tự thêm một nút riêng.
const FILTERS = {
  "Recap": ["Event Recap"],
  "Documentary": ["Documentary"],
  "Promo & Trailer": ["Promotion Tease", "Match Tease", "Team Teaser", "Trailer", "Opening", "Brand Video"],
  "Show": ["Show", "Trash Talk"],
  "Analysis": ["Analysis"]
};

const VIDEOS = [
  {
    id: "L-eEr3S30lQ",
    title: "RECAP FILM | LOL x TFT: GAMES ON HẢI PHÒNG 2026",
    type: "Event Recap",
    client: "VNG",
    date: "2026-10-17",
    featured: 2,
    desc: "Recap Games ON: Hải Phòng 2026, lần đầu tiên tuyển thủ Liên Minh Huyền Thoại và Đấu Trường Chân Lý của Giải Vô địch Quốc gia Thể thao Điện tử Việt Nam tranh tài trên cùng một sân khấu."
  },
  {
    id: "X9i1NfnAdQQ",
    title: "VCS Rewind - Trở về thời hoàng kim | VCS 2026 Finals",
    type: "Promotion Tease",
    client: "VNG",
    date: "2026-10-13",
    team: false,
    desc: "Video trước thềm chung kết VCS 2026, đưa người xem trở về thời hoàng kim của giải đấu và chào đón diện mạo mới của VCS vào năm 2027."
  },
  {
    id: "XN-WinJQJVE",
    title: "Fight To Win | Chương cuối: Phong vân hội tụ, chí lớn tung hoành",
    type: "Documentary",
    client: "VNG, NetEase, VIRESA",
    date: "2026-09-24",
    series: "Fight To Win",
    desc: "Chương cuối của Fight To Win: đội hình 521 lần đầu khoác áo đội tuyển quốc gia Việt Nam bộ môn NARAKA: Bladepoint, trên đường đến ASIAD 20."
  },
  {
    id: "GzsIPdAzT0Q",
    title: "Fight To Win | Chương giữa: Đêm trường cô quạnh, vọng cố hương",
    type: "Documentary",
    client: "VNG, NetEase, VIRESA",
    date: "2026-09-22",
    series: "Fight To Win",
    desc: "Chương giữa của Fight To Win: áp lực thi đấu và những ngày tháng xa nhà của các tuyển thủ NARAKA: Bladepoint trẻ."
  },
  {
    id: "PreHgmQVZsY",
    title: "Fight To Win | Chương đầu: Tha hương lập nghiệp, vinh quang hiển hách",
    type: "Documentary",
    client: "VNG, NetEase, VIRESA",
    date: "2026-09-18",
    series: "Fight To Win",
    cover: true,
    desc: "Chương mở đầu của Fight To Win: hành trình của 521, đội hình nòng cốt của đội tuyển quốc gia Việt Nam bộ môn NARAKA: Bladepoint, từ những ngày chưa nhiều người biết đến."
  },
  {
    id: "zKNkq658MHo",
    title: "[RECAP] Chung kết Tổng LG Life's Good. Tournament 2026",
    type: "Event Recap",
    client: "LG",
    date: "2026-08-27",
    desc: "Recap ngày Chung kết tổng giải VALORANT LG Life's Good. Tournament 2026 tại TP. Hồ Chí Minh, với màn trình diễn của Shang và ILUSO."
  },
  {
    id: "E6ecBkOnVQM",
    title: "THE ROAD TO THE PNC MOUNTAIN - EPISODE 3 | The Limit",
    type: "Show",
    client: "PUBG, KRAFTON",
    date: "2026-06-16",
    series: "Đường Lên Đỉnh PNC 2026",
    desc: "Tập 3 của gameshow Đường Lên Đỉnh PNC 2026 (bản tiếng Anh), nơi các tuyển thủ PUBG hàng đầu Việt Nam rời bàn phím để bước vào những thử thách thể lực và đấu trí."
  },
  {
    id: "yJWRNJ6-108",
    title: "ĐƯỜNG LÊN ĐỈNH PNC 2026 - TẬP 1 | HAI KẺ MỘNG MƠ",
    type: "Show",
    client: "PUBG, KRAFTON",
    date: "2026-06-02",
    featured: 3,
    series: "Đường Lên Đỉnh PNC 2026",
    cover: true,
    desc: "Tập mở đầu gameshow Đường Lên Đỉnh PNC 2026 cùng các tuyển thủ PUBG hàng đầu Việt Nam."
  },
  {
    id: "9K7T7yp0cDY",
    title: "ECA 2025 | Tổng kết Giải Thể thao Điện tử Châu Á",
    type: "Event Recap",
    client: "VIRESA",
    date: "2025-11-25",
    desc: "Nhìn lại những khoảnh khắc đáng nhớ của ECA 2025, Giải Thể thao Điện tử Châu Á."
  },
  {
    id: "mk9kaXVVNfc",
    title: "THAM GIA NGAY SỰ KIỆN “5 NĂM CÓ 1” - WILD ROUNDS: SMASH",
    type: "Promotion Tease",
    client: "VNG",
    date: "2025-11-14",
    desc: "Video quảng bá Wild Rounds: SMASH, sự kiện offline của Liên Minh Huyền Thoại: Tốc Chiến tại Công viên bờ sông Sài Gòn (14-16/11/2025)."
  },
  {
    id: "G8KcvBtTxt0",
    title: "Official PC & Monitor Partner of the LCP 2025 | MSI",
    type: "Brand Video",
    client: "MSI",
    date: "2025-10-03",
    desc: "Video về vai trò đối tác PC và màn hình chính thức của MSI tại LCP 2025, giải Liên Minh Huyền Thoại khu vực Châu Á - Thái Bình Dương."
  },
  {
    id: "4_X8nmUaKxI",
    title: "Thiên Mệnh Anh Hùng | Video Mở Màn Trận Chung Kết Tổng",
    type: "Opening",
    client: "VNG",
    date: "2025-09-21",
    series: "Video Mở Màn Chung Kết LCP 2025",
    desc: "Video mở màn trận Chung kết tổng LCP 2025."
  },
  {
    id: "rEYqy3Xuf7I",
    title: "Người Được Chọn | Video Mở Màn Tuần Lễ Chung Kết LCP 2025",
    type: "Opening",
    client: "VNG",
    date: "2025-09-20",
    series: "Video Mở Màn Chung Kết LCP 2025",
    cover: true,
    desc: "Video mở màn tuần lễ chung kết LCP 2025, lấy ý tưởng từ hình tượng vượt lên tất cả để hóa rồng."
  },
  {
    id: "Vlk_Bfwvt2A",
    title: "RECAP SỰ KIỆN OFFLINE: HOA LINH KỲ HỘI",
    type: "Event Recap",
    client: "VNG",
    date: "2025-07-27",
    desc: "Recap Hoa Linh Kỳ Hội, sự kiện offline lớn nhất năm 2025 của Liên Minh Huyền Thoại tại Việt Nam."
  },
  {
    id: "0kCV9b_8mNY",
    title: "Gen.G đã khuếch đại lợi thế nhỏ như thế nào? | Vấn Đề Kỹ Năng #3",
    type: "Analysis",
    client: "VNG",
    date: "2025-07-16",
    series: "Vấn Đề Kỹ Năng",
    cover: true,
    desc: "Tập 3 của series Vấn Đề Kỹ Năng, phân tích cách nhà vô địch MSI 2025 Gen.G biến những cơ hội nhỏ nhất thành lợi thế lớn."
  },
  {
    id: "xJS-Utu_UK4",
    title: "CFO đã học được gì từ T1? | Vấn Đề Kỹ Năng #2",
    type: "Analysis",
    client: "VNG",
    date: "2025-07-11",
    series: "Vấn Đề Kỹ Năng",
    desc: "Tập 2 của series Vấn Đề Kỹ Năng, phân tích những bài học của CFO sau trận đấu với T1 tại MSI 2025."
  },
  {
    id: "yICdDzBbe-4",
    title: "ĐỐI ĐẦU THẾ HỆ | SAIGON DINO",
    type: "Show",
    client: "VNG",
    date: "2025-07-08",
    desc: "Các thành viên Saigon Dino chia phe đố vui, với Jackiewind vừa dẫn chương trình vừa làm trọng tài. Nội dung bên lề ON Live VCS 2025."
  },
  {
    id: "OVDnwRSnVIM",
    title: "Cách mà GAM kiểm soát tầm nhìn | Vấn Đề Kỹ Năng #1",
    type: "Analysis",
    client: "VNG",
    date: "2025-07-04",
    series: "Vấn Đề Kỹ Năng",
    desc: "Tập mở đầu series Vấn Đề Kỹ Năng, phân tích cách GAM Esports kiểm soát tầm nhìn tại MSI 2025."
  },
  {
    id: "i5K9vL1zZWc",
    title: "HỌ ĐÃ LÀM ĐIỀU ĐÓ NHƯ THẾ NÀO? | MVKA",
    type: "Analysis",
    client: "VNG",
    date: "2025-06-22",
    series: "Họ Đã Làm Điều Đó Như Thế Nào?",
    desc: "Phân tích con đường của đội tuyển trẻ Saigon MVK Academy đến trận Chung kết tổng ON Live VCS 2025 Mùa Hè."
  },
  {
    id: "srChmXHeWws",
    title: "Recap Showmatch: MONO múa Yasuo cực đỉnh, Optimus đang chơi thì dính bóng ngủ của Zoe",
    type: "Event Recap",
    client: "VNG",
    date: "2025-06-20",
    desc: "Recap trận showmatch Hoa Linh Kỳ Ngộ của Liên Minh Huyền Thoại, với MONO và Optimus."
  },
  {
    id: "b6V694D4TVE",
    title: "Có thể là cười đến Tết! | Đồng Đội Nhỏ Này Là Ai?",
    type: "Show",
    client: "VNG",
    date: "2025-06-20",
    desc: "Các tuyển thủ Saigon Dino đoán xem “đồng đội nhỏ” trong ảnh là ai. Nội dung bên lề ON Live VCS 2025."
  },
  {
    id: "yzo0jCnsjP4",
    title: "HỌ ĐÃ LÀM ĐIỀU ĐÓ NHƯ THẾ NÀO? | NGU vs SCBC",
    type: "Analysis",
    client: "VNG",
    date: "2025-06-12",
    series: "Họ Đã Làm Điều Đó Như Thế Nào?",
    desc: "BLV Khải Nguyễn phân tích pha giao tranh giúp Vungtau Never Give Up lật ngược thế trận trước Saigon CyberCore Esports."
  },
  {
    id: "DwTMz4OoIaw",
    title: "HỌ ĐÃ LÀM ĐIỀU ĐÓ NHƯ THẾ NÀO? | DINO vs TS",
    type: "Analysis",
    client: "VNG",
    date: "2025-06-03",
    series: "Họ Đã Làm Điều Đó Như Thế Nào?",
    desc: "BLV Khải Nguyễn phân tích tình huống bước ngoặt trong trận Saigon Dino gặp Saigon Secret tại ON Live VCS 2025 Mùa Hè."
  },
  {
    id: "U7g0BeGYCzU",
    title: "CHIÊM NGƯỠNG LINEAGE2M XUẤT HIỆN HOÀNH TRÁNG TẠI BẾN BẠCH ĐẰNG",
    type: "Promotion Tease",
    client: "VNG",
    date: "2025-05-21",
    desc: "Video ghi lại màn xuất hiện của Lineage2M trên bầu trời đêm Bến Bạch Đằng, TP. Hồ Chí Minh."
  },
  {
    id: "vCrk_zFjhp4",
    title: "HỌ ĐÃ LÀM ĐIỀU ĐÓ NHƯ THẾ NÀO?",
    type: "Analysis",
    client: "VNG",
    date: "2025-03-27",
    series: "Họ Đã Làm Điều Đó Như Thế Nào?",
    desc: "BLV Khải Nguyễn phân tích pha giao tranh bước ngoặt trước Saigon Secret, mở đường cho Saigon Hyper Vortex Esports vào Chung kết tổng."
  },
  {
    id: "IgneXz2Tezc",
    title: "HỌ ĐÃ LÀM ĐIỀU ĐÓ NHƯ THẾ NÀO? - EP 1",
    type: "Analysis",
    client: "VNG",
    date: "2025-03-18",
    series: "Họ Đã Làm Điều Đó Như Thế Nào?",
    cover: true,
    desc: "Tập mở đầu series: Optimus phân tích tình huống then chốt đưa Saigon CyberCore Esports thành nhân tố bất ngờ của giải đấu."
  },
  {
    id: "d1FyjzpPWWU",
    title: "Kỷ niệm Mixicup 2024",
    type: "Event Recap",
    client: "MixiGaming",
    date: "2025-02-08",
    featured: 5,
    desc: "Video dài hơn 30 phút lưu lại kỷ niệm của Mixicup 2024, phát hành trên kênh MixiGaming."
  },
  {
    id: "5oR5H-zEE0Y",
    title: "Recap Offline Into The Arcane | Tiêu Điểm Sự Kiện - Liên Minh Huyền Thoại",
    type: "Event Recap",
    client: "VNG",
    date: "2024-12-24",
    desc: "Recap sự kiện offline Into The Arcane năm 2024 của Liên Minh Huyền Thoại, nơi hơn 7000 người tham dự cùng tái hiện các phân cảnh từ Arcane."
  },
  {
    id: "KmEAPwYmhpw",
    title: "[Recap] Giải Thể thao Điện tử Sinh viên TCL UEC Việt Nam 2024",
    type: "Event Recap",
    client: "TCL",
    date: "2024-12-07",
    desc: "Recap ngày hội khép lại giải Valorant dành cho sinh viên TCL UEC 2024, với trận showmatch, phần biểu diễn của ca sĩ Bích Phương và hơn 1000 khán giả."
  },
  {
    id: "CUjwLxsbxs8",
    title: "TRẢI NGHIỆM HOÀNG KIM | Recap Sự kiện Offline Vòng Chung kết VCS 2024 Mùa Hè",
    type: "Event Recap",
    client: "VNG",
    date: "2024-08-21",
    desc: "Recap hai ngày chung kết VCS 2024 Mùa Hè (17-18/08) tại Nhà thi đấu Nguyễn Du, lần VCS trở lại sân khấu lớn sau 5 năm."
  },
  {
    id: "iIhFN2zS33s",
    title: "TRẬN CHIẾN CUỐI CÙNG - GAM ESPORTS VS VIKINGS ESPORTS!",
    type: "Match Tease",
    client: "VNG",
    date: "2024-08-18",
    series: "VCS 2024 Mùa Hè - Tease Playoffs",
    desc: "Tease trận Chung kết VCS 2024 Mùa Hè giữa GAM Esports và Vikings Esports."
  },
  {
    id: "TpdDd-6GNTI",
    title: "Hành trình lịch sử đến CKTG - VKE vs TW | Chung kết Nhánh thua | VCS 2024 Mùa Hè",
    type: "Match Tease",
    client: "VNG",
    date: "2024-08-16",
    series: "VCS 2024 Mùa Hè - Tease Playoffs",
    cover: true,
    desc: "Tease trận Chung kết Nhánh thua VCS 2024 Mùa Hè giữa Vikings Esports và Team Whales, trận đấu quyết định tấm vé dự Chung Kết Thế Giới."
  },
  {
    id: "gR4TYJEaAVE",
    title: "Đại kình địch - VKE vs GAM | Chung kết Nhánh Thắng | VCS 2024 Mùa Hè",
    type: "Match Tease",
    client: "VNG",
    date: "2024-08-11",
    series: "VCS 2024 Mùa Hè - Tease Playoffs",
    desc: "Tease trận Chung kết Nhánh thắng VCS 2024 Mùa Hè: nhà đương kim vô địch GAM Esports gặp Vikings Esports."
  },
  {
    id: "gskaUPrBGYc",
    title: "Trận chiến vì danh dự - GAM vs TS | Bán Kết Nhánh Thắng 1 | VCS 2024 Mùa Hè",
    type: "Match Tease",
    client: "VNG",
    date: "2024-08-08",
    series: "VCS 2024 Mùa Hè - Tease Playoffs",
    desc: "Tease trận Bán kết Nhánh thắng 1 VCS 2024 Mùa Hè giữa GAM Esports và Team Secret, hai đội đối đầu cả trong lẫn ngoài trận đấu."
  },
  {
    id: "2ugmXvqzr9U",
    title: "FOREVER WE STAND | VCS 2024 Mùa Hè",
    type: "Promotion Tease",
    client: "VNG",
    date: "2024-08-05",
    team: false,
    featured: 1,
    desc: "Video quảng bá VCS 2024 Mùa Hè, nhìn lại hơn 10 năm của giải đấu cùng những người đã gắn bó với nó."
  },
  {
    id: "wWJvMd4zMk8",
    title: "PENGU'S LOBBY: CỜ THỦ PENGU LỘ DIỆN",
    type: "Promotion Tease",
    client: "VNG, LG",
    date: "2024-07-01",
    desc: "Video quảng bá Pengu's Lobby, sự kiện offline của Đấu Trường Chân Lý tại Another Saigon, TP. Hồ Chí Minh."
  },
  {
    id: "WMDZBe-Zlvk",
    title: "RA KHƠI | Trailer giải đấu 2024 Challengers Vietnam - Split 2",
    type: "Trailer",
    client: "VNG",
    date: "2024-06-12",
    desc: "Trailer mở màn VCT Challengers Vietnam 2024 Split 2, giải VALORANT với 8 đội tuyển tranh vé đến VCT Pacific Ascension."
  },
  {
    id: "wN510cX8uE0",
    title: "LEVI | BIỂU TƯỢNG VÀNG | BỪNG SÁNG #3",
    type: "Documentary",
    client: "VNG",
    date: "2024-04-28",
    featured: 4,
    series: "BỪNG SÁNG",
    desc: "Tập 3 của series BỪNG SÁNG, kể lại gần một thập kỷ thi đấu của Levi, từ những ngày đầu khó khăn đến vai trò đội trưởng GAM Esports."
  },
  {
    id: "eVRpsoTS8Kc",
    title: "GÁY ĐI ĐỢI CHI - TW vs VKE | Tặng máy sấy cho Vikings | VCS 2024 Mùa Xuân",
    type: "Trash Talk",
    client: "VNG",
    date: "2024-03-09",
    series: "VCS 2024 Mùa Xuân - Gáy Đi Đợi Chi",
    desc: "Màn đấu khẩu giữa Team Whales và Vikings Esports trước trận tâm điểm tuần 7 VCS 2024 Mùa Xuân."
  },
  {
    id: "j1RVugGgvU8",
    title: "TÂM ĐIỂM TUẦN 7 GAM vs VKE | THƯỚC ĐO SỨC MẠNH | VCS 2024 Mùa Xuân",
    type: "Match Tease",
    client: "VNG",
    date: "2024-03-06",
    series: "VCS 2024 Mùa Xuân - Tâm Điểm Tuần",
    desc: "Tease trận tâm điểm tuần 7 VCS 2024 Mùa Xuân giữa GAM Esports và Vikings Esports."
  },
  {
    id: "CMPf66Rs50M",
    title: "TÂM ĐIỂM TUẦN 6 TS vs TW | BÍ MẬT BẬT CÁ VOI | VCS 2024 Mùa Xuân",
    type: "Match Tease",
    client: "VNG",
    date: "2024-03-03",
    series: "VCS 2024 Mùa Xuân - Tâm Điểm Tuần",
    desc: "Tease trận tâm điểm tuần 6 VCS 2024 Mùa Xuân giữa Team Secret và Team Whales."
  },
  {
    id: "vb4H665iP3Q",
    title: "SOFM | THAY ĐỔI ĐỂ HOÀN THIỆN | BỪNG SÁNG #2",
    type: "Documentary",
    client: "VNG",
    date: "2024-02-28",
    featured: 6,
    series: "BỪNG SÁNG",
    cover: true,
    desc: "Tập 2 của series BỪNG SÁNG về SofM, từ tuyển thủ đi rừng đến người dẫn dắt Vikings Esports."
  },
  {
    id: "eEGfjuwRnlE",
    title: "GÁY ĐI ĐỢI CHI - TS vs GAM | Đối thủ nặng ký | VCS 2024 Mùa Xuân",
    type: "Trash Talk",
    client: "VNG",
    date: "2024-02-22",
    series: "VCS 2024 Mùa Xuân - Gáy Đi Đợi Chi",
    desc: "Màn đấu khẩu giữa Team Secret và GAM Esports, hai đội dẫn đầu bảng xếp hạng, trước trận cuối lượt đi VCS 2024 Mùa Xuân."
  },
  {
    id: "GCUO-R35l0g",
    title: "ARCHIE | NGỌN HẢI ĐĂNG DẪN LỐI | BỪNG SÁNG #1",
    type: "Documentary",
    client: "VNG",
    date: "2024-02-14",
    series: "BỪNG SÁNG",
    desc: "Tập mở đầu series BỪNG SÁNG về HLV Archie và hơn 10 năm gắn bó với Liên Minh Huyền Thoại."
  },
  {
    id: "hiGcmpg1xQw",
    title: "GÁY ĐI ĐỢI CHI - VKE vs GAM | GAM sẽ đóng Vai King! | VCS 2024 Mùa Xuân",
    type: "Trash Talk",
    client: "VNG",
    date: "2024-02-03",
    series: "VCS 2024 Mùa Xuân - Gáy Đi Đợi Chi",
    cover: true,
    desc: "Màn đấu khẩu giữa Vikings Esports và GAM Esports trước trận tâm điểm của hai đội tại VCS 2024 Mùa Xuân."
  },
  {
    id: "YAXinA1PRDc",
    title: "GWEN - Nỗi khiếp sợ đường trên ở WRL A2 | Break The Meta #5",
    type: "Analysis",
    client: "VNG",
    date: "2024-01-28",
    series: "Break The Meta",
    ep: 5,
    desc: "Tập 5 của series Break The Meta, phân tích lựa chọn Gwen đường trên của KTRY.Ratel tại Wild Rift League-Asia 2, giải đấu Tốc Chiến khu vực Châu Á."
  },
  {
    id: "pBhxPGwpmng",
    title: "ĐỘC LẠ Nautilus Full AP: tuyển thủ WRL A2 cũng phải khóc thét | Break The Meta #4",
    type: "Analysis",
    client: "VNG",
    date: "2024-01-16",
    series: "Break The Meta",
    ep: 4,
    desc: "Tập 4 của series Break The Meta, phân tích lối chơi Nautilus full AP của NAOS.FATE tại Wild Rift League-Asia 2."
  },
  {
    id: "ILAg5KdLV3s",
    title: "Yasuo ở đấu trường chuyên nghiệp, tại sao không? | Break The Meta #2",
    type: "Analysis",
    client: "VNG",
    date: "2023-12-29",
    series: "Break The Meta",
    ep: 2,
    cover: true,
    desc: "Tập 2 của series Break The Meta, phân tích lựa chọn Yasuo của CES.BMM tại Wild Rift League-Asia 2."
  },
  {
    id: "iU5NgDkEQUk",
    title: "Nilah NOVA.Long - Xạ thủ hệ chiến cho vị trí đi rừng | Break The Meta #3",
    type: "Analysis",
    client: "VNG",
    date: "2023-12-20",
    series: "Break The Meta",
    ep: 3,
    desc: "Tập 3 của series Break The Meta, phân tích lựa chọn Nilah đi rừng của NOVA.Long tại Wild Rift League-Asia 2."
  },
  {
    id: "GIFtykKqbFA",
    title: "TÂM ĐIỂM TUẦN #2 TW vs TS | TRỖI DẬY | VCS 2024 Mùa Xuân",
    type: "Match Tease",
    client: "VNG",
    date: "2024-01-27",
    series: "VCS 2024 Mùa Xuân - Tâm Điểm Tuần",
    desc: "Tease trận tâm điểm tuần 2 VCS 2024 Mùa Xuân, cuộc tái ngộ giữa Team Whales và Team Secret."
  },
  {
    id: "J2xyeICnVtU",
    title: "TÂM ĐIỂM TUẦN #1 TW vs GAM | TÁI ĐẤU | VCS 2024 Mùa Xuân",
    type: "Match Tease",
    client: "VNG",
    date: "2024-01-21",
    series: "VCS 2024 Mùa Xuân - Tâm Điểm Tuần",
    cover: true,
    desc: "Tease trận tâm điểm tuần 1 VCS 2024 Mùa Xuân giữa Team Whales và GAM Esports."
  },
  {
    id: "J6lTUYzkXMw",
    title: "TEAM WHALES SẴN SÀNG VƯỢT QUA ĐẠI DƯƠNG XANH | Team Teaser | VCS 2024 Mùa Xuân",
    type: "Team Teaser",
    client: "VNG",
    date: "2024-01-16",
    series: "VCS 2024 Mùa Xuân - Team Teaser",
    desc: "Teaser giới thiệu Team Whales trước thềm VCS 2024 Mùa Xuân."
  },
  {
    id: "wLvaY_fbo-I",
    title: "CHIẾN BINH DŨNG MÃNH CỦA BẦU TRỜI MGN BLUE ESPORTS | Team Teaser | VCS 2024 Mùa Xuân",
    type: "Team Teaser",
    client: "VNG",
    date: "2024-01-16",
    series: "VCS 2024 Mùa Xuân - Team Teaser",
    desc: "Teaser giới thiệu MGN Blue Esports trước thềm VCS 2024 Mùa Xuân."
  },
  {
    id: "yLofgMHBqq4",
    title: "NIỀM TIN RỰC SÁNG NƠI TEAM FLASH | Team Teaser | VCS 2024 Mùa Xuân",
    type: "Team Teaser",
    client: "VNG",
    date: "2024-01-14",
    series: "VCS 2024 Mùa Xuân - Team Teaser",
    desc: "Teaser giới thiệu Team Flash trước thềm VCS 2024 Mùa Xuân."
  },
  {
    id: "K0lIhrgXv-s",
    title: "CERBERUS ESPORTS VÀ NGỌN LỬA ĐỎ BẤT DIỆT | Team Teaser | VCS 2024 Mùa Xuân",
    type: "Team Teaser",
    client: "VNG",
    date: "2024-01-14",
    series: "VCS 2024 Mùa Xuân - Team Teaser",
    cover: true,
    desc: "Teaser giới thiệu Cerberus Esports trước thềm VCS 2024 Mùa Xuân."
  },
  {
    id: "PK5uGgYxGLw",
    title: "BÙNG NỔ CẢM XÚC WBG VS T1 | RECAP Viewing Party CKTG 2023 đồng hành bởi YouTube Gaming",
    type: "Event Recap",
    client: "VNG",
    date: "2023-11-25",
    desc: "Recap Viewing Party chung kết CKTG 2023 tại hai điểm cầu: Nhà thi đấu Tây Hồ (Hà Nội) và Nhà thi đấu Rạch Miễu (TP. Hồ Chí Minh)."
  },
  {
    id: "G_FuT4613wQ",
    title: "BẤT NGỜ CHƯA KÌA! TAKI DẠY MAI DORA VÀ NOWAY NHẢY TRONG TẬP 9 WORLDS23 AND US!",
    type: "Show",
    client: "VNG",
    date: "2023-11-02",
    series: "WORLDS23 AND US",
    cover: true,
    desc: "Tập 9 của WORLDS23 AND US, chương trình đồng hành cùng CKTG 2023, với Taki, Mai Dora và Noway."
  },
  {
    id: "5YQU_8Zb3oE",
    title: "ĐI CÀ PHÊ SÁNG, MAI DORA VÀ ARCHIE BẤT NGỜ BẮT GẶP ‘ĐÔ ĐỐC’ Ở TẬP 8 WORLDS AND US!",
    type: "Show",
    client: "VNG",
    date: "2023-10-29",
    series: "WORLDS23 AND US",
    desc: "Tập 8 của WORLDS23 AND US, chương trình đồng hành cùng CKTG 2023, với Mai Dora và Archie."
  },
  {
    id: "M6aNJ9A8pcY",
    title: "Vì đây là VCS! | CKTG 2023",
    type: "Promotion Tease",
    client: "VNG",
    date: "2023-10-08",
    desc: "Video cổ vũ GAM Esports và Team Whales, hai đại diện VCS tại Chung Kết Thế Giới 2023."
  },
  {
    id: "tCIB7r9gcCs",
    title: "SLAYDER - Không thể không phải là lựa chọn | Đường Đến Vinh Quang #2 | CKTG 2023",
    type: "Documentary",
    client: "VNG",
    date: "2023-10-04",
    series: "Đường Đến Vinh Quang - CKTG 2023",
    cover: true,
    desc: "Tập 2 của series Đường Đến Vinh Quang về Slayder và cơ hội thi đấu tại Chung Kết Thế Giới 2023."
  },
  {
    id: "PgmM2LcNmQE",
    title: "YUNA - Từ huyền thoại đến người dẫn lối | Đường Đến Vinh Quang #1 | CKTG 2023",
    type: "Documentary",
    client: "VNG",
    date: "2023-10-01",
    series: "Đường Đến Vinh Quang - CKTG 2023",
    desc: "Tập mở đầu series Đường Đến Vinh Quang, theo chân HLV Yuna của Team Whales trên hành trình đến Chung Kết Thế Giới 2023."
  },
  {
    id: "wnf6IeYvKj0",
    title: "SOFM - CHẶNG ĐƯỜNG MỚI | ASIAD 19 | Liên Minh Huyền Thoại",
    type: "Documentary",
    client: "VNG, VIRESA",
    date: "2023-09-24",
    series: "ASIAD 19 - Liên Minh Huyền Thoại",
    desc: "SofM trên cương vị mới: huấn luyện viên đội tuyển Liên Minh Huyền Thoại Việt Nam tại ASIAD 19."
  },
  {
    id: "AshnUCfhbOc",
    title: "HÀNH TRÌNH ĐẾN VỚI ASIAD 19 | Liên Minh Huyền Thoại",
    type: "Documentary",
    client: "VNG, VIRESA",
    date: "2023-09-21",
    series: "ASIAD 19 - Liên Minh Huyền Thoại",
    cover: true,
    desc: "Hành trình của đội tuyển quốc gia Liên Minh Huyền Thoại Việt Nam trước thềm ASIAD 19."
  },
  {
    id: "hJc-Wr1okRk",
    title: "VCS Playoffs | CHUNG KẾT TỔNG | GAM vs TW - HỒI CUỐI",
    type: "Match Tease",
    client: "VNG",
    date: "2023-09-09",
    desc: "Tease trận Chung kết tổng VCS 2023 Hoàng Hôn giữa GAM Esports và Team Whales."
  }
];
