# Quà Nhỏ Studio

Studio, trình chỉnh sửa và trang xem quà dùng hệ vật liệu Glossy Crystal Studio. Studio có nền trắng sữa và xanh băng với các dải kính SVG cố định, header và sidebar kính bóng, hero có cụm kính QR nhiều lớp, nút chính Glacier Blue, tìm kiếm và bộ lọc ở thư viện. Các ảnh mẫu dùng sắc xanh đêm, champagne và hồng trầm. Thư viện, bản nháp, yêu thích và tùy chọn hiển thị dùng chung header và sidebar của Studio. Chỉ vùng nội dung cuộn dọc, kể cả khi chỉnh mẫu. Header và sidebar đứng yên. Sidebar đánh dấu một mục hiện hành, ví dụ chỉ Bản nháp được tô sáng khi xem danh sách bản nháp. Studio dùng hết chiều ngang cửa sổ. Trên 900 px, có thể kéo mép sidebar hoặc dùng phím mũi tên khi tay kéo được chọn để đổi độ rộng. Từ 900 px trở xuống, sidebar chuyển thành hàng ngang. Nút toàn màn hình có trên các màn rộng hơn 450 px khi trình duyệt hỗ trợ. Vùng nội dung có khoảng đệm tối thiểu 24 px với các thanh điều hướng trên desktop và 16 px khi sidebar chuyển thành hàng ngang. Khoảng đệm phía trên nằm ngoài vùng cuộn và luôn nhìn thấy. Khi bấm Dùng mẫu hoặc Mở bản nháp, vùng nội dung mở đúng mẫu cùng bảng chỉnh sửa. Tên, lời chúc và ảnh cập nhật trực tiếp trên mẫu. Màn hình nhỏ xếp bản xem mẫu phía trên biểu mẫu.

Chọn mẫu Galaxy, sinh nhật hoặc thư gửi người thương để nhập tên, lời chúc và ảnh. Nút **Lưu và xem trước** ghi một bản nháp cho mẫu hiện tại vào IndexedDB và mở `viewer.html`. Nút **Mở quà** hiện lời chúc cùng ảnh đã chọn. Dữ liệu thuộc trình duyệt hiện tại.

Chạy `npm run dev` từ gốc workspace để xem giao diện. `npm run build` kiểm tra TypeScript và tạo hai trang trong `dist` của ứng dụng web. Phần phát nhạc, dựng cảnh Three.js, Rust Worker, xuất bản QR và thanh toán thuộc các giai đoạn tiếp theo.

## Glossy Crystal Studio

Studio dùng vật liệu kính chung với ánh phản chiếu theo con trỏ. Hai trang tải theo đường dẫn trong điểm vào Studio. `/showcase` trình diễn các điều khiển, dữ liệu mẫu, năm nền thử, mười sắc kính và một mẫu kính mờ cùng thông số vật liệu cập nhật trực tiếp. `/login-demo` mô phỏng đăng nhập, đăng ký và khôi phục mật khẩu. Tùy chọn ghi nhớ chỉ lưu email mẫu trong trình duyệt.

Mép panel có mặt nạ CSS và một lớp phản xạ trang trí dịch chuyển theo thông số. Hiệu ứng mô phỏng ánh sáng ở mép kính. SVG dựng hình khối nền và vật thể QR. Trang đăng nhập dùng cảnh tĩnh dựng bằng CSS. Hiệu ứng chuyển động tôn trọng tùy chọn giảm chuyển động của trình duyệt. Cảnh WebGL và xác thực thật thuộc phạm vi triển khai sau.

Đã chạy npm run check và npm run build. Studio không tràn ngang ở 320, 390, 768, 1024, 1366, 1440 và 1920 px. Đã thử kéo sidebar, điều hướng bàn phím, tìm và lọc mẫu, yêu thích, lưu và mở lại bản nháp, mở quà và năm nền Showcase. Không thấy lỗi console trong các luồng trên. Trình duyệt nhúng từ chối yêu cầu toàn màn hình và giao diện hiển thị phản hồi lỗi. Chưa đo FPS, chi phí GPU hoặc độ tương phản trên mọi nền.
