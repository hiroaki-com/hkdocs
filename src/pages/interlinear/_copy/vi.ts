import type { Copy } from '.';

const copy: Copy = {
  title: 'Interlinear - Dịch trang web song ngữ cho Safari trên iPhone và iPad',
  description:
    'Hai ngôn ngữ trên một trang. Interlinear là tiện ích mở rộng Safari cho iPhone và iPad, dịch trang web và hiển thị bản dịch ngay bên cạnh bản gốc, giữa mọi cặp trong 16 ngôn ngữ. Đọc với bốn cách hiển thị và nghe bản gốc. Việc dịch diễn ra trên thiết bị, và nội dung trang không bao giờ được gửi đi.',
  badge: 'Tải về trên App Store',
  nav: { views: 'Cách hiển thị', pricing: 'Giá', support: 'Hỗ trợ', lang: 'Ngôn ngữ' },
  headline: ['Hai ngôn ngữ', 'trên một trang.'],
  tagline: ['Mọi cặp trong 16 ngôn ngữ,', 'dịch ngay trên thiết bị.'],
  what: 'Tiện ích mở rộng Safari cho iPhone và iPad',
  free: 'Tải về miễn phí. Có mua hàng trong ứng dụng.',
  video: { open: 'Xem video', note: '50 giây, không có tiếng, bằng tiếng Anh', label: 'Video giới thiệu Interlinear', close: 'Đóng' },
  qr: { alt: 'Mã QR của Interlinear trên App Store', text: ['Quét bằng camera của iPhone hoặc iPad', 'để mở App Store'] },
  views: {
    title: 'Bốn cách để đọc.',
    text: ['Bản gốc vẫn ở đó,', 'bản dịch nằm ngay bên cạnh.'],
    label: 'Ví dụ về bốn cách hiển thị',
    alt: (view, pair) => `Safari trên iPhone với “${view}” được chọn trong menu và một trang đã dịch (${pair})`,
    items: [
      { name: 'Dòng', desc: 'Bản dịch của mỗi dòng ngay bên dưới', pair: 'Tiếng Đức → tiếng Việt' },
      { name: 'Từ', desc: 'Bản dịch nhỏ phía trên các từ', pair: 'Tiếng Anh → tiếng Việt' },
      { name: 'Đoạn', desc: 'Bản dịch sau mỗi đoạn', pair: 'Tiếng Nhật → tiếng Việt' },
      { name: 'Cả bài', desc: 'Đang vội? Chỉ đọc bản dịch', pair: 'Tiếng Pháp → tiếng Việt' },
    ],
  },
  voice: {
    title: 'Nghe bản gốc.',
    text: 'Chọn một đoạn văn bản rồi chạm vào loa để nghe bằng giọng đọc của thiết bị. Từ đang được đọc sẽ được tô sáng.',
    alt: 'Một đoạn tiếng Anh kèm bản dịch tiếng Việt: từ tiếng Anh đang được đọc và bản dịch của từ đó lần lượt được tô sáng',
  },
  safe: {
    title: ['Riêng tư', 'ngay từ thiết kế.'],
    text: 'Việc dịch diễn ra trên iPhone hoặc iPad của bạn. Nội dung bạn đọc và bản dịch không bao giờ được gửi cho nhà phát triển hay bất kỳ ai, và không được lưu lại. Để cải thiện, ứng dụng gửi thống kê sử dụng không nhận dạng bạn và báo cáo sự cố. Bạn có thể tắt thống kê bất cứ lúc nào.',
    items: [
      { title: ['Không cần', 'tài khoản'], desc: ['Không đăng ký,', 'không đăng nhập'] },
      { title: ['Không', 'quảng cáo'], desc: ['Cả trong ứng dụng', 'lẫn tiện ích mở rộng'] },
      { title: ['Không gửi', 'nội dung trang'], desc: ['Dịch hoàn toàn', 'trên thiết bị'] },
      { title: ['Dịch không dùng', 'AI tạo sinh'], desc: ['Dùng tính năng dịch', 'có sẵn của Apple'] },
    ],
  },
  pricing: {
    title: 'Giá',
    plans: [
      { name: 'Miễn phí', terms: ['7 ngày đầu không giới hạn', 'Sau đó 1 trang mỗi ngày'] },
      { name: 'Pro hằng tháng', terms: ['Không giới hạn số trang', 'Gia hạn mỗi tháng'] },
      { name: 'Pro hằng năm', terms: ['Không giới hạn số trang', 'Gia hạn mỗi năm'] },
      { name: 'Pro trọn đời', terms: ['Không giới hạn số trang', 'Thanh toán một lần'] },
    ],
    maker: ['Interlinear được làm bởi', 'một nhà phát triển độc lập ở Nhật Bản.', 'Ứng dụng không có quảng cáo', 'và được duy trì nhờ Pro.'],
    terms: [
      '7 ngày bắt đầu từ trang đầu tiên bạn dịch. Bạn sẽ không bị tính phí trừ khi chọn một gói.',
      'Mọi gói đều có cùng cách hiển thị và thao tác. Pro bỏ giới hạn số trang và thêm biểu tượng ứng dụng viền vàng.',
      'Gói hằng tháng và hằng năm tự động gia hạn cho đến khi bạn hủy. Để hủy, hãy mở Cài đặt trên iPhone hoặc iPad, chạm vào tên của bạn, rồi chạm vào Đăng ký. Mua gói trọn đời không hủy gói đăng ký hiện có.',
      'Giá thay đổi theo quốc gia hoặc vùng. Hãy kiểm tra giá trên App Store trước khi mua.',
    ],
  },
  footer: {
    requires: 'Dùng được trong Safari trên iPhone (iOS 26.4 trở lên) và iPad (iPadOS 26.4 trở lên)',
    label: 'Trang liên quan',
    privacy: 'Chính sách quyền riêng tư (tiếng Anh)',
    history: 'Lịch sử phiên bản',
    notes: [
      'Ngôn ngữ: Anh, Nhật, Hàn, Trung (Giản thể), Trung (Phồn thể), Tây Ban Nha, Bồ Đào Nha (Brazil), Pháp, Đức, Ý, Nga, Thổ Nhĩ Kỳ, Ba Lan, Việt, Indonesia và Thái. Cách hiển thị “Từ” dùng được với một số cặp ngôn ngữ. Ứng dụng không có ở Trung Quốc đại lục.',
      'Các trang trong hình là ví dụ được viết cho trang web này. Bản dịch là kết quả thực tế của Interlinear. Màu vàng nhạt phía sau bản dịch và màu trong ví dụ đọc to được thêm vào để dễ nhìn hơn.',
      'Apple, iPhone, iPad, Safari và App Store là các nhãn hiệu của Apple Inc.',
    ],
  },
};
export default copy;
