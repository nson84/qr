# Quy tắc làm việc với QR Video

- Trước khi sửa code, đọc [bản đồ chức năng](docs/feature.md), [yêu cầu sản phẩm](docs/requirements.md) và `FEATURE.md` của module liên quan nếu đã có. Đối chiếu code hiện tại để biết phần nào đã chạy.
- Giữ một website với hai điểm vào frontend. `apps/web` dùng React, TypeScript và Vite. Trang xem quà tải riêng hiệu ứng theo mẫu. `apps/worker` dùng Rust trên Cloudflare Workers, với D1 cho dữ liệu nghiệp vụ và R2 cho tệp.
- Khi sửa hành vi, route, quyền, API hoặc dữ liệu, cập nhật tài liệu liên quan cùng thay đổi. Ghi rõ phần đã triển khai, kết quả kiểm tra và phần còn dự kiến. Tạo `FEATURE.md` khi module có hành vi cần mô tả.
- Giữ giao diện tiếng Việt rõ ràng và hỗ trợ màn hình nhỏ. Đọc quy tắc có phạm vi dưới đây khi làm đúng loại thay đổi, kể cả khi công cụ chưa tự nạp `.mdc`.

## Quy tắc theo phạm vi

- Tài liệu và chức năng: [đồng bộ tài liệu](.cursor/rules/read-feature-md.mdc).
- Worker, migration và lưu trữ: [D1 và R2](.cursor/rules/cloudflare-data-workflow.mdc).
- Frontend: [bố cục](.cursor/rules/ui-page-layout.mdc), [biểu mẫu](.cursor/rules/ui-form-spacing.mdc), [bảng](.cursor/rules/ui-table-alignment.mdc), [chữ giao diện](.cursor/rules/vietnamese-ui-copy.mdc).

## Skill dự án

- [qr-video](.cursor/skills/qr-video/SKILL.md) cho kiến trúc, trình xem quà, xuất bản và ví token.
- [flow-coding-with-ai](.cursor/skills/flow-coding-with-ai/SKILL.md) và [plan-feature](.cursor/skills/plan-feature/SKILL.md) cho lập kế hoạch, dựng nền và triển khai theo chức năng.
- [data-integrity](.cursor/skills/data-integrity/SKILL.md) và [test-engineering](.cursor/skills/test-engineering/SKILL.md) cho migration, giao dịch và xác minh hành vi.
- [vietnamese-ui-copy](.cursor/skills/vietnamese-ui-copy/SKILL.md) cho nội dung người dùng đọc.
