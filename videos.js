/*
  FILE NÀY CHỨA TOÀN BỘ NỘI DUNG CỦA WEB. Muốn sửa chữ thì chỉ cần sửa ở đây.

  Mỗi video là một khối { ... }:
    id     : mã video YouTube (phần sau "watch?v=")
    title  : tiêu đề
    type   : thể loại
    client : khách hàng
    date   : ngày đăng trên YouTube (năm-tháng-ngày)
    desc   : mô tả ở trang chi tiết
    team   : (không bắt buộc) ghi đội ngũ riêng cho video đó,
             bỏ trống thì web tự lấy theo khách hàng ở mục TEAMS bên dưới

  Thứ tự các khối là thứ tự hiện trên trang chủ. Muốn đổi chỗ thì cắt nguyên khối rồi dán lên/xuống.
*/

const PROFILE = {
  name: "Gensou304",
  bio: "Editor với chút tài mọn cùng niềm vui nho nhỏ khi chỉnh sửa/dựng phim"
};

const TEAMS = {
  "VNG": "Đội ngũ media 500Bros, đội ngũ VNG và các thành viên out-source",
  "default": "Đội ngũ media 500Bros và các thành viên out-source"
};

const VIDEOS = [
  {
    id: "d1FyjzpPWWU",
    title: "Kỷ niệm Mixicup 2024",
    type: "Event Recap",
    client: "MixiGaming",
    date: "2025-02-08",
    desc: "Video dài hơn 30 phút lưu lại kỷ niệm của Mixicup 2024, phát hành trên kênh MixiGaming."
  },
  {
    id: "5oR5H-zEE0Y",
    title: "Recap Offline Into The Arcane | Tiêu Điểm Sự Kiện - Liên Minh Huyền Thoại",
    type: "Event Recap",
    client: "VNG",
    date: "2024-12-23",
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
    desc: "Tease trận Chung kết VCS 2024 Mùa Hè giữa GAM Esports và Vikings Esports."
  },
  {
    id: "TpdDd-6GNTI",
    title: "Hành trình lịch sử đến CKTG - VKE vs TW | Chung kết Nhánh thua | VCS 2024 Mùa Hè",
    type: "Match Tease",
    client: "VNG",
    date: "2024-08-16",
    desc: "Tease trận Chung kết Nhánh thua VCS 2024 Mùa Hè giữa Vikings Esports và Team Whales, trận đấu quyết định tấm vé dự Chung Kết Thế Giới."
  },
  {
    id: "gR4TYJEaAVE",
    title: "Đại kình địch - VKE vs GAM | Chung kết Nhánh Thắng | VCS 2024 Mùa Hè",
    type: "Match Tease",
    client: "VNG",
    date: "2024-08-11",
    desc: "Tease trận Chung kết Nhánh thắng VCS 2024 Mùa Hè: nhà đương kim vô địch GAM Esports gặp Vikings Esports."
  },
  {
    id: "gskaUPrBGYc",
    title: "Trận chiến vì danh dự - GAM vs TS | Bán Kết Nhánh Thắng 1 | VCS 2024 Mùa Hè",
    type: "Match Tease",
    client: "VNG",
    date: "2024-08-08",
    desc: "Tease trận Bán kết Nhánh thắng 1 VCS 2024 Mùa Hè giữa GAM Esports và Team Secret, hai đội đối đầu cả trong lẫn ngoài trận đấu."
  },
  {
    id: "2ugmXvqzr9U",
    title: "FOREVER WE STAND | VCS 2024 Mùa Hè",
    type: "Promotion Tease",
    client: "VNG",
    date: "2024-08-05",
    desc: "Video quảng bá VCS 2024 Mùa Hè, nhìn lại hơn 10 năm của giải đấu cùng những người đã gắn bó với nó."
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
    desc: "Tập 3 của series BỪNG SÁNG, kể lại gần một thập kỷ thi đấu của Levi, từ những ngày đầu khó khăn đến vai trò đội trưởng GAM Esports."
  },
  {
    id: "j1RVugGgvU8",
    title: "TÂM ĐIỂM TUẦN 7 GAM vs VKE | THƯỚC ĐO SỨC MẠNH | VCS 2024 Mùa Xuân",
    type: "Match Tease",
    client: "VNG",
    date: "2024-03-06",
    desc: "Tease trận tâm điểm tuần 7 VCS 2024 Mùa Xuân giữa GAM Esports và Vikings Esports."
  },
  {
    id: "CMPf66Rs50M",
    title: "TÂM ĐIỂM TUẦN 6 TS vs TW | BÍ MẬT BẬT CÁ VOI | VCS 2024 Mùa Xuân",
    type: "Match Tease",
    client: "VNG",
    date: "2024-03-02",
    desc: "Tease trận tâm điểm tuần 6 VCS 2024 Mùa Xuân giữa Team Secret và Team Whales."
  },
  {
    id: "GIFtykKqbFA",
    title: "TÂM ĐIỂM TUẦN #2 TW vs TS | TRỖI DẬY | VCS 2024 Mùa Xuân",
    type: "Match Tease",
    client: "VNG",
    date: "2024-01-26",
    desc: "Tease trận tâm điểm tuần 2 VCS 2024 Mùa Xuân, cuộc tái ngộ giữa Team Whales và Team Secret."
  },
  {
    id: "J2xyeICnVtU",
    title: "TÂM ĐIỂM TUẦN #1 TW vs GAM | TÁI ĐẤU | VCS 2024 Mùa Xuân",
    type: "Match Tease",
    client: "VNG",
    date: "2024-01-20",
    desc: "Tease trận tâm điểm tuần 1 VCS 2024 Mùa Xuân giữa Team Whales và GAM Esports."
  },
  {
    id: "vb4H665iP3Q",
    title: "SOFM | THAY ĐỔI ĐỂ HOÀN THIỆN | BỪNG SÁNG #2",
    type: "Documentary",
    client: "VNG",
    date: "2024-02-28",
    desc: "Tập 2 của series BỪNG SÁNG về SofM, từ tuyển thủ đi rừng đến người dẫn dắt Vikings Esports."
  },
  {
    id: "GCUO-R35l0g",
    title: "ARCHIE | NGỌN HẢI ĐĂNG DẪN LỐI | BỪNG SÁNG #1",
    type: "Documentary",
    client: "VNG",
    date: "2024-02-14",
    desc: "Tập mở đầu series BỪNG SÁNG về HLV Archie và hơn 10 năm gắn bó với Liên Minh Huyền Thoại."
  },
  {
    id: "eVRpsoTS8Kc",
    title: "GÁY ĐI ĐỢI CHI - TW vs VKE | Tặng máy sấy cho Vikings | VCS 2024 Mùa Xuân",
    type: "Trash Talk",
    client: "VNG",
    date: "2024-03-09",
    desc: "Màn đấu khẩu giữa Team Whales và Vikings Esports trước trận tâm điểm tuần 7 VCS 2024 Mùa Xuân."
  },
  {
    id: "eEGfjuwRnlE",
    title: "GÁY ĐI ĐỢI CHI - TS vs GAM | Đối thủ nặng ký | VCS 2024 Mùa Xuân",
    type: "Trash Talk",
    client: "VNG",
    date: "2024-02-22",
    desc: "Màn đấu khẩu giữa Team Secret và GAM Esports, hai đội dẫn đầu bảng xếp hạng, trước trận cuối lượt đi VCS 2024 Mùa Xuân."
  },
  {
    id: "hiGcmpg1xQw",
    title: "GÁY ĐI ĐỢI CHI - VKE vs GAM | GAM sẽ đóng Vai King! | VCS 2024 Mùa Xuân",
    type: "Trash Talk",
    client: "VNG",
    date: "2024-02-02",
    desc: "Màn đấu khẩu giữa Vikings Esports và GAM Esports trước trận tâm điểm của hai đội tại VCS 2024 Mùa Xuân."
  },
  {
    id: "J6lTUYzkXMw",
    title: "TEAM WHALES SẴN SÀNG VƯỢT QUA ĐẠI DƯƠNG XANH | Team Teaser | VCS 2024 Mùa Xuân",
    type: "Team Teaser",
    client: "VNG",
    date: "2024-01-16",
    desc: "Teaser giới thiệu Team Whales trước thềm VCS 2024 Mùa Xuân."
  },
  {
    id: "wLvaY_fbo-I",
    title: "CHIẾN BINH DŨNG MÃNH CỦA BẦU TRỜI MGN BLUE ESPORTS | Team Teaser | VCS 2024 Mùa Xuân",
    type: "Team Teaser",
    client: "VNG",
    date: "2024-01-15",
    desc: "Teaser giới thiệu MGN Blue Esports trước thềm VCS 2024 Mùa Xuân."
  },
  {
    id: "yLofgMHBqq4",
    title: "NIỀM TIN RỰC SÁNG NƠI TEAM FLASH | Team Teaser | VCS 2024 Mùa Xuân",
    type: "Team Teaser",
    client: "VNG",
    date: "2024-01-14",
    desc: "Teaser giới thiệu Team Flash trước thềm VCS 2024 Mùa Xuân."
  },
  {
    id: "K0lIhrgXv-s",
    title: "CERBERUS ESPORTS VÀ NGỌN LỬA ĐỎ BẤT DIỆT | Team Teaser | VCS 2024 Mùa Xuân",
    type: "Team Teaser",
    client: "VNG",
    date: "2024-01-13",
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
    desc: "Tập 9 của WORLDS23 AND US, chương trình đồng hành cùng CKTG 2023, với Taki, Mai Dora và Noway."
  },
  {
    id: "5YQU_8Zb3oE",
    title: "ĐI CÀ PHÊ SÁNG, MAI DORA VÀ ARCHIE BẤT NGỜ BẮT GẶP ‘ĐÔ ĐỐC’ Ở TẬP 8 WORLDS AND US!",
    type: "Show",
    client: "VNG",
    date: "2023-10-28",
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
    desc: "Tập 2 của series Đường Đến Vinh Quang về Slayder và cơ hội thi đấu tại Chung Kết Thế Giới 2023."
  },
  {
    id: "PgmM2LcNmQE",
    title: "YUNA - Từ huyền thoại đến người dẫn lối | Đường Đến Vinh Quang #1 | CKTG 2023",
    type: "Documentary",
    client: "VNG",
    date: "2023-10-01",
    desc: "Tập mở đầu series Đường Đến Vinh Quang, theo chân HLV Yuna của Team Whales trên hành trình đến Chung Kết Thế Giới 2023."
  },
  {
    id: "wnf6IeYvKj0",
    title: "SOFM - CHẶNG ĐƯỜNG MỚI | ASIAD 19 | Liên Minh Huyền Thoại",
    type: "Documentary",
    client: "VNG",
    date: "2023-09-24",
    desc: "SofM trên cương vị mới: huấn luyện viên đội tuyển Liên Minh Huyền Thoại Việt Nam tại ASIAD 19."
  },
  {
    id: "AshnUCfhbOc",
    title: "HÀNH TRÌNH ĐẾN VỚI ASIAD 19 | Liên Minh Huyền Thoại",
    type: "Documentary",
    client: "VNG",
    date: "2023-09-21",
    desc: "Hành trình của đội tuyển quốc gia Liên Minh Huyền Thoại Việt Nam trước thềm ASIAD 19."
  },
  {
    id: "hJc-Wr1okRk",
    title: "VCS Playoffs | CHUNG KẾT TỔNG | GAM vs TW - HỒI CUỐI",
    type: "Match Tease",
    client: "VNG",
    date: "2023-09-08",
    desc: "Tease trận Chung kết tổng VCS 2023 Hoàng Hôn giữa GAM Esports và Team Whales."
  }
];
