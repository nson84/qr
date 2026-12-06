# Bản đồ chức năng QR Video

Studio và trang xem trước đã có trong [`apps/web`](../apps/web/FEATURE.md). Worker, xuất bản QR và ví token đang ở giai đoạn thiết kế.

## Nền ứng dụng

- `apps/web/index.html` là điểm vào cho studio, danh mục và trình chỉnh sửa. `apps/web/viewer.html` mở bản xem trước cục bộ.
- Studio tải thêm giao diện trình diễn Glossy Crystal Studio và đăng nhập mẫu theo đường dẫn. Các trang mẫu không gọi Worker.
- Studio, trình chỉnh sửa, Showcase, đăng nhập mẫu và trang xem quà dùng chung nền ảnh mèo. Các trường biểu mẫu dùng vật liệu kính. Showcase tự lưu tùy chọn vật liệu và có các nền thử riêng.
- `apps/worker/src/lib.rs` là điểm vào của Rust Worker. Khi có môi trường kiểm thử, xác minh điểm vào của web và trình xem cùng kết nối được tới Worker.

## Galaxy và xem trước

- `apps/web/src/editor/` lưu tên, ảnh và lời chúc. Các mẫu minh họa bằng CSS dùng chung bản vẽ giữa thư viện và bản xem trước. Nhạc và cảnh Three.js nằm trong phần dự kiến.
- Kiểm tra sửa nháp rồi mở lại, xem trước trên điện thoại và hiển thị dự phòng khi cảnh 3D gặp lỗi.

## Xuất bản và xem quà

- `apps/worker/src/gifts/` và `media/` xử lý trạng thái quà, D1 và R2. `apps/web/src/viewer/` mở quà theo link `/g/<mã-quà>`.
- Kiểm tra quét QR, mở quà đúng mã, nhập mật mã, hiển thị hết hạn và phục hồi khi tải tệp bị gián đoạn.

## Tài khoản, ví và gia hạn

- `apps/worker/src/auth/` và `wallet/` xử lý phiên, đơn thanh toán, sổ giao dịch và các thao tác liên quan đến token.
- Kiểm tra gửi lại cùng đơn, số dư khi xử lý đồng thời, đối soát khi mất mạng và hoàn token đúng một lần khi xuất bản thất bại sau khi đã thu.

Thứ tự triển khai dự kiến là khung web và Worker, Galaxy với xem trước, xuất bản thử và quét QR, rồi tài khoản, ví và gia hạn. Khi một module bắt đầu có hành vi, bổ sung `FEATURE.md` trong module và liên kết từ đây.
