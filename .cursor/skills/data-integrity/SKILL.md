---
name: data-integrity
description: Thiết kế và xác minh dữ liệu D1/R2, migration, giao dịch token, đồng thời, sao lưu và khôi phục cho QR Video.
---

# Toàn vẹn dữ liệu

1. Xác định dữ liệu nào là nguồn chính thức, thao tác nào chịu trách nhiệm ghi và những điều phải luôn đúng. Ví dụ, gửi lại một đơn xuất bản dẫn tới cùng kết quả và chỉ một lần trừ token.
2. Đặt cạnh nhau các tình huống gửi trùng, hai đơn cùng tranh một số dư và mất kết nối giữa chừng. Dùng thao tác nguyên tử và ràng buộc dữ liệu để giữ nhất quán.
3. Với thao tác kết hợp D1 và R2, lưu trạng thái để có thể tiếp tục, đối soát hoặc dọn tệp sau lỗi. Với hoàn token, ghi lịch sử điều chỉnh gắn với đơn gốc.
4. Tạo migration có thứ tự và thử trên cơ sở dữ liệu tách biệt. Kiểm tra dữ liệu đã có, đường phục hồi phù hợp và việc đọc được dữ liệu sau migration.
5. Thử khôi phục vào môi trường cô lập. Ghi kiểm tra đã chạy, kết quả và phần cần kiểm chứng thêm.
