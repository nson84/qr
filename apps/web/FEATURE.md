# Quà Nhỏ Studio

Studio dùng giao diện xanh mint và họa tiết dấu chân theo ảnh tham chiếu. Trang chủ có thao tác nhanh, tìm theo tên mẫu, bộ lọc dịp, danh sách yêu thích và bản nháp. Tùy chọn chuyển động áp dụng cho studio và bản xem trước trên cùng trình duyệt.

Chọn mẫu Galaxy, sinh nhật hoặc thư gửi người thương để nhập tên, lời chúc và ảnh. Nút **Lưu và xem trước** ghi một bản nháp cho mẫu hiện tại vào IndexedDB và mở `viewer.html`. Nút **Mở quà** hiện lời chúc cùng ảnh đã chọn. Dữ liệu thuộc trình duyệt hiện tại.

Chạy `npm run dev` từ gốc workspace để xem giao diện. `npm run build` kiểm tra TypeScript và tạo hai trang trong `dist` của ứng dụng web. Phần phát nhạc, dựng cảnh Three.js, Rust Worker, xuất bản QR và thanh toán thuộc các giai đoạn tiếp theo.
