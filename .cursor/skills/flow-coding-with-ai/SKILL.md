---
name: flow-coding-with-ai
description: Tổ chức phát triển QR Video theo bốn giai đoạn, từ tài liệu và khung chạy được đến tính năng và hoàn thiện. Dùng khi dựng nền hoặc lên thứ tự triển khai.
---

# Quy trình phát triển

1. **Chuẩn bị.** Đọc `AGENTS.md`, `docs/feature.md` và `docs/requirements.md` ở gốc dự án. Ghi quyết định về hành vi và các phụ thuộc cần chốt trước khi đổi code.
2. **Dựng nền.** Kiểm chứng một điểm vào web, một điểm vào trình xem và một route Worker. Thêm kết nối D1/R2 cục bộ khi luồng đầu tiên cần chúng.
3. **Làm từng chức năng.** Hoàn thành một luồng có thể kiểm tra từ giao diện tới dữ liệu. Chốt hợp đồng API với màn hình dùng nó. Kiểm tra hành vi và cập nhật tài liệu trước khi chuyển sang chức năng kế tiếp.
4. **Hoàn thiện.** Chạy kiểm tra hồi quy phù hợp, rà quyền truy cập và hiệu năng trên điện thoại, rồi kiểm tra bản build đích.

Với thay đổi chỉ ở frontend, tập trung vào trạng thái tải, lỗi và trải nghiệm thao tác. Với thay đổi chỉ ở Worker, tập trung vào hợp đồng API, quyền, migration và trạng thái sau khi gửi lại yêu cầu.
