// Shared Product Database for KONO Website
const products = [
  {
    id: 1,
    title: 'Cửa Thăm Hộp Kỹ Thuật Thạch Cao KONO AP1',
    category: 'cua-tham-hop-ky-thuat',
    categoryName: 'Cửa thăm hộp kỹ thuật',
    material: 'nhom-dinh-hinh',
    materialName: 'Nhôm định hình cao cấp',
    image: 'assets/images/prod1.jpg',
    specs: [
      'Khung nhôm định hình dày 1.2mm vững chắc',
      'Bề mặt ốp thạch cao chống ẩm cao cấp',
      'Chốt nhấn cơ khí Push-to-Open mở rộng 120 độ',
      'Khả năng tàng hình phẳng mặt hoàn hảo sau bả sơn'
    ],
    dimensions: ['300x300mm', '400x400mm', '500x500mm', '600x600mm'],
    description: 'Cửa thăm hộp kỹ thuật thạch cao KONO AP1 là giải pháp tối ưu hàng đầu giúp che giấu toàn bộ các tủ điện phụ, đầu thu cáp, đường ống kỹ thuật âm tường. Nhờ thiết kế khung nhôm âm bả sơn phẳng mịn, cửa tàng hình hoàn hảo trong không gian phòng khách, phòng ngủ căn hộ hạng sang, mang lại vẻ đẹp thẩm mỹ liền mạch không tì vết.',
    price: 'Liên hệ',
    badge: 'Bán chạy',
    badgeClass: 'hot-kono-new'
  },
  {
    id: 2,
    title: 'Nắp Che Van Nước Inox 304 KONO VC2',
    category: 'nap-che-van-nuoc',
    categoryName: 'Nắp che van nước',
    material: 'inox',
    materialName: 'Thép không gỉ (Inox 304)',
    image: 'assets/images/prod2.jpg',
    specs: [
      'Chất liệu thép không gỉ Inox 304 nguyên bản',
      'Bề mặt xước mờ (Brushed Finishes) sang trọng',
      'Độ dày viền nhô siêu mỏng chưa đầy 2mm',
      'Chốt nhấn lò xo đóng mở nhanh chóng, nhẹ nhàng'
    ],
    dimensions: ['150x150mm', '200x200mm', '250x250mm'],
    description: 'Nắp che van nước KONO VC2 được nghiên cứu thiết kế chuyên sâu dành cho các điểm van khóa nước âm tường trong nhà tắm, khu vệ sinh. Chất liệu Inox 304 cao cấp xước mờ không chỉ chống gỉ sét tuyệt đối trong môi trường độ ẩm cao mà còn tạo sự đồng bộ hoàn hảo với các thiết bị vệ sinh cao cấp.',
    price: 'Liên hệ',
    badge: 'Mới',
    badgeClass: 'new-kono-new'
  },
  {
    id: 3,
    title: 'Cửa Thăm Trần Thạch Cao KONO CH3',
    category: 'cua-tham-tran',
    categoryName: 'Cửa thăm trần',
    material: 'nhom-dinh-hinh',
    materialName: 'Nhôm định hình cao cấp',
    image: 'assets/images/prod3.jpg',
    specs: [
      'Khung nhôm định hình âm trần mạ Anode',
      'Tấm thạch cao tháo rời, dễ thi công lắp đặt',
      'Tích hợp chốt dây xích an toàn chống rơi tự do',
      'Khớp nối chỉ viền siêu nhỏ đem lại thẩm mỹ cao'
    ],
    dimensions: ['450x450mm', '600x600mm'],
    description: 'Cửa thăm trần thạch cao KONO CH3 giúp kỹ sư và chủ nhà tiếp cận nhanh chóng hệ thống điện trần, máy lạnh âm trần ống gió hoặc quạt hút mùi để sửa chữa một cách an toàn. Cửa được trang bị xích bảo vệ thông minh, ngăn ngừa nguy cơ tấm thạch cao rơi trúng người trong lúc thao tác.',
    price: 'Liên hệ',
    badge: 'Phổ biến',
    badgeClass: ''
  },
  {
    id: 4,
    title: 'Cửa Kỹ Thuật Tủ Điện KONO EP4',
    category: 'cua-ky-thuat-tu-dien',
    categoryName: 'Cửa kỹ thuật tủ điện',
    material: 'thep-son-tinh-dien',
    materialName: 'Thép sơn tĩnh điện',
    image: 'assets/images/prod4.jpg',
    specs: [
      'Thép cacbon cao cấp dày 1.5mm sơn tĩnh điện',
      'Cơ chế bản lề âm cho phép góc mở rộng 120 độ',
      'Khóa tròn xoay chìm tiện ích, đóng mở an toàn',
      'Khung viền ôm khít, che giấu lỗi mép cắt tường'
    ],
    dimensions: ['400x600mm', '500x700mm', '600x800mm'],
    description: 'Cửa kỹ thuật tủ điện KONO EP4 là dòng nắp đậy chuyên dụng cho các hộp điều khiển trung tâm, tủ điện tổng âm tường căn hộ. Lớp phủ sơn tĩnh điện trắng sữa bền màu chống xước, đi kèm hệ khóa cơ khí chìm tối giản giúp loại bỏ hoàn toàn cảm giác thô cứng của các tủ điện kim loại truyền thống.',
    price: 'Liên hệ',
    badge: 'Mới',
    badgeClass: 'new-kono-new'
  },
  {
    id: 5,
    title: 'Cửa Thăm Hộp Kỹ Thuật Inox 304 KONO AP5',
    category: 'cua-tham-hop-ky-thuat',
    categoryName: 'Cửa thăm hộp kỹ thuật',
    material: 'inox',
    materialName: 'Thép không gỉ (Inox 304)',
    image: 'assets/images/prod1.jpg',
    specs: [
      'Chất liệu hợp kim Inox 304 chống rỉ sét ăn mòn tuyệt đối',
      'Khung viền dày 1.5mm chịu lực tải trọng cao',
      'Khóa nhấn chìm Push-to-Open mở góc rộng 120 độ',
      'Thiết kế thẩm mỹ chuyên dùng cho môi trường ẩm ướt'
    ],
    dimensions: ['300x300mm', '400x400mm', '500x500mm', '600x600mm'],
    description: 'Cửa thăm hộp kỹ thuật Inox 304 KONO AP5 là giải pháp tối ưu cho những môi trường chịu độ ẩm cao như nhà tắm, nhà vệ sinh hoặc các công trình biển. Khung hợp kim Inox 304 cứng cáp kết hợp với chốt nhấn lò xo thông minh đảm bảo độ bền tối đa và tính thẩm mỹ tuyệt đối.',
    price: 'Liên hệ',
    badge: 'Mới',
    badgeClass: 'new-kono-new'
  }
];
