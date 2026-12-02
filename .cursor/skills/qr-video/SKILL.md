---
name: qr-video
description: Áp dụng kiến trúc và quy tắc nghiệp vụ QR Video. Dùng khi làm trình chỉnh sửa, mẫu Three.js, trang xem quà, xuất bản, truy cập, gia hạn, thanh toán hoặc ví token.
---

# QR Video

## Đặt code đúng chỗ

- `apps/web/src/site/` chứa danh mục, điều hướng và tài khoản. `editor/` quản lý nháp IndexedDB. `viewer/` tải cấu hình và điều phối trải nghiệm của người nhận. `templates/galaxy/` cung cấp cảnh dùng chung cho xem trước và xem quà.
- `apps/worker/src/` chứa API Rust. Tách theo `gifts`, `media`, `auth` và `wallet` khi hành vi xuất hiện. Migration D1 nằm trong `apps/worker/migrations/`.
- Đọc yêu cầu và trạng thái từng chức năng trong `docs/requirements.md` và `docs/feature.md` ở gốc dự án.

## Giữ đúng luồng sản phẩm

1. Khách chọn mẫu, thêm ảnh, nhạc và lời chúc, rồi xem trước. Giữ tệp nháp trên thiết bị đến bước xuất bản.
2. Worker xác định phiên, quyền, giá và trạng thái thanh toán khi xuất bản. Cùng một mã đơn phải nhận lại kết quả nhất quán khi gửi lại. QR dẫn đến `/g/<mã-quà>`.
3. Worker kiểm tra hạn và mật mã nếu đã bật trước khi trả cấu hình và quyền lấy tệp. Trình xem chỉ tải bộ hiệu ứng của mẫu hiện tại.
4. Dùng chất lượng đồ họa phù hợp với thiết bị. Giữ ảnh và lời chúc ở chế độ dự phòng. Khi thay đổi hiệu ứng, kiểm tra trên màn hình hẹp và kiểm tra phần đã tải của trình xem.

Giá, thời gian lưu sau hết hạn và định dạng tải bản lưu theo các quyết định ghi trong yêu cầu sản phẩm.
