# Quà Nhỏ Studio

Studio, trình chỉnh sửa và trang xem quà dùng nền chuyển màu pastel, bề mặt kính mờ và viền sáng. Đầu trang Studio có cụm điều khiển kính sáng cạnh banner chọn mẫu trên nền nâu hổ phách tối. Hai vùng xếp dọc khi chiều rộng từ 960 px trở xuống. Điều hướng chuyển sang hàng ngang trên màn hình nhỏ. Trang chủ có thao tác nhanh, tìm theo tên mẫu, bộ lọc dịp, danh sách yêu thích và bản nháp. Tùy chọn chuyển động áp dụng cho studio và bản xem trước trên cùng trình duyệt.

Chọn mẫu Galaxy, sinh nhật hoặc thư gửi người thương để nhập tên, lời chúc và ảnh. Nút **Lưu và xem trước** ghi một bản nháp cho mẫu hiện tại vào IndexedDB và mở `viewer.html`. Nút **Mở quà** hiện lời chúc cùng ảnh đã chọn. Dữ liệu thuộc trình duyệt hiện tại.

Chạy `npm run dev` từ gốc workspace để xem giao diện. `npm run build` kiểm tra TypeScript và tạo hai trang trong `dist` của ứng dụng web. Phần phát nhạc, dựng cảnh Three.js, Rust Worker, xuất bản QR và thanh toán thuộc các giai đoạn tiếp theo.

## Liquid Glass UI Kit

Studio dùng vật liệu kính chung với ánh phản chiếu theo con trỏ. Hai trang tải theo đường dẫn trong điểm vào Studio. `/showcase` trình diễn các điều khiển, dữ liệu mẫu, giao diện sáng và tối cùng thông số vật liệu cập nhật trực tiếp. `/login-demo` mô phỏng đăng nhập, đăng ký và khôi phục mật khẩu. Tùy chọn ghi nhớ chỉ lưu email mẫu trong trình duyệt.

Khúc xạ SVG nằm ở mép panel, trên lớp trang trí riêng. Trang đăng nhập dùng cảnh tĩnh dựng bằng CSS. Hiệu ứng chuyển động tôn trọng tùy chọn giảm chuyển động của trình duyệt. Cảnh WebGL và xác thực thật thuộc phạm vi triển khai sau.

Đã kiểm tra TypeScript, bản build, chế độ tối, hộp thoại, hiện mật khẩu và gửi form mẫu. Studio, showcase và trang đăng nhập không tràn ngang ở viewport 390 px. Chưa đo FPS hoặc kiểm tra đầy đủ độ tương phản theo WCAG AA.
