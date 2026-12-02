import { useHostTheme, useState } from 'cursor/canvas';

const examples = [
  {
    name: 'Pháo hoa', engine: 'Canvas 2D', url: 'https://panbap.github.io/Fireworks/',
    flow: ['Tên lửa bay lên', 'Tách thành hạt', 'Tia sáng rơi và mờ'],
    detail: 'Hai canvas chồng nhau. Lớp vệt giữ một phần hình ở khung trước. Trọng lực và lực cản thay đổi đường đi của hạt. Kiểu nổ, kích thước và chất lượng có thể điều chỉnh.',
  },
  {
    name: 'Sinh nhật', engine: 'HTML + GSAP', url: 'https://panbap.github.io/Sinhnhat/',
    flow: ['Chọn phát nhạc', 'Hiện chữ theo nhịp', 'Bóng bay, ảnh và lời chúc'],
    detail: 'JavaScript tách chữ thành các span. Timeline của GSAP điều khiển thời điểm, chuyển động và độ trễ của các nhóm phần tử. Nút phát lại khởi động lại timeline.',
  },
  {
    name: 'Giáng sinh', engine: 'HTML + CSS + GIF', url: 'https://panbap.github.io/merrychristmas/',
    flow: ['Tuyết chạy bằng CSS', 'Chạm để phát nhạc', 'Mở thiệp từ phong thư'],
    detail: 'CSS đặt vị trí và điều khiển các phần tử tuyết với keyframe fall. Trang ghép cây thông, GIF và một thiệp mở bằng nút phong thư. Nhạc MP3 bắt đầu khi có thao tác bấm.',
  },
  {
    name: 'Galaxy và Myheart', engine: 'Trang tạo quà có bước xác minh', url: 'https://devpan.pages.dev/inputs/galaxy.html',
    flow: ['Chọn mẫu', 'Mở trang nhập nội dung', 'Xác minh trước phần được bảo vệ'],
    detail: 'Galaxy được mô tả là ảnh xoay quanh tinh cầu. Myheart là lời nhắn từ trái tim. Trang nhập tải LZ-String và có nén văn bản theo từ điển. Chưa xác nhận công nghệ dựng cảnh của hai mẫu.',
  },
];

export default function DevpanEffects() {
  const theme = useHostTheme();
  const [selection, setSelection] = useState(0);
  const example = examples[selection];

  return (
    <main style={{ maxWidth: 960, margin: '0 auto', padding: 24, color: theme.text.primary, background: theme.bg.editor, lineHeight: 1.55 }}>
      <header>
        <h1 style={{ fontSize: 24, margin: 0 }}>LoveLy · Cách website dựng hiệu ứng</h1>
        <p style={{ color: theme.text.secondary }}>Danh mục có 99 mục. Trong đó 19 mục có liên kết mở trực tiếp trong dữ liệu công khai.</p>
      </header>
      <section style={{ borderTop: `1px solid ${theme.stroke.secondary}`, padding: '12px 0' }}>
        <h2 style={{ fontSize: 18 }}>Luồng từ danh mục đến mẫu</h2>
        <p>HTML tải mã giao diện → JavaScript giải mã danh mục Base64 → lọc và phân trang trên trình duyệt → mở trang mẫu.</p>
        <p>Danh sách thông thường hiển thị 8 mục mỗi trang. Khi nhập từ khóa, giao diện tìm theo tên trong cả nhóm Web và nhóm App, Game, Tool.</p>
        <a style={{ color: theme.accent.primary }} href="https://devpan.pages.dev/assets/pz.json">Dữ liệu danh mục công khai</a>
      </section>
      <section style={{ borderTop: `1px solid ${theme.stroke.secondary}`, padding: '12px 0' }}>
        <h2 style={{ fontSize: 18 }}>Kết quả phân tích bằng REA 7.0.0</h2>
        <p>REA đọc cấu trúc của 6 tệp JavaScript, sau đó phân tích sâu hơn 3 tệp của trang chủ, Sinh nhật và Pháo hoa. Ba tệp này được phân tích không có lỗi cú pháp. Kết quả đọc mã xác nhận luồng danh mục và các bộ hiệu ứng công khai. Công nghệ dựng Galaxy, Myheart và luồng xuất bản quà vẫn chưa được xác nhận.</p>
      </section>
      <section style={{ borderTop: `1px solid ${theme.stroke.secondary}`, padding: '12px 0' }}>
        <h2 style={{ fontSize: 18 }}>Chọn hiệu ứng để xem cách hoạt động</h2>
        <div aria-label="Mẫu hiệu ứng" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {examples.map(({ name }, index) => (
            <button key={name} type="button" aria-pressed={selection === index} onClick={() => setSelection(index)} style={{ padding: '6px 10px', borderRadius: 6, border: `1px solid ${theme.stroke.secondary}`, background: selection === index ? theme.accent.primary : theme.bg.elevated, color: selection === index ? theme.text.onAccent : theme.text.primary }}>
              {name}
            </button>
          ))}
        </div>
        <section aria-live="polite" style={{ marginTop: 16, background: theme.bg.elevated, padding: 14, borderRadius: 6 }}>
          <h3 style={{ fontSize: 16, marginTop: 0 }}>{example.engine}</h3>
          <p>{example.flow.join(' → ')}</p>
          <p>{example.detail}</p>
          <a style={{ color: theme.accent.primary }} href={example.url}>Trang mẫu</a>
        </section>
      </section>
      <section style={{ borderTop: `1px solid ${theme.stroke.secondary}`, padding: '12px 0' }}>
        <h2 style={{ fontSize: 18 }}>Áp dụng cho dự án QR video</h2>
        <p>Giữ trang người nhận nhẹ bằng cách chỉ tải bộ hiển thị của mẫu đã xuất bản. Dùng Three.js khi cần camera và chiều sâu, Canvas 2D cho hiệu ứng hạt phẳng, GSAP hoặc CSS cho trình tự chữ và thiệp. Rust quản lý link, quyền xem và thời hạn.</p>
      </section>
    </main>
  );
}
