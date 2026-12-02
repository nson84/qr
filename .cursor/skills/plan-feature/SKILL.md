---
name: plan-feature
description: Lập phạm vi, phụ thuộc, tiêu chí chấp nhận và thứ tự triển khai cho tính năng QR Video hoặc thay đổi kiến trúc có nhiều phần.
---

# Lập kế hoạch tính năng

1. Đọc yêu cầu, bản đồ chức năng và code có liên quan. Xác định mục tiêu người dùng và đánh dấu rõ giả định.
2. Mô tả luồng chính, quyền, trạng thái lỗi, ảnh hưởng tới dữ liệu cũ và tiêu chí chấp nhận có thể kiểm tra.
3. Chọn cách triển khai đọc được và phù hợp phạm vi. Nêu phụ thuộc giữa giao diện, Worker, dữ liệu và tệp khi có.
4. Chia thành các lát cắt chạy được. Ví dụ, kiểm chứng một món Galaxy đi từ xem trước đến mở bằng QR trước khi nối thanh toán thật.
5. Ghi cách kiểm tra và quyết định còn mở. Khi yêu cầu là lập kế hoạch, kết thúc với plan và tiêu chí xác minh.
