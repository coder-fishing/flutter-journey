# Thiết kế Flutter Journey

Yêu cầu chức năng, danh sách bài học và tiêu chí nội dung nằm trong `prompts/build-application.prompt.md`. Ứng dụng dùng repo Next.js hiện tại và pnpm.

## Giao diện và điều hướng

Dashboard dùng nền #F4F6FA, thẻ trắng, phần tổng quan #10254D, hành động #2563EB và trạng thái hoàn thành #0D8D67. Giao diện có theme sáng và tối, sidebar cố định trên desktop và menu thu gọn trên mobile. Header chứa tìm kiếm bài học, trạng thái lưu và nút đổi theme. Sidebar hiển thị tám chặng, chặng hiện tại và số bài đã hoàn thành. Các trang chính là `/roadmap`, `/learn/[lessonId]`, `/notes` và `/settings`. Trang gốc chuyển tới roadmap.

## Giáo trình và tiến độ

Server Components đọc nội dung Markdown có cấu trúc, xác định đường dẫn bài học và tô màu cú pháp với Shiki. Tám chặng có lần lượt 10, 7, 6, 9, 9, 8, 6 và 8 bài. ID bài học là slug cố định. Mỗi bài có giải thích cơ chế bằng tiếng Việt, mã nguồn, kỳ vọng khi chạy, ứng dụng thực tế, lỗi thường gặp, bài tập có lời giải thu gọn và nguồn chính thức. Đối chiếu Flutter với React Native trình bày mã song song và nêu giới hạn của phép so sánh. Trình duyệt chỉ hiển thị mã và minh họa.

Roadmap hiển thị tổng tiến độ, chặng hoàn thành và bài tiếp theo. Tìm kiếm theo tiêu đề hoặc từ khóa, kết hợp bộ lọc trạng thái. Tất cả bài mở được ngay. Mở bài ghi lại lần truy cập. Người học chủ động đổi trạng thái và đánh dấu hoàn thành. Lần khởi tạo đầu tiên hoàn thành hai bài đầu và gợi ý StatelessWidget. Bản lưu hiện có giữ nguyên khi tải lại.

## Dữ liệu cá nhân

Client Components xử lý trạng thái, ghi chú, theme và tùy chọn mở rộng từng chặng. Adapter LocalStorage lưu một snapshot có phiên bản. Zod kiểm tra dữ liệu lưu và tệp sao lưu. Thông báo phân biệt đang tải, đã lưu cục bộ và lỗi lưu. Bản sao lưu được kiểm tra trước khi xác nhận thay thế dữ liệu. Ghi chú hỗ trợ nhiều mục cho mỗi bài, tự lưu, Markdown có xem trước, mốc thời gian và xác nhận khi xóa. Trang All Notes tìm theo tiêu đề hoặc nội dung, lọc theo chặng và sắp xếp theo thời gian cập nhật. Trình kết xuất xem trước vô hiệu hóa HTML do người dùng nhập.

Ranh giới persistence cho phép bổ sung adapter Supabase. Migration chuẩn bị ba bảng tiến độ, ghi chú và tùy chọn với RLS theo người dùng. App chạy local không cần cấu hình Supabase. Việc bật đồng bộ cần quyết định cách hợp nhất bản lưu local và dữ liệu máy chủ trước khi ghi đè.

## Trình tự và xác minh

1. Dựng shell, theme và route trên App Router, giữ cấu hình build hiện tại.
2. Thêm dữ liệu giáo trình, roadmap, tính tiến độ và các tương tác điều hướng.
3. Hoàn thiện 63 bài, trang chi tiết, khối mã, so sánh và bài tập.
4. Hoàn thiện editor ghi chú, xem trước an toàn, lưu tự động và sao lưu JSON.
5. Chuẩn bị adapter Supabase và migration RLS, rà soát giao diện và viết README.
6. Chạy lint, kiểm tra kiểu, production build và kiểm thử trình duyệt. Kiểm tra việc mở bài, chuyển trạng thái, đếm tiến độ, tìm kiếm, ghi chú CRUD, tải lại, khôi phục dữ liệu, theme tối và bố cục mobile.
