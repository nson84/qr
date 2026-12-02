---
name: test-engineering
description: Chọn và chạy kiểm thử QR Video theo rủi ro, gồm React/TypeScript, Rust Worker, D1/R2, thanh toán thử nghiệm và luồng quét QR.
---

# Kiểm thử theo rủi ro

1. Chọn kiểm tra theo phần thay đổi. Dùng unit test cho logic thuần, integration test cho giao dịch và quyền, contract test khi đổi dữ liệu qua API, E2E cho luồng người dùng quan trọng.
2. Với lỗi hồi quy, tái lập từ hành vi mong đợi bằng fixture phù hợp. Kiểm tra chính logic bị lỗi và giữ nguyên các assertion liên quan khi sửa.
3. Với ví và xuất bản, gồm các trường hợp nhận trùng xác nhận thanh toán, hai đơn cùng lúc, gửi lại sau mất mạng, và lỗi giữa cập nhật D1 với tải tệp R2.
4. Với trình xem, thử QR, mật mã, hết hạn, tải mạng chậm và lỗi khởi tạo đồ họa. Dùng dữ liệu thử ở môi trường cục bộ hoặc tách biệt.
5. Ghi lệnh, kết quả và phần còn thiếu. Chọn công cụ đã cấu hình trong dự án hoặc ghi rõ kiểm thử thủ công đã thực hiện.
