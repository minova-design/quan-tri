/* =====================================================================
   Nội thất Minova – lớp dữ liệu dùng chung cho web (index.html) và trang quản trị (admin.html)
   Hai chế độ:
   - Bản thử: config.js để trống → lưu trên máy (IndexedDB của trình duyệt).
   - Chạy thật: config.js có supabaseUrl + supabaseAnonKey (publishable key) → đọc–ghi Supabase
     (bảng ban_ghi, luot_xem, kho ảnh "anh"; xem supabase/cai-dat.sql).
   ===================================================================== */
/* publicUrl: địa chỉ trang khách khi tách riêng trang quản trị, ví dụ 'https://ten-web-khach.netlify.app/'.
   Để trống = bản demo (trang quản trị nằm chung với trang khách). */
window.HN_CONFIG = window.HN_CONFIG || { supabaseUrl: '', supabaseAnonKey: '', publicUrl: '' };

const HN = (() => {
  const DB = 'minova', KV = 'kv', IMG = 'img', KEY = 'data';
  const LOAI = {bep:'Tủ bếp',tuao:'Tủ áo',giuong:'Giường',tivi:'Kệ tivi',tran:'Trần thạch cao',san:'Sàn gỗ',vach:'Vách ốp',tron:'Trọn gói căn hộ'};
  /* Thông tin pháp lý hiện ở chân trang và bản PDF */
  const CTY = {ten:'CÔNG TY CỔ PHẦN THIẾT KẾ VÀ THI CÔNG NỘI THẤT MINOVA',mst:'0402322014',dt2:'0348863483'};
  const GD = {tr:'Trước thi công',tk:'Bản thiết kế',dg:'Đang thi công',xo:'Hoàn thành'};
  const SEED = {
 "v": 1,
 "settings": {
  "tieude": "Thiết kế – thi công nội thất",
  "gioithieu": "Nhận từ tủ bếp, tủ áo đến trọn gói căn hộ.",
  "ten": "Nội thất Minova",
  "phone": "0397999680",
  "zalo": "0397999680",
  "email": "",
  "diachi": "21 Phan Khoang, Phường An Khê, TP Đà Nẵng",
  "maps": "https://maps.app.goo.gl/LSkdj1Fxcgr1kiwQ9",
  "anhbia": "img/loft.webp",
  "dk_chung": "Báo giá áp dụng trong điều kiện thi công bình thường. Phát sinh ngoài điều kiện tiêu chuẩn (giờ làm việc, vận chuyển vật tư, biện pháp thi công, quy định của đơn vị quản lý…) sẽ được hai bên trao đổi và thống nhất bổ sung.",
  "dk_thanhtoan": "[Chưa điền điều kiện thanh toán: vào Cài đặt → Báo giá để nhập]",
  "dk_baohanh": "[Chưa điền điều kiện bảo hành: vào Cài đặt → Báo giá để nhập]"
 },
 "congtrinh": [
  {
   "id": "tu-bep-thanh-khe",
   "ten": "Tủ bếp chữ L gỗ MDF chống ẩm",
   "loai": "bep",
   "kv": "Thanh Khê",
   "bd": "2026-12-14",
   "dang": true,
   "congkhai": true,
   "quy": "5,2m dài",
   "mota": "Tủ bếp trên và dưới cho nhà phố, tận dụng góc chữ L, có khoang máy hút mùi và chậu rửa.",
   "chitiet": "Thùng tủ MDF chống ẩm 17mm, cánh phủ melamine vân gỗ, ray và bản lề giảm chấn, mặt đá thạch anh.",
   "gd": {
    "tr": {
     "ngay": "2026-12-14",
     "ghichu": "Bếp cũ đã tháo, tường gạch cần chống ẩm lại. Ổ điện hút mùi chưa đúng vị trí.",
     "anh": [
      "img/nt-phong-tho.webp"
     ],
     "video": []
    },
    "tk": {
     "ngay": "2026-12-15",
     "ghichu": "Dời bếp nấu cách chậu rửa 80cm cho thuận tay. Tủ trên cao kịch trần để đỡ bám bụi.",
     "anh": [
      "img/bp-hands.webp"
     ],
     "video": []
    },
    "dg": {
     "ngay": "2026-12-18",
     "ghichu": "Đã lắp thùng tủ dưới, đang cân chỉnh tủ trên. Tường lệch 1,5cm nên phải thêm nẹp bù.",
     "anh": [
      "img/nt-bep-lap.webp"
     ],
     "video": []
    }
   }
  },
  {
   "id": "phong-ngu-hai-chau",
   "ten": "Giường và tab đầu giường bọc nệm",
   "loai": "giuong",
   "kv": "Hải Châu",
   "bd": "2026-12-05",
   "dang": false,
   "congkhai": true,
   "quy": "1,8×2m",
   "mota": "Giường ngủ đầu bọc nệm kèm 2 tab cho phòng ngủ chính, tông gỗ ấm.",
   "chitiet": "Khung MDF phủ veneer, đầu giường bọc vải chống bám bẩn, dát giường gỗ tự nhiên, tab 1 ngăn kéo ray âm.",
   "gd": {
    "tr": {
     "ngay": "2026-12-05",
     "ghichu": "Phòng 14m², cửa sổ phía đông, khách muốn chừa lối đi 70cm hai bên giường.",
     "anh": [
      "img/nt-phong-tho.webp"
     ],
     "video": []
    },
    "dg": {
     "ngay": "2026-12-09",
     "ghichu": "Gia công xong khung, lắp thử trước khi mang đến nhà khách.",
     "anh": [
      "img/nt-giuong-lap.webp"
     ],
     "video": []
    },
    "xo": {
     "ngay": "2026-12-12",
     "ghichu": "Bàn giao trong 1 ngày, dọn vệ sinh sạch phòng.",
     "anh": [
      "img/nt-giuong-1.webp",
      "img/nt-giuong-3.webp"
     ],
     "video": []
    }
   }
  },
  {
   "id": "can-ho-son-tra",
   "ten": "Trọn gói căn hộ 2 phòng ngủ 72m²",
   "loai": "tron",
   "kv": "An Hải, Sơn Trà",
   "bd": "2026-11-10",
   "dang": true,
   "congkhai": true,
   "quy": "72m² · 2 phòng ngủ",
   "mota": "Thiết kế và thi công trọn gói căn hộ: bếp, phòng khách, 2 phòng ngủ, trần và sàn.",
   "chitiet": "Trần thạch cao khung xương chìm, sàn gỗ công nghiệp 12mm, đồ gỗ MDF chống ẩm phủ melamine, đèn hắt LED ánh sáng ấm.",
   "gd": {
    "tr": {
     "ngay": "2026-11-10",
     "ghichu": "Căn hộ bàn giao thô, tường và nền phẳng, điện nước chờ sẵn.",
     "anh": [
      "img/nt-phong-tho.webp"
     ],
     "video": []
    },
    "tk": {
     "ngay": "2026-11-12",
     "ghichu": "Chốt phương án mở bếp ra phòng khách, thêm bàn ăn 6 ghế.",
     "anh": [
      "img/bp-desk.webp",
      "img/bp-hands.webp"
     ],
     "video": []
    },
    "dg": {
     "ngay": "2026-12-15",
     "ghichu": "Xong trần và sàn, đang lắp tủ bếp và kệ tivi.",
     "anh": [
      "img/nt-tivi-lap.webp",
      "img/nt-tran-lap.webp",
      "img/nt-ban-lap.webp"
     ],
     "video": []
    }
   }
  },
  {
   "id": "ke-tivi-ngu-hanh-son",
   "ten": "Kệ tivi kết hợp vách lam sóng",
   "loai": "tivi",
   "kv": "Ngũ Hành Sơn",
   "bd": "2026-10-20",
   "dang": false,
   "congkhai": true,
   "quy": "3,6m dài",
   "mota": "Kệ tivi treo tường kèm vách lam gỗ và kệ trang trí cho phòng khách.",
   "chitiet": "Vách lam nhựa giả gỗ, kệ treo MDF phủ trắng mờ, đi dây âm toàn bộ, đèn LED hắt viền.",
   "gd": {
    "tk": {
     "ngay": "2026-10-20",
     "ghichu": "Đặt ổ điện sau tivi để giấu hết dây.",
     "anh": [
      "img/bp-hands.webp"
     ],
     "video": []
    },
    "dg": {
     "ngay": "2026-10-24",
     "ghichu": "Lắp khung xương vách, đi dây âm trước khi ốp lam.",
     "anh": [
      "img/nt-tivi-lap.webp"
     ],
     "video": []
    },
    "xo": {
     "ngay": "2026-10-28",
     "ghichu": "Hoàn thiện, thử đèn và cân lại cánh kệ.",
     "anh": [
      "img/nt-tivi-1.webp",
      "img/nt-tivi-3.webp"
     ],
     "video": []
    }
   }
  },
  {
   "id": "tu-ao-cam-le",
   "ten": "Tủ áo cánh mở kịch trần",
   "loai": "tuao",
   "kv": "Cẩm Lệ",
   "bd": "2026-09-15",
   "dang": false,
   "congkhai": true,
   "quy": "2,8×2,7m",
   "mota": "Tủ áo âm tường cao kịch trần, có khoang treo, khoang gấp và ngăn kéo.",
   "chitiet": "Thùng và cánh MDF chống ẩm phủ melamine, bản lề giảm chấn, tay nắm nhôm đen, đèn LED trong khoang treo.",
   "gd": {
    "tr": {
     "ngay": "2026-09-15",
     "ghichu": "Hốc tường rộng 2,85m, sàn chênh 1cm giữa hai đầu.",
     "anh": [
      "img/nt-phong-tho.webp"
     ],
     "video": []
    },
    "tk": {
     "ngay": "2026-09-17",
     "ghichu": "Chia 4 cánh mở và 1 khoang mở để đồ hay dùng.",
     "anh": [
      "img/bp-desk.webp"
     ],
     "video": []
    },
    "dg": {
     "ngay": "2026-09-22",
     "ghichu": "Lắp thùng tủ, xử lý khe hở sát trần bằng phào nẹp.",
     "anh": [
      "img/nt-tuao-lap.webp"
     ],
     "video": []
    },
    "xo": {
     "ngay": "2026-09-25",
     "ghichu": "Bàn giao, hướng dẫn khách chỉnh bản lề.",
     "anh": [
      "img/nt-tuao-2.webp",
      "img/nt-tuao-1.webp"
     ],
     "video": []
    }
   }
  },
  {
   "id": "tran-thach-cao-lien-chieu",
   "ten": "Trần thạch cao giật cấp phòng khách",
   "loai": "tran",
   "kv": "Liên Chiểu",
   "bd": "2026-09-02",
   "dang": false,
   "congkhai": true,
   "quy": "32m²",
   "mota": "Trần giật cấp hai lớp, đèn hắt viền cho phòng khách nhà phố.",
   "chitiet": "Khung xương chìm mạ kẽm, tấm thạch cao 9mm, bả và sơn 2 lớp, 12 đèn âm trần và LED dây.",
   "gd": {
    "tr": {
     "ngay": "2026-09-02",
     "ghichu": "Trần bê tông cao 3,4m, hạ xuống còn 3,1m.",
     "anh": [
      "img/nt-phong-tho.webp"
     ],
     "video": []
    },
    "dg": {
     "ngay": "2026-09-05",
     "ghichu": "Dựng khung xương, đi dây điện trước khi bắn tấm.",
     "anh": [
      "img/nt-tran-lap.webp"
     ],
     "video": []
    },
    "xo": {
     "ngay": "2026-09-10",
     "ghichu": "Sơn hoàn thiện, thử toàn bộ đèn.",
     "anh": [
      "img/nt-tran-1.webp",
      "img/nt-tran-2.webp"
     ],
     "video": []
    }
   }
  },
  {
   "id": "san-go-hoa-xuan",
   "ten": "Sàn gỗ công nghiệp 60m²",
   "loai": "san",
   "kv": "Hòa Xuân",
   "bd": "2026-05-02",
   "dang": false,
   "congkhai": true,
   "quy": "60m²",
   "mota": "Lát sàn gỗ cho phòng khách và 2 phòng ngủ, có nẹp chân tường.",
   "chitiet": "Sàn gỗ công nghiệp 12mm chống trầy, lớp lót cao su non, len chân tường cao 9cm, nẹp nối cửa.",
   "gd": {
    "tr": {
     "ngay": "2026-05-02",
     "ghichu": "Nền gạch cũ còn phẳng, có vài viên bị bộp.",
     "anh": [
      "img/nt-phong-tho.webp"
     ],
     "video": []
    },
    "dg": {
     "ngay": "2026-05-04",
     "ghichu": "Cán lại 6m² nền bị lõm rồi mới trải lớp lót.",
     "anh": [
      "img/nt-san-lap.webp"
     ],
     "video": []
    },
    "xo": {
     "ngay": "2026-05-06",
     "ghichu": "Lát xong trong 2 ngày, vệ sinh và bàn giao.",
     "anh": [
      "img/nt-san-3.webp",
      "img/nt-san-1.webp"
     ],
     "video": []
    }
   }
  },
  {
   "id": "vach-op-dien-ban",
   "ten": "Vách ốp gỗ sau sofa",
   "loai": "vach",
   "kv": "Điện Bàn",
   "bd": "2025-11-20",
   "dang": false,
   "congkhai": true,
   "quy": "4,2×2,9m",
   "mota": "Vách ốp tấm gỗ kết hợp lam trang trí làm điểm nhấn cho phòng khách.",
   "chitiet": "Tấm MDF phủ veneer, lam gỗ sơn cùng màu, khung xương sắt hộp mạ kẽm, chỉ nhôm âm.",
   "gd": {
    "tr": {
     "ngay": "2025-11-20",
     "ghichu": "Tường sơn cũ, có vết nứt chân chim cần xử lý.",
     "anh": [
      "img/nt-phong-tho.webp"
     ],
     "video": []
    },
    "tk": {
     "ngay": "2025-11-22",
     "ghichu": "Khách chọn lam đứng một bên để vách đỡ nặng.",
     "anh": [
      "img/bp-desk.webp"
     ],
     "video": []
    },
    "dg": {
     "ngay": "2025-12-01",
     "ghichu": "Lắp khung xương và ốp tấm.",
     "anh": [
      "img/nt-vach-lap.webp"
     ],
     "video": []
    },
    "xo": {
     "ngay": "2025-12-05",
     "ghichu": "Bàn giao, bù thêm một thanh lam theo ý khách.",
     "anh": [
      "img/nt-vach-1.webp",
      "img/nt-vach-2.webp"
     ],
     "video": []
    }
   }
  }
 ],
 "mau": {
  "hangmuc": [
   {
    "id": "bep",
    "ten": "Tủ bếp"
   },
   {
    "id": "tuao",
    "ten": "Tủ áo"
   },
   {
    "id": "banan",
    "ten": "Bàn ăn"
   },
   {
    "id": "pngu",
    "ten": "Phòng ngủ"
   },
   {
    "id": "pkhach",
    "ten": "Phòng khách"
   }
  ],
  "ds": [
   {
    "id": "bep-1",
    "hm": "bep",
    "ten": "Tủ bếp melamine vân gỗ",
    "mota": "Ấm cúng, dễ lau chùi, chi phí hợp lý.",
    "quycach": [
     "Thùng MDF chống ẩm 17mm",
     "Cánh phủ melamine",
     "Bản lề giảm chấn"
    ],
    "anh": [
     "img/nt-bep-1.webp"
    ],
    "hien": true
   },
   {
    "id": "bep-2",
    "hm": "bep",
    "ten": "Tủ bếp màu xanh rêu",
    "mota": "Màu trầm hiện đại, hợp bếp nhiều ánh sáng.",
    "quycach": [
     "Cánh phủ acrylic hoặc sơn",
     "Mặt đá thạch anh",
     "Tay nắm nhôm đen"
    ],
    "anh": [
     "img/nt-bep-2.webp"
    ],
    "hien": true
   },
   {
    "id": "bep-3",
    "hm": "bep",
    "ten": "Tủ bếp gỗ óc chó veneer",
    "mota": "Sang trọng, vân gỗ tự nhiên.",
    "quycach": [
     "Veneer óc chó phủ sơn mờ",
     "Mặt đá trắng",
     "Ray hộp giảm chấn"
    ],
    "anh": [
     "img/nt-bep-3.webp"
    ],
    "hien": true
   },
   {
    "id": "tuao-1",
    "hm": "tuao",
    "ten": "Tủ áo 4 cánh có khoang mở",
    "mota": "Vừa treo vừa gấp, có chỗ để đồ hay dùng.",
    "quycach": [
     "Cao kịch trần",
     "MDF phủ melamine",
     "Có đèn LED"
    ],
    "anh": [
     "img/nt-tuao-1.webp"
    ],
    "hien": true
   },
   {
    "id": "tuao-2",
    "hm": "tuao",
    "ten": "Tủ áo màu xanh rêu",
    "mota": "Hợp phòng ngủ tông sáng.",
    "quycach": [
     "Cánh sơn mờ",
     "Tay nắm dài",
     "Khoang treo cao 1,2m"
    ],
    "anh": [
     "img/nt-tuao-2.webp"
    ],
    "hien": true
   },
   {
    "id": "tuao-3",
    "hm": "tuao",
    "ten": "Tủ áo gỗ óc chó",
    "mota": "Tông gỗ đậm, sang và ấm.",
    "quycach": [
     "Veneer óc chó",
     "Bản lề giảm chấn",
     "Ngăn kéo ray âm"
    ],
    "anh": [
     "img/nt-tuao-3.webp"
    ],
    "hien": true
   },
   {
    "id": "banan-1",
    "hm": "banan",
    "ten": "Bàn ăn gỗ sồi 6 ghế",
    "mota": "Gọn cho căn hộ và nhà phố.",
    "quycach": [
     "Mặt gỗ sồi 1,6m",
     "Chân sắt sơn đen",
     "Ghế bọc nệm"
    ],
    "anh": [
     "img/nt-ban-1.webp"
    ],
    "hien": true
   },
   {
    "id": "banan-2",
    "hm": "banan",
    "ten": "Bàn ăn tông xanh",
    "mota": "Điểm nhấn cho phòng ăn mở.",
    "quycach": [
     "Mặt gỗ phủ sơn",
     "Ghế bọc vải",
     "Kích thước theo yêu cầu"
    ],
    "anh": [
     "img/nt-ban-2.webp"
    ],
    "hien": true
   },
   {
    "id": "banan-3",
    "hm": "banan",
    "ten": "Bàn ăn gỗ óc chó",
    "mota": "Vân gỗ đẹp, bền màu.",
    "quycach": [
     "Mặt óc chó dày 3cm",
     "Chân gỗ hoặc sắt",
     "Phủ dầu chống thấm"
    ],
    "anh": [
     "img/nt-ban-3.webp"
    ],
    "hien": true
   },
   {
    "id": "pngu-1",
    "hm": "pngu",
    "ten": "Phòng ngủ gỗ sáng",
    "mota": "Đầu giường bọc nệm, tông gỗ ấm.",
    "quycach": [
     "Giường 1,6–1,8m",
     "2 tab đầu giường",
     "Đèn thả hai bên"
    ],
    "anh": [
     "img/nt-giuong-1.webp"
    ],
    "hien": true
   },
   {
    "id": "pngu-2",
    "hm": "pngu",
    "ten": "Phòng ngủ xanh rêu",
    "mota": "Dịu mắt, dễ phối đồ.",
    "quycach": [
     "Đầu giường bọc vải",
     "Hộc kéo gầm giường",
     "Tab 1 ngăn"
    ],
    "anh": [
     "img/nt-giuong-2.webp"
    ],
    "hien": true
   },
   {
    "id": "pngu-3",
    "hm": "pngu",
    "ten": "Phòng ngủ gỗ đậm",
    "mota": "Ấm và sang.",
    "quycach": [
     "Veneer óc chó",
     "Đầu giường bọc da",
     "Đèn LED hắt"
    ],
    "anh": [
     "img/nt-giuong-3.webp"
    ],
    "hien": true
   },
   {
    "id": "pkhach-1",
    "hm": "pkhach",
    "ten": "Kệ tivi vách lam",
    "mota": "Giấu hết dây điện, có kệ trang trí.",
    "quycach": [
     "Lam nhựa giả gỗ",
     "Kệ treo MDF",
     "LED hắt viền"
    ],
    "anh": [
     "img/nt-tivi-1.webp"
    ],
    "hien": true
   },
   {
    "id": "pkhach-2",
    "hm": "pkhach",
    "ten": "Vách ốp sau sofa",
    "mota": "Tạo điểm nhấn cho phòng khách.",
    "quycach": [
     "Tấm ốp và lam đứng",
     "Khung xương mạ kẽm",
     "Chỉ nhôm âm"
    ],
    "anh": [
     "img/nt-vach-1.webp"
    ],
    "hien": true
   },
   {
    "id": "pkhach-3",
    "hm": "pkhach",
    "ten": "Phòng khách có gác lửng",
    "mota": "Không gian thoáng, tận dụng chiều cao.",
    "quycach": [
     "Trần cao",
     "Sofa và kệ đồng bộ",
     "Sàn gỗ hoặc gạch vân gỗ"
    ],
    "anh": [
     "img/loft.webp"
    ],
    "hien": true
   }
  ]
 }
};

  const SEED_BG = [{"id": "q1", "khach": {"xung": "Anh", "ten": "Khách Mẫu A", "sdt": ""}, "congtrinh": "Căn hộ 2 phòng ngủ (báo giá mẫu)", "diachi": "Đà Nẵng", "tao": "2026-12-18", "ban": [{"id": "v1", "no": 1, "token": "mauMinovaA1", "tieude": "Bảng báo giá thi công nội thất", "ngay": "2026-12-18", "nhom": [], "hm": [{"id": "h1", "nhom": "", "ten": "Tủ bếp dưới", "qc": ["Thùng MDF chống ẩm 17mm", "Cánh phủ melamine vân gỗ", "Bản lề, ray giảm chấn"], "dai": 5.2, "rong": null, "cao": null, "dvt": "md", "kl": 5.2, "kltay": true, "sobo": null, "anh": ["img/nt-bep-1.webp", "img/nt-bep-3.webp"], "chobo": false, "pa": [{"id": "p10", "ten": "Melamine", "gia": 3200000, "ghichu": "GIÁ MẪU", "md": true}, {"id": "p11", "ten": "Acrylic bóng gương", "gia": 4300000, "ghichu": "GIÁ MẪU", "md": false}]}, {"id": "h2", "nhom": "", "ten": "Tủ bếp trên", "qc": ["Cao 80cm, sâu 35cm", "Cánh phủ melamine vân gỗ"], "dai": 5.2, "rong": null, "cao": null, "dvt": "md", "kl": 5.2, "kltay": true, "sobo": null, "anh": ["img/nt-bep-1.webp"], "chobo": false, "pa": [{"id": "p20", "ten": "Melamine", "gia": 2700000, "ghichu": "GIÁ MẪU", "md": true}, {"id": "p21", "ten": "Acrylic bóng gương", "gia": 3700000, "ghichu": "GIÁ MẪU", "md": false}]}, {"id": "h3", "nhom": "", "ten": "Tủ áo kịch trần", "qc": ["MDF chống ẩm phủ melamine", "4 cánh mở, 1 khoang mở"], "dai": 2.8, "rong": null, "cao": 2.7, "dvt": "m²", "kl": 7.56, "kltay": true, "sobo": null, "anh": ["img/nt-tuao-1.webp", "img/nt-tuao-2.webp", "img/nt-tuao-3.webp"], "chobo": false, "pa": [{"id": "p30", "ten": "Melamine", "gia": 2600000, "ghichu": "GIÁ MẪU", "md": true}, {"id": "p31", "ten": "Veneer sồi", "gia": 3600000, "ghichu": "GIÁ MẪU", "md": false}]}, {"id": "h4", "nhom": "", "ten": "Kệ tivi và vách lam", "qc": ["Kệ treo MDF phủ trắng mờ", "Vách lam nhựa giả gỗ, đi dây âm"], "dai": null, "rong": null, "cao": null, "dvt": "bộ", "kl": 1, "kltay": false, "sobo": null, "anh": ["img/nt-tivi-1.webp"], "chobo": false, "pa": [{"id": "p40", "ten": "Trọn bộ", "gia": 14500000, "ghichu": "GIÁ MẪU", "md": true}]}, {"id": "h5", "nhom": "", "ten": "Trần thạch cao giật cấp", "qc": ["Khung xương chìm mạ kẽm", "Tấm 9mm, bả và sơn 2 lớp"], "dai": null, "rong": null, "cao": null, "dvt": "m²", "kl": 32, "kltay": false, "sobo": null, "anh": ["img/nt-tran-1.webp"], "chobo": true, "pa": [{"id": "p50", "ten": "Tấm thường", "gia": 240000, "ghichu": "GIÁ MẪU", "md": true}, {"id": "p51", "ten": "Tấm chống ẩm", "gia": 275000, "ghichu": "GIÁ MẪU", "md": false}]}, {"id": "h6", "nhom": "", "ten": "Sàn gỗ công nghiệp 12mm", "qc": ["Gồm lớp lót và len chân tường"], "dai": null, "rong": null, "cao": null, "dvt": "m²", "kl": 60, "kltay": false, "sobo": null, "anh": ["img/nt-san-3.webp"], "chobo": false, "pa": [{"id": "p60", "ten": "Sàn 12mm", "gia": 390000, "ghichu": "GIÁ MẪU", "md": true}]}], "moi": ""}]}, {"id": "q2", "khach": {"xung": "Chị", "ten": "Khách Mẫu B", "sdt": ""}, "congtrinh": "Nhà phố 2 phòng (báo giá mẫu)", "diachi": "Đà Nẵng", "tao": "2026-12-18", "ban": [{"id": "v2", "no": 1, "token": "mauMinovaB2", "tieude": "Bảng báo giá chi tiết đơn hàng", "ngay": "2026-12-18", "nhom": [{"id": "g1", "ten": "Phòng ngủ", "banve": ""}, {"id": "g2", "ten": "Phòng khách", "banve": ""}], "hm": [{"id": "h7", "nhom": "g1", "ten": "Giường bọc nệm 1,8×2m", "qc": ["Khung MDF phủ veneer", "Đầu giường bọc vải"], "dai": null, "rong": null, "cao": null, "dvt": "cái", "kl": 1, "kltay": false, "sobo": null, "anh": ["img/nt-giuong-1.webp"], "chobo": false, "pa": [{"id": "p70", "ten": "Bọc vải", "gia": 11500000, "ghichu": "GIÁ MẪU", "md": true}, {"id": "p71", "ten": "Bọc da công nghiệp", "gia": 12800000, "ghichu": "GIÁ MẪU", "md": false}]}, {"id": "h8", "nhom": "g1", "ten": "Tab đầu giường", "qc": ["1 ngăn kéo ray âm"], "dai": null, "rong": null, "cao": null, "dvt": "cái", "kl": 2, "kltay": false, "sobo": null, "anh": [], "chobo": false, "pa": [{"id": "p80", "ten": "Melamine", "gia": 1400000, "ghichu": "GIÁ MẪU", "md": true}]}, {"id": "h9", "nhom": "g2", "ten": "Vách ốp sau sofa", "qc": ["Tấm MDF phủ veneer, lam đứng"], "dai": 4.2, "rong": null, "cao": 2.9, "dvt": "m²", "kl": 12.18, "kltay": true, "sobo": null, "anh": ["img/nt-vach-1.webp"], "chobo": false, "pa": [{"id": "p90", "ten": "Veneer", "gia": 1650000, "ghichu": "GIÁ MẪU", "md": true}]}, {"id": "h10", "nhom": "g2", "ten": "Bàn ăn 6 ghế", "qc": ["Mặt gỗ sồi 1,6m, chân sắt"], "dai": null, "rong": null, "cao": null, "dvt": "bộ", "kl": 1, "kltay": false, "sobo": null, "anh": ["img/nt-ban-1.webp"], "chobo": false, "pa": [{"id": "p100", "ten": "Gỗ sồi", "gia": 16500000, "ghichu": "GIÁ MẪU", "md": true}]}], "moi": ""}]}];

  let dbp = null, mem = { data: null, img: new Map() }, urls = new Map();
  function open() {
    if (dbp) return dbp;
    dbp = new Promise((res) => {
      try {
        const r = indexedDB.open(DB, 1);
        r.onupgradeneeded = () => { r.result.createObjectStore(KV); r.result.createObjectStore(IMG); };
        r.onsuccess = () => res(r.result);
        r.onerror = () => res(null);
      } catch (e) { res(null); }
    });
    return dbp;
  }
  async function tx(store, mode, fn) {
    const db = await open();
    if (!db) return fn(null);
    return new Promise((res, rej) => {
      const t = db.transaction(store, mode), s = t.objectStore(store);
      const r = fn(s);
      t.oncomplete = () => res(r && 'result' in r ? r.result : undefined);
      t.onerror = () => rej(t.error);
    });
  }
  const clone = o => JSON.parse(JSON.stringify(o));

  async function localLoad() {
    let d = null;
    try { d = await tx(KV, 'readonly', s => s ? s.get(KEY) : null); } catch (e) {}
    if (!d) d = mem.data || clone(SEED);
    d = migrate(d);
    if (!d.nvmau) {                              // bản thử: thêm 3 nhân viên mẫu để xem phân quyền
      d.nvmau = true; const q = { duan: true, mau: true, baogia: true, xembg: true };
      if (!(d.settings.nhanvien || []).length) {
        d.settings.nhanvien = [['nvlan', 'Lan (mẫu)'], ['nvnam', 'Nam (mẫu)'], ['nvhoa', 'Hoa (mẫu)']].map(([id, ten]) => ({ id, ten, email: '', quyen: { ...q } }));
        [['q1', 'nvlan'], ['q2', 'nvnam']].forEach(([i, n]) => { const x = d.baogia.find(z => z.id === i); if (x && !x.nguoi) x.nguoi = n; });
      }
    }
    await resolveImages(d);
    return d;
  }
  function migrate(d) {
    d.settings = Object.assign(clone(SEED.settings), d.settings || {});
    d.congtrinh = d.congtrinh || []; d.mau = d.mau || { hangmuc: [], ds: [] };
    if (!d.baogia) d.baogia = clone(SEED_BG);
    return d;
  }
  async function localSave(d) {
    d.sua = Date.now();
    mem.data = clone(d);
    try { await tx(KV, 'readwrite', s => s && s.put(clone(d), KEY)); return true; }
    catch (e) { return false; }
  }
  async function reset() {
    if (CLOUD) return;
    mem.data = null;
    try { await tx(KV, 'readwrite', s => s && s.delete(KEY)); await tx(IMG, 'readwrite', s => s && s.clear()); } catch (e) {}
  }


  /* =================== SUPABASE =================== */
  const CF = window.HN_CONFIG || {}, CLOUD = !!(CF.supabaseUrl && CF.supabaseAnonKey);
  const SBURL = String(CF.supabaseUrl || '').replace(/\/+$/, ''), PUBP = SBURL + '/storage/v1/object/public/anh/';
  let sbp = null;
  function sb() {
    if (sbp) return sbp;
    sbp = new Promise((res, rej) => {
      const go = () => res(window.supabase.createClient(SBURL, CF.supabaseAnonKey, { auth: { persistSession: true, autoRefreshToken: true } }));
      if (window.supabase && window.supabase.createClient) return go();
      const t = document.createElement('script'); t.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
      t.onload = go; t.onerror = () => { sbp = null; rej(new Error('Không tải được thư viện Supabase, kiểm tra mạng')); }; document.head.appendChild(t);
    });
    return sbp;
  }
  const ok = r => { if (r.error) throw r.error; return r.data; };
  /* Cài đặt: phần công khai (caidat) và phần nội bộ (noibo: nhân viên, kết nối YouTube…) */
  const PRIV = k => ['nhanvien', 'pin', 'yt_client', 'yt_kenh'].includes(k) || /^ntfy/.test(k);
  const rk = (l, i) => l + '|' + i;
  let last = new Map(), vLast = new Set();
  /* Quyền lưu: trang quản trị đặt hàm này. Dòng không có quyền thì không gửi lên (máy chủ cũng chặn, xem cai-dat.sql) */
  let duocLuu = () => true;
  /* Số thứ tự báo giá giữ cố định: thêm báo giá mới không làm đổi dòng của người khác */
  const sttBG = new Map();
  function sttBaoGia(L) {
    for (let i = L.length - 1; i >= 0; i--) if (!sttBG.has(L[i].id)) sttBG.set(L[i].id, Math.min(0, ...sttBG.values()) - 1);
  }
  function rowsOf(d) {
    const R = new Map(), pub = {}, pri = {};
    Object.entries(d.settings || {}).forEach(([k, v]) => { (PRIV(k) ? pri : pub)[k] = v; });
    const add = (loai, id, stt, data) => R.set(rk(loai, id), { loai, id, stt, data });
    add('caidat', 'chung', 0, pub); add('noibo', 'chung', 0, pri); add('mau', 'chung', 0, d.mau);
    (d.congtrinh || []).forEach((p, i) => add('congtrinh', p.id, i, p));
    sttBaoGia(d.baogia || []); (d.baogia || []).forEach(q => add('baogia', q.id, sttBG.get(q.id), q));
    return R;
  }
  /* Trang khách: gọi thẳng Supabase (không tải thư viện supabase-js, nhanh hơn) */
  async function rest(path, body) {
    const h = { apikey: CF.supabaseAnonKey, 'Content-Type': 'application/json' };
    if (/^eyJ/.test(CF.supabaseAnonKey)) h.Authorization = 'Bearer ' + CF.supabaseAnonKey;
    const r = await fetch(SBURL + '/rest/v1/' + path, body ? { method: 'POST', headers: h, body: JSON.stringify(body) } : { headers: h });
    if (!r.ok) throw new Error('Supabase ' + r.status);
    return r.json();
  }
  async function khachRows(opt) {
    if (!opt.token) return rest('ban_ghi?select=loai,id,stt,data&order=stt');
    const pre = window.__BG_DATA;                // dữ liệu Netlify gửi kèm trang (xem cong-cu/xem-truoc.js)
    const [cd, q] = pre && pre.t === opt.token && Array.isArray(pre.cd) ? [pre.cd, pre.q]
      : await Promise.all([rest('ban_ghi?select=loai,id,stt,data&loai=eq.caidat'), rest('rpc/xem_bao_gia', { ma: opt.token })]);
    const rows = (cd || []).slice(); if (q) rows.push({ loai: 'baogia', id: q.id, stt: 0, data: q }); return rows;
  }
  async function cloudLoad(opt = {}) {
    if (opt.khach || (opt.token && !opt.full)) return buildD(await khachRows(opt), opt);
    const c = await sb(); let rows;
    if (opt.nb) {            // link nội bộ, xem thử: đọc thẳng báo giá bằng quyền của người đăng nhập (người ngoài bị máy chủ chặn)
      let bq = c.from('ban_ghi').select('loai,id,stt,data').eq('loai', 'baogia');
      bq = opt.nb.id ? bq.eq('id', opt.nb.id) : bq.contains('data', { ban: [{ token: opt.nb.token }] });
      const [a, b] = await Promise.all([c.from('ban_ghi').select('loai,id,stt,data').eq('loai', 'caidat'), bq]);
      return buildD((ok(a) || []).concat(ok(b) || []), { khach: true });
    }
    if (opt.token && opt.full && ok(await c.auth.getSession()).session) opt = {};   // quản trị xem thử: đọc đủ dữ liệu
    if (opt.token) {
      const [a, b] = await Promise.all([c.from('ban_ghi').select('loai,id,stt,data').eq('loai', 'caidat'), c.rpc('xem_bao_gia', { ma: opt.token })]);
      rows = ok(a) || []; const q = ok(b); if (q) rows.push({ loai: 'baogia', id: q.id, stt: 0, data: q });
    } else rows = ok(await c.from('ban_ghi').select('loai,id,stt,data').order('stt')) || [];
    return buildD(rows, opt);
  }
  function buildD(rows, opt) {
    const d = { v: 1, settings: {}, congtrinh: [], mau: null, baogia: [] };
    rows.forEach(r => {
      if (r.loai === 'caidat' || r.loai === 'noibo') Object.assign(d.settings, r.data);
      else if (r.loai === 'mau') d.mau = r.data;
      else if (r.loai === 'congtrinh') d.congtrinh.push(r.data);
      else if (r.loai === 'baogia') { d.baogia.push(r.data); sttBG.set(r.id, r.stt); }
    });
    if (!d.mau) d.mau = { hangmuc: clone(SEED.mau.hangmuc).map(h => { delete h.anh; return h; }), ds: [] };
    migrate(d);
    if (!opt.token && !opt.khach) last = new Map(rows.map(r => [rk(r.loai, r.id), JSON.stringify({ loai: r.loai, id: r.id, stt: r.stt, data: r.data })]));
    return d;
  }
  /* Mạng chập chờn: yêu cầu treo quá 20 giây thì coi như lỗi mạng, để lần lưu sau không bị kẹt */
  const han = q => window.AbortSignal && AbortSignal.timeout ? q.abortSignal(AbortSignal.timeout(20000)) : q;
  const loiMang = e => !navigator.onLine || /failed to fetch|load failed|networkerror|network request failed|AbortError|TimeoutError|signal timed out|thư viện Supabase/i.test(String((e && (e.name + ' ' + e.message)) || e));
  async function cloudSave(d) {
    const c = await sb(), R = rowsOf(d), up = [], del = [];
    for (const [k, r] of R) if (last.get(k) !== JSON.stringify(r) && duocLuu(r.loai, r.data)) up.push(r);
    for (const k of last.keys()) if (!R.has(k) && duocLuu(k.split('|')[0], JSON.parse(last.get(k)).data, true)) del.push(k);
    if (up.length) ok(await han(c.from('ban_ghi').upsert(up.map(r => Object.assign({}, r, { sua: new Date().toISOString() })))));
    for (const k of del) { const [l, i] = k.split('|'); ok(await han(c.from('ban_ghi').delete().eq('loai', l).eq('id', i))); }
    up.forEach(r => last.set(rk(r.loai, r.id), JSON.stringify(r))); del.forEach(k => last.delete(k));
    if (up.some(r => r.loai === 'noibo'))
      ok(await han(c.rpc('dong_bo_nhan_vien', { ds: (d.settings.nhanvien || []).map(n => String(n.email || '').trim().toLowerCase()).filter(Boolean) })));
    return true;
  }
  /* Lấy báo giá mới nhất từ máy chủ (người khác vừa sửa, vừa cho phép, vừa xin quyền). Đang sửa dở, chưa lưu xong thì không lấy */
  const canon = o => JSON.stringify(o, (k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort((a, b) => a[0] < b[0] ? -1 : 1)) : v);
  async function lamMoiBaoGia(d, id, dangSua) {   // dangSua(): true khi còn thay đổi chưa lưu
    if (!CLOUD || dangSua()) return false;
    try {
      await saveQ.catch(() => {});
      const c = await sb(); let q = c.from('ban_ghi').select('loai,id,stt,data').eq('loai', 'baogia'); if (id) q = q.eq('id', id);
      const rows = ok(await q.order('stt')) || [], co = new Set(rows.map(r => r.id)); let doi = false;
      if (dangSua()) return false;
      rows.forEach(r => {
        const x = d.baogia.find(z => z.id === r.id), k = rk('baogia', r.id), row = { loai: r.loai, id: r.id, stt: r.stt, data: r.data };
        if (!x) { if (last.has(k)) return; d.baogia.push(r.data); sttBG.set(r.id, r.stt); last.set(k, JSON.stringify(row)); doi = true; return; }
        if (canon(x) === canon(r.data)) return;
        Object.keys(x).forEach(z => delete x[z]); Object.assign(x, r.data); sttBG.set(r.id, r.stt);
        last.set(k, JSON.stringify({ loai: r.loai, id: r.id, stt: r.stt, data: x })); doi = true;
      });
      d.baogia.filter(x => (id ? x.id === id : true) && !co.has(x.id) && last.has(rk('baogia', x.id))).forEach(x => {
        d.baogia.splice(d.baogia.indexOf(x), 1); last.delete(rk('baogia', x.id)); doi = true; });
      if (doi) d.baogia.sort((a, b) => (sttBG.get(a.id) || 0) - (sttBG.get(b.id) || 0));
      return doi;
    } catch (e) { console.error(e); return false; }
  }
  let saveQ = Promise.resolve(true);
  /* Báo kết quả mỗi lần lưu cho trang quản trị: t = lúc bấm lưu, mang = true nếu hỏng do mạng */
  const baoLuu = (ok, t, mang) => { try { dispatchEvent(new CustomEvent('hn-luu', { detail: { ok, t, mang } })); } catch (e) {} return ok; };
  function save(d) {
    const t = Date.now();
    if (!CLOUD) {                                // bản thử: tắt mạng thì giả như web thật để xem được thông báo mất mạng
      if (!navigator.onLine) return Promise.resolve(baoLuu(false, t, true));
      return localSave(d).then(k => baoLuu(k, t, false));
    }
    const snap = clone(d);
    saveQ = saveQ.catch(() => {}).then(() => cloudSave(snap)).then(() => baoLuu(true, t, false))
      .catch(e => { console.error('Lưu Supabase lỗi', e); return baoLuu(false, t, loiMang(e)); });
    return saveQ;
  }
  function showErr(msg) {
    try { const b = document.createElement('div'); b.setAttribute('role', 'alert');
      b.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;background:#B42318;color:#fff;padding:12px 14px;border-radius:10px;font:15px/1.4 system-ui,sans-serif';
      b.textContent = msg; document.body.appendChild(b); } catch (e) {}
  }
  async function load(opt) {
    if (!CLOUD) return localLoad();
    try { return await cloudLoad(opt); }
    catch (e) { console.error(e); showErr('Không tải được dữ liệu. Anh/chị kiểm tra mạng rồi tải lại trang.'); throw e; }
  }
  async function cloudPut(blob) {
    const c = await sb(), ext = blob.type === 'image/jpeg' ? 'jpg' : 'webp';
    const p = new Date().toISOString().slice(0, 7) + '/' + uid() + '.' + ext;
    ok(await c.storage.from('anh').upload(p, blob, { contentType: blob.type || 'image/webp', cacheControl: '31536000', upsert: false }));
    return c.storage.from('anh').getPublicUrl(p).data.publicUrl;
  }
  /* Ảnh bị bỏ: chưa xóa ngay, giữ 30 ngày để còn khôi phục được */
  async function cloudDel(r) {
    if (!r || !r.startsWith(PUBP)) return;
    try { const c = await sb(); await c.from('anh_cho_xoa').upsert({ duong: decodeURIComponent(r.slice(PUBP.length)) }); } catch (e) {}
  }
  async function donAnh() {                     // xóa thật ảnh đã bỏ quá 30 ngày (gọi khi chủ mở trang quản trị)
    try {
      const c = await sb(), han = new Date(Date.now() - 30 * 864e5).toISOString();
      const L = (ok(await c.from('anh_cho_xoa').select('duong').lt('luc', han).limit(200)) || []).map(x => x.duong);
      if (!L.length) return 0;
      await c.storage.from('anh').remove(L); ok(await c.from('anh_cho_xoa').delete().in('duong', L)); return L.length;
    } catch (e) { return 0; }
  }
  async function giuAnh(data) {                 // khôi phục: bỏ các ảnh của bản khôi phục khỏi danh sách chờ xóa
    const L = (JSON.stringify(data).match(new RegExp(PUBP.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&') + '[^"]+', 'g')) || []).map(u => decodeURIComponent(u.slice(PUBP.length)));
    if (!L.length) return; const c = await sb(); await c.from('anh_cho_xoa').delete().in('duong', L);
  }
  async function cloudImport(text) {           // nạp file sao lưu của bản thử: đưa ảnh lên kho rồi thay đường dẫn
    const d0 = JSON.parse(text), A = d0.anhdb || {}; delete d0.anhdb; let j = JSON.stringify(d0);
    for (const [id, du] of Object.entries(A)) {
      if (!j.includes('"' + id + '"')) continue;
      const u = await cloudPut(await fetch(du).then(r => r.blob()));
      j = j.split('"' + id + '"').join(JSON.stringify(u));
    }
    const d = migrate(JSON.parse(j)); last = new Map(); await cloudSave(d); return d;
  }
  /* Ghi lượt xem: gọi thẳng hàm ghi_luot_xem (keepalive để vẫn gửi được khi khách đóng trang) */
  function track(body) {
    if (!CLOUD) return trackLocal(body);
    const h = { 'Content-Type': 'application/json', apikey: CF.supabaseAnonKey };
    if (/^eyJ/.test(CF.supabaseAnonKey)) h.Authorization = 'Bearer ' + CF.supabaseAnonKey;
    let goi; try { goi = JSON.parse(body); } catch (e) { return Promise.resolve(false); }
    try { if (goi.session && localStorage.getItem('mnv_noibo')) goi.session.noibo = true; } catch (e) {}   // máy này từng đăng nhập quản trị
    return fetch(SBURL + '/rest/v1/rpc/ghi_luot_xem', { method: 'POST', keepalive: body.length < 60000, headers: h, body: JSON.stringify({ goi }) })
      .then(r => r.ok).catch(() => false);
  }
  async function cloudViews() {
    const c = await sb(), lay = cot => c.from('luot_xem').select(cot);
    let kq = await lay('id,token,phien,sukien,sua,noibo'); if (kq.error) kq = await lay('id,token,phien,sukien,sua');   // chưa chạy mang-noi-bo.sql thì vẫn xem được
    const rows = ok(kq) || [], V = { s: {}, e: {} };
    vLast = new Set(rows.map(r => r.id));
    rows.filter(r => r.phien).sort((a, b) => String(a.phien.started_at || '').localeCompare(String(b.phien.started_at || ''))).forEach(r => {
      const s = r.phien, nb = r.noibo || '', prev = nb ? [] : Object.values(V.s).filter(x => x.token === r.token && !x.noibo).map(x => x.device_code), lastD = prev[prev.length - 1];
      V.s[r.id] = Object.assign({ id: r.id, token: r.token, noibo: nb, visit_no: nb ? 0 : prev.length + 1,   // noibo: 'may' | 'mang' = lượt của nhân viên, không đánh số
        device_code: s.device_code, started_at: s.started_at,
        same_as_prev: lastD ? lastD === s.device_code : null, seen_before: prev.includes(s.device_code) }, sessFields(s, r.sua));
      const E = [], seen = new Set(); (r.sukien || []).forEach(e => { if (e && !seen.has(e.seq)) { seen.add(e.seq); E.push(e); } });
      V.e[r.id] = E.sort((a, b) => a.t - b.t);
    });
    return V;
  }
  async function cloudSaveViews(V) {           // chỉ dùng để xóa lượt xem
    const c = await sb(), gone = [...vLast].filter(id => !V.s[id]);
    if (gone.length) ok(await c.from('luot_xem').delete().in('id', gone));
    gone.forEach(id => vLast.delete(id));
  }
  /* Lịch sử thay đổi 30 ngày (chỉ khi chạy thật) */
  async function lichSu() {
    if (!CLOUD) return null; const c = await sb();
    return ok(await c.from('ban_ghi_cu').select('so,loai,id,stt,data,hanh_dong,ai,luc').order('luc', { ascending: false }).limit(400)) || [];
  }
  /* Người vào quản trị: nhớ máy này và lưu mạng đang dùng, để lượt mở link khách của người trong công ty được đánh dấu riêng */
  let mangLuc = 0;
  function ghiMang() {
    try { localStorage.setItem('mnv_noibo', '1'); } catch (e) {}
    if (!mangLuc) document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - mangLuc > 6e4) ghiMang(); });
    mangLuc = Date.now(); sb().then(c => c.rpc('ghi_mang')).catch(() => {});
  }
  const daVao = kq => { if (kq) ghiMang(); return kq; };
  /* Đăng nhập trang quản trị */
  const auth = {
    async session() { if (!CLOUD) return null; const c = await sb(); return ok(await c.auth.getSession()).session; },
    async signIn(email, password) { const c = await sb(); ok(await c.auth.signInWithPassword({ email, password })); return daVao(ok(await c.rpc('nhan_quyen_chu'))); },
    async allowed() { const c = await sb(); return daVao(ok(await c.rpc('nhan_quyen_chu'))); },
    async signOut() { const c = await sb(); const r = await c.auth.signOut({ scope: 'local' }); if (r && r.error) throw r.error; },   // chỉ thoát máy này, máy khác vẫn dùng
    async daXem(t) { const c = await sb(); return !!ok(await c.rpc('khach_da_xem', { ma: t })); },   // khách đã từng mở bản này chưa
    donAnh, giuAnh,
    async xinQuyen(id) { if (!CLOUD) return; const c = await sb(); ok(await c.rpc('xin_quyen_sua', { bg: id })); },
    async thuNtfy() {                           // gửi thử qua máy chủ Supabase, trả mã kết quả (200 = được) hoặc null nếu chưa rõ
      const c = await sb(), id = ok(await c.rpc('thu_ntfy'));
      for (let k = 0; k < 6; k++) { await new Promise(r => setTimeout(r, 1000)); const sc = ok(await c.rpc('kq_ntfy', { rid: id })); if (sc) return sc; }
      return null;
    },
    async luuHienTai(loai, id) { const c = await sb(); ok(await c.rpc('luu_ban_hien_tai', { l: loai, i: id })); },
    async email() { const s = await auth.session(); return s && s.user ? String(s.user.email || '').toLowerCase() : ''; }
  };

  /* ---------- ảnh ---------- */
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  async function putImage(blob) {
    if (CLOUD) return cloudPut(blob);
    const id = 'db:' + uid();
    mem.img.set(id, blob);
    try { await tx(IMG, 'readwrite', s => s && s.put(blob, id)); } catch (e) {}
    urls.set(id, URL.createObjectURL(blob));
    return id;
  }
  async function delImage(id) {
    if (CLOUD) return cloudDel(id);
    if (!id || !id.startsWith('db:')) return;
    mem.img.delete(id);
    try { await tx(IMG, 'readwrite', s => s && s.delete(id)); } catch (e) {}
  }
  async function resolveImages(d) {
    const refs = new Set();
    d.congtrinh.forEach(p => Object.values(p.gd || {}).forEach(g => (g.anh || []).forEach(a => refs.add(a))));
    d.mau.ds.forEach(m => (m.anh || []).forEach(a => refs.add(a)));
    (d.mau.hangmuc || []).forEach(h => (h.anh || []).forEach(a => refs.add(a)));
    (d.baogia || []).forEach(q => q.ban.forEach(v => { v.hm.forEach(h => (h.anh || []).forEach(a => refs.add(a))); (v.nhom || []).forEach(g => g.banve && refs.add(g.banve)); }));
    if (d.settings.anhbia) refs.add(d.settings.anhbia);
    if (d.settings.anhtoi) refs.add(d.settings.anhtoi);
    for (const r of refs) {
      if (!r.startsWith('db:') || urls.has(r)) continue;
      let b = mem.img.get(r);
      if (!b) { try { b = await tx(IMG, 'readonly', s => s ? s.get(r) : null); } catch (e) {} }
      if (b) urls.set(r, URL.createObjectURL(b));
    }
  }
  const url = r => !r ? '' : r.startsWith('db:') ? (urls.get(r) || '') : r;

  /* Nén ảnh, đóng logo. Trả về Blob webp (hoặc jpeg nếu máy không hỗ trợ webp). */
  let logo = null;
  function loadLogo(src) {
    if (logo) return logo;
    logo = new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
    return logo;
  }
  async function processImage(file, { max = 1600, quality = 0.8, watermark = true, logoSrc = 'logo-white.png' } = {}) {
    const bmp = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(file); });
    const k = Math.min(1, max / Math.max(bmp.naturalWidth, bmp.naturalHeight));
    const w = Math.round(bmp.naturalWidth * k), h = Math.round(bmp.naturalHeight * k);
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d'); x.drawImage(bmp, 0, 0, w, h);
    URL.revokeObjectURL(bmp.src);
    if (watermark) {
      const L = await loadLogo(logoSrc);
      /* Logo mờ 20% ở chính giữa ảnh: khung ảnh cắt bớt mép (ảnh dọc/ngang) vẫn không mất logo */
      if (L) { const lw = Math.max(120, Math.round(Math.min(w, h) * 0.5)), lh = Math.round(lw * L.naturalHeight / L.naturalWidth);
        x.globalAlpha = 0.2; x.drawImage(L, Math.round((w - lw) / 2), Math.round((h - lh) / 2), lw, lh); x.globalAlpha = 1; }
    }
    let b = await new Promise(r => c.toBlob(r, 'image/webp', quality));
    if (!b || b.type !== 'image/webp') b = await new Promise(r => c.toBlob(r, 'image/jpeg', quality));
    return b;
  }

  /* ---------- tiện ích ---------- */
  const slug = s => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ytId = u => { const m = String(u || '').match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/); return m ? m[1] : ''; };

  /* ---------- báo giá ---------- */
  const DVT = { 'md': 'm dài', 'm²': 'm²', 'cái': 'cái', 'bộ': 'bộ', 'm': 'mét', 'm³': 'm³', 'kg': 'kg', 'tấn': 'tấn', 'gói': 'gói', 'lô': 'lô' };
  const TIEUDE = ['Bảng báo giá thi công nội thất', 'Bảng báo giá thi công', 'Bảng dự toán thi công', 'Bảng báo giá chi tiết đơn hàng'];
  function token(n = 10) {
    const a = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789', b = new Uint8Array(n);
    (self.crypto || window.crypto).getRandomValues(b); return [...b].map(x => a[x % a.length]).join('');
  }
  const kinhGui = q => [q.khach.xung, q.khach.ten].filter(Boolean).join(' ');
  const quotePath = (q, v) => (slug(kinhGui(q)) || 'khach').slice(0, 24).replace(/-+$/, '') + '-' + v.no + '-' + v.token;
  function quoteLink(q, v) {
    const P = (window.HN_CONFIG || {}).publicUrl, L = (window.HN_CONFIG || {}).linkBaoGia;
    if (L) return L.replace(/\/?$/, '/') + quotePath(q, v);   // link có xem trước tên khách, ảnh (cong-cu/cloudflare-worker.js)
    if (P) return P.replace(/\/?$/, '/') + (/\.github\.io(\/|$)/.test(P) ? 'bao-gia.html?bg=' : 'bg/') + quotePath(q, v);   // GitHub Pages không có link rút gọn /bg/
    let base = location.href.split('#')[0];
    try { if (window.parent !== window) base = parent.location.href.split('#')[0]; } catch (e) {}
    return base.replace(/(admin|bao-gia)\.html$/, 'index.html') + '#bg/' + quotePath(q, v);
  }
  /* Link nội bộ: nằm cùng chỗ với trang quản trị, chỉ có mã báo giá, không có mã của link khách nên người ngoài không suy ra được */
  const nbPath = (q, v) => (slug(kinhGui(q)) || 'khach').slice(0, 24).replace(/-+$/, '') + '-' + v.no + '-' + q.id;
  function nbLink(q, v) {
    if (!CLOUD) return quoteLink(q, v) + '--nb';
    return new URL('bao-gia.html?nb=' + encodeURIComponent(nbPath(q, v)), location.href).href;
  }
  const tokenFromPath = p => { const m = String(p || '').replace(/--(thu|nb)$/, '').match(/([A-Za-z0-9]{10,})\/?$/); return m ? m[1] : ''; };
  /* Gửi là khóa: v.gui = {luc, ten, chung, mo?}. chung = tên khách, địa chỉ, công trình lúc gửi, để sửa ở bản sau không làm đổi bản đã gửi */
  const chungBG = q => clone({ khach: q.khach || {}, diachi: q.diachi || '', congtrinh: q.congtrinh || '', ftDk: !!q.ftDk, ftFb: !!q.ftFb, ftKy: q.ftKy !== false });
  const khoaGui = v => !!(v.gui && !v.gui.mo);
  const nhuKhach = (q, v) => khoaGui(v) && v.gui.chung ? Object.assign({}, q, v.gui.chung) : q;
  function findByToken(d, t) {
    for (const q of d.baogia || []) for (const v of q.ban) if (v.token === t) return { q, v };
    return null;
  }
  /* Các đoạn hiển thị theo thứ tự hạng mục: mỗi nhóm một đoạn liền, hạng mục không nhóm giữ nguyên chỗ */
  function sections(v) {
    const G = v.nhom || [], by = {}; G.forEach(g => by[g.id] = g);
    const S = [], seen = {};
    v.hm.forEach(h => {
      const g = by[h.nhom] || null, last = S[S.length - 1];
      if (g && seen[g.id]) { seen[g.id].hs.push(h); return; }
      if (!g && last && !last.g) { last.hs.push(h); return; }
      const s = { g, hs: [h] }; S.push(s); if (g) seen[g.id] = s;
    });
    G.forEach((g, i) => { if (seen[g.id]) return; const s = { g, hs: [] }; seen[g.id] = s; let at = -1;
      if (typeof g.sau === 'string') {             // nhóm trống: nằm ngay sau hạng mục g.sau ('' = đầu bảng)
        if (g.sau === '') at = 0; else { const k = S.findIndex(z => z.hs.some(h => h.id === g.sau)); if (k >= 0) at = k + 1; }
      }
      if (at < 0) { at = 0; for (let j = i - 1; j >= 0; j--) { const p = seen[G[j].id]; if (p && S.includes(p)) { at = S.indexOf(p) + 1; break; } } }
      while (S[at] && !S[at].hs.length) at++;
      S.splice(at, 0, s); });
    return S;
  }
  /* Có nhóm thì mọi hạng mục đều thuộc nhóm: dòng lẻ vào nhóm ngay phía trên; dòng lẻ ở đầu bảng vào nhóm đầu tiên bên dưới */
  function fixLoose(v) {
    if (!(v.nhom || []).length) return; const S = sections(v); if (S.every(z => z.g)) return;
    S.forEach((z, k) => { if (z.g) return; let to = null;
      for (let j = k - 1; j >= 0 && !to; j--) if (S[j].g) to = S[j].g;
      for (let j = k + 1; j < S.length && !to; j++) if (S[j].g) to = S[j].g;
      if (to) z.hs.forEach(h => h.nhom = to.id); });
  }
  /* Ảnh dự án đã gắn một hạng mục mẫu mã (onlyPub: chỉ dự án đang hiện trên web) */
  function tagged(D, hmId, onlyPub = true) {
    const out = [];
    (D.congtrinh || []).forEach(p => { if (onlyPub && p.congkhai === false) return; const T = p.tags || {};
      ['tr', 'tk', 'dg', 'xo'].forEach(k => ((p.gd && p.gd[k] && p.gd[k].anh) || []).forEach(ref => { if ((T[ref] || []).includes(hmId)) out.push({ ref, p, k }); })); });
    return out;
  }
  const defPa = h => h.pa.find(p => p.md) || h.pa[0];
  const lineTotal = (h, pa) => Math.round((+h.kl || 0) * ((pa || defPa(h) || {}).gia || 0) ); // số bộ tạm bỏ, chưa nhân
  const versionTotal = v => v.hm.reduce((s, h) => s + lineTotal(h), 0);
  /* Tăng / giảm sau cùng: v.dc = [{id, ten, kieu:'%'|'đ', gt (số dương), giam:true|false}]; % tính trên tổng các hạng mục */
  const adjLines = (v, base) => (v.dc || []).map(d => ({ ...d, amt: Math.round(d.kieu === '%' ? base * (+d.gt || 0) / 100 : (+d.gt || 0)) * (d.giam ? -1 : 1) }));
  const finalTotal = (v, base) => { const b = base == null ? versionTotal(v) : base; return b + adjLines(v, b).reduce((s, x) => s + x.amt, 0); };
  const LOIMO = 'Công ty Nội thất Minova trân trọng gửi đến Quý khách bảng báo giá như sau.';

  /* Lượt xem báo giá (bản demo: lưu trên máy; khi có Supabase sẽ là bảng bg_view_sessions / bg_view_events) */
  const VKEY = 'bgviews';
  async function loadViews() {
    if (CLOUD) return cloudViews();
    let v = null; try { v = await tx(KV, 'readonly', s => s ? s.get(VKEY) : null); } catch (e) {}
    return v || mem.views || { s: {}, e: {} };
  }
  async function saveViews(v) { if (CLOUD) return cloudSaveViews(v); mem.views = clone(v); try { await tx(KV, 'readwrite', s => s && s.put(clone(v), VKEY)); } catch (e) {} }
  const sessFields = (s, beat) => ({ device: s.device, view_mode: s.view_mode, last_beat_at: beat, ended_at: s.ended_at || null, end_note: s.end_note || null,
    active_ms: Math.round(s.active_ms || 0), max_depth: s.max_depth || 0, section_ms: s.section_ms || {}, segments: (s.segments || []).slice(-500),
    final_choices: s.final_choices || null, customer_total: s.customer_total ?? null, base_total: s.base_total ?? null });
  let trackQ = Promise.resolve();
  function trackLocal(body) {           // giống edge function "track": nhận gói từ bao-gia-tracker.js
    trackQ = trackQ.then(async () => {
      try {
        const { token: t, session: s, events = [] } = JSON.parse(body);
        const V = await loadViews(); const old = V.s[s.id];
        const common = sessFields(s, new Date().toISOString());
        if (!old) {
          const prev = Object.values(V.s).filter(x => x.token === t).sort((a, b) => a.started_at.localeCompare(b.started_at)).map(x => x.device_code);
          const last = prev[prev.length - 1];
          V.s[s.id] = Object.assign({ id: s.id, token: t, visit_no: prev.length + 1, device_code: s.device_code, started_at: s.started_at,
            same_as_prev: last ? last === s.device_code : null, seen_before: prev.includes(s.device_code) }, common);
        } else Object.assign(old, common);
        const E = V.e[s.id] = V.e[s.id] || [];
        events.forEach(e => { if (!E.some(x => x.seq === e.seq)) E.push(e); });
        E.sort((a, b) => a.t - b.t);
        await saveViews(V);
      } catch (e) {}
    });
    return trackQ.then(() => true);
  }

  async function exportJSON(d) {
    const out = clone(d); out.anhdb = {};
    for (const [id, u] of urls) {
      const b = await fetch(u).then(r => r.blob());
      out.anhdb[id] = await new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(b); });
    }
    return JSON.stringify(out);
  }
  /* Nạp thêm dự án từ file (kieu: 'them-du-an'): chỉ thêm, không đổi dữ liệu đang có. Dự án đã có (trùng id) thì bỏ qua,
     lưu xong từng dự án nên đứt mạng giữa chừng cứ nạp lại file là làm tiếp phần còn thiếu */
  async function themDuAn(d, goi, bao = () => {}) {
    const gon = t => String(t || '').trim().toLowerCase(), HM = {}, LO = {};
    (goi.hangmuc || []).forEach(h => {
      const co = d.mau.hangmuc.find(x => x.id === h.id) || d.mau.hangmuc.find(x => gon(x.ten) === gon(h.ten));
      if (co) HM[h.id] = co.id; else { d.mau.hangmuc.push({ id: h.id, ten: h.ten }); HM[h.id] = h.id; }
    });
    const T = Object.assign({}, d.settings.loaiThem || {});
    Object.entries(goi.loaiThem || {}).forEach(([k, t]) => { const co = Object.keys(T).find(x => gon(T[x]) === gon(t)); LO[k] = co || k; if (!co) T[k] = t; });
    d.settings.loaiThem = T;
    const moi = goi.congtrinh.filter(p => !d.congtrinh.some(x => x.id === p.id)); let n = 0;
    for (const p0 of moi) {
      const p = clone(p0), refs = [...new Set(Object.values(p.gd).flatMap(g => g.anh))], M = {}, cho = refs.slice(); let k = 0;
      const tho = async () => { while (cho.length) { const r = cho.shift(); M[r] = await putImage(await fetch(goi.anhdb[r]).then(x => x.blob())); bao(n, moi.length, p.ten, ++k, refs.length); } };
      const loi = (await Promise.allSettled([tho(), tho(), tho(), tho()])).find(x => x.status === 'rejected');   // đợi cả 4 luồng dừng hẳn rồi mới báo lỗi
      if (loi) throw loi.reason;
      Object.values(p.gd).forEach(g => { g.anh = g.anh.map(r => M[r]); });
      p.tags = Object.fromEntries(Object.entries(p.tags || {}).map(([r, L]) => [M[r], L.map(i => HM[i] || i)]));
      p.loais = (p.loais || []).map(i => LO[i] || i); p.loai = p.loais[0] || p.loai;
      d.congtrinh.push(p);
      if (await save(d) === false) throw new Error('Không lưu được'); n++;
    }
    return { them: n, bo: goi.congtrinh.length - moi.length };
  }
  async function importJSON(text) {
    if (CLOUD) return cloudImport(text);
    const d = JSON.parse(text);
    for (const [id, du] of Object.entries(d.anhdb || {})) {
      const b = await fetch(du).then(r => r.blob());
      mem.img.set(id, b); try { await tx(IMG, 'readwrite', s => s && s.put(b, id)); } catch (e) {}
    }
    delete d.anhdb; await save(d); return d;
  }

  return { sections, fixLoose, tagged, DVT, TIEUDE, token, kinhGui, quotePath, quoteLink, nbPath, nbLink, chungBG, khoaGui, nhuKhach, tokenFromPath, findByToken, defPa, lineTotal, versionTotal, adjLines, finalTotal, LOIMO, loadViews, saveViews, trackLocal, track, auth, lichSu, lamMoiBaoGia, datQuyenLuu: f => { duocLuu = f; }, cloud: CLOUD, CTY, LOAI, GD, load, save, reset, putImage, delImage, url, processImage, slug, esc, ytId, uid, exportJSON, importJSON, themDuAn, seed: () => clone(SEED) };
})();
