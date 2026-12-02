# Yêu cầu sản phẩm QR Video

Tài liệu này ghi thiết kế đích. Workspace đã có giao diện studio, bản nháp và bản xem trước cục bộ. Xem [bản đồ chức năng](feature.md) để biết phạm vi đã triển khai.

## Kiến trúc đã thống nhất

- Một website. React, TypeScript và Vite phục vụ danh mục và trình chỉnh sửa. Điểm vào riêng dành cho trang xem quà.
- Rust trên Cloudflare Workers chịu trách nhiệm về quyền truy cập, tài khoản, xuất bản và giao dịch. D1 lưu dữ liệu nghiệp vụ. R2 lưu ảnh, nhạc và tệp của quà.
- Galaxy là mẫu đầu tiên, dùng Three.js cho cảnh tương tác. Sinh nhật và Giáng sinh được bổ sung sau. Trang xem tải cảnh đầu và tài nguyên thiết yếu trước, có chế độ giữ ảnh và lời chúc khi đồ họa không khởi tạo.

## Luồng người dùng

- Người tạo chọn mẫu, thêm ảnh, nhạc và lời chúc, rồi xem trước. Nháp tự lưu bằng IndexedDB. Khi xuất bản, hệ thống tải tệp cần dùng lên R2.
- Người tạo xuất bản bằng token và nhận link cùng mã QR. Người nhận quét mã để mở quà. Quà có thể dùng mật mã và dự kiến có hiệu lực 20 ngày kể từ khi xuất bản, với tùy chọn gia hạn.
- Khi kết nối gián đoạn, khách có thể tra cứu đơn cũ. Worker dùng giá và số dư chính thức. Xác nhận thanh toán lặp chỉ cộng token một lần. Cùng đơn xuất bản hoặc gia hạn chỉ được trừ một lần. Khi xuất bản thất bại sau khi thu token, giao dịch hoàn được gắn với đơn gốc.
- Kiểm tra quyền xem và hết hạn khi truy cập quà hoặc cấp quyền lấy tệp riêng tư. Chính sách lưu lịch sử giao dịch được quản lý riêng với thời hạn quà.

## Quyết định còn mở

- Mức đề xuất để lập kế hoạch là 1.000 token cho QR cơ bản và 1.500 token cho QR nghệ thuật. Mức nạp đang tính là 10.000 đồng cho 10.000 token. Google và payOS là các phương án dự kiến.
- Cần chốt giá và thời lượng mỗi lần gia hạn, thời gian giữ tệp sau hết hạn và định dạng bản tải để lưu kỷ niệm.
