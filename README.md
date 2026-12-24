# Flutter Journey

Ứng dụng học Flutter bằng tiếng Việt dành cho người đã biết Dart cơ bản hoặc đã làm Android và React Native. Lộ trình có 8 chặng và 63 bài, từ Widget Tree đến phát hành ứng dụng.

## Chạy dự án

Cài Node.js tương thích với Next.js 16 và pnpm 11. Dự án khai báo phiên bản pnpm trong package.json.

```sh
pnpm install
pnpm dev
```

Mở [localhost:3000](http://localhost:3000). Khi Windows chạy trong sandbox, pnpm và Turbopack có thể cần quyền tạo junction.

```sh
pnpm lint
pnpm exec next typegen
pnpm exec tsc --noEmit
pnpm build
pnpm start
```

## GitHub Actions

Workflow CI/CD chạy khi có pull request vào `main`, khi push lên `main` hoặc khi chạy thủ công. Workflow kiểm tra lint, TypeScript, production build và smoke test trên gói đã giải nén. Các lần chạy trên `main` lưu gói standalone Linux trong mục Artifacts.

Giải nén `flutter-journey-linux.tar.gz` trên môi trường Linux có Node.js 24, rồi chạy `node server.js` trong thư mục đã giải nén. Đặt `PORT` và `HOSTNAME` theo môi trường hosting.

## Kiến trúc

- App Router định nghĩa route và render nội dung bài học ở server. Các phần cần browser state nằm trong Client Components.
- `src/features/lessons` chứa mục lục với ID ổn định và các bài tiếng Việt theo từng chặng. Shiki tô màu ví dụ ở server.
- `src/features/roadmap`, `src/features/progress`, `src/features/notes` và `src/features/settings` triển khai chức năng tương ứng.
- `src/components/ui` chứa component theo mẫu shadcn/ui. Tailwind CSS và CSS variables cung cấp theme, Lucide cung cấp icon.
- `src/lib/storage` định nghĩa schema Zod và các adapter snapshot. React Markdown kết xuất nội dung ghi chú với HTML thô bị vô hiệu hóa.

## Dữ liệu và sao lưu

Lần đầu mở app, Widget & Widget Tree và Reusable Widget & Styling được đánh dấu hoàn thành. StatelessWidget là bài đề xuất tiếp theo. Các lần sau dùng bản lưu hiện tại. Mở bài ghi lại lần truy cập, còn đổi trạng thái do người học thực hiện.

App lưu tiến độ, ghi chú, bài mở gần nhất, giao diện và trạng thái mở chặng trong LocalStorage. Vào Cài đặt để xuất JSON, kiểm tra và khôi phục bản sao lưu. Import thay toàn bộ snapshot sau khi xác nhận. Khi trình duyệt chặn lưu hoặc bản lưu lỗi, header báo chưa lưu được. Bản lưu hỏng được giữ để người dùng quyết định khôi phục hoặc xóa.

## Chuẩn bị Supabase

1. Áp dụng migration trong `supabase/migrations` bằng Supabase CLI hoặc SQL Editor.
2. Sao chép `.env.example` thành `.env.local`. Điền Project URL và Publishable key từ Supabase **Connect**. Thêm hai biến tương ứng vào môi trường Vercel để bật trang **Tài khoản** trên web.
3. Bật Email provider trong Supabase Auth. Trong **Authentication → URL Configuration**, đặt Site URL là domain production và thêm URL kết thúc bằng `/account` cho từng origin bạn dùng. Ví dụ `http://localhost:3000/account` và `https://<project>.vercel.app/account`. Nếu dùng xác nhận email, mở link trên cùng trình duyệt đã đăng ký để hoàn tất PKCE.
4. Đăng ký, đăng nhập hoặc yêu cầu đặt lại mật khẩu tại `/account`. Mở liên kết đặt lại mật khẩu trên cùng trình duyệt đã gửi yêu cầu. Người học vẫn mở được giáo trình khi chưa có tài khoản.

Migration bật RLS theo user ID cho tiến độ, ghi chú và tùy chọn. Khi đăng nhập, app đọc và ghi từng bài trực tiếp vào `lesson_progress` theo tài khoản. Header báo kết quả đọc hoặc ghi. Nếu lưu thất bại, trạng thái hoàn thành trước đó được giữ và người dùng có thể thử lại.

Khi chưa đăng nhập, tiến độ được lưu trên trình duyệt. Trang Tài khoản cho phép nhập rõ ràng các bài cục bộ chưa có trên Supabase. Việc nhập giữ nguyên các dòng cloud đã tồn tại. Ghi chú, tùy chọn giao diện và sao lưu JSON tiếp tục dùng dữ liệu cục bộ.

Supabase quản lý việc lưu và làm mới phiên trên trình duyệt. Trong Tài khoản, chọn đăng xuất khỏi phiên hiện tại hoặc thu hồi phiên trên tất cả thiết bị. Các thiết bị khác nhận thay đổi khi làm mới phiên hoặc khi token truy cập hết hạn.

## Thêm bài học

1. Thêm ID cố định, tiêu đề và từ khóa vào đúng chặng trong `src/features/lessons/curriculum.ts`.
2. Thêm entry cùng ID trong file nội dung dưới `src/features/lessons/content`. Cung cấp phần định nghĩa, cơ chế, ví dụ, bài tập và tài liệu chính thức. Thêm ví dụ đối chiếu React Native khi phù hợp.
3. Chạy typecheck và build. Bộ nạp nội dung kiểm tra mapping một-một giữa mục lục và bài học.

## Trắc nghiệm cuối chặng

Mở **Trắc nghiệm cuối chặng** từ thẻ chặng trên Lộ trình hoặc từ bài học cuối của chặng. Mỗi chặng có 10 câu. Sau khi nộp bài, bạn có thể xem điểm, đọc giải thích và về đúng bài để ôn lại. Điểm tốt nhất lưu trên trình duyệt, tách theo khách và từng tài khoản. Tải lại trang sẽ bắt đầu lượt làm mới. Điểm trắc nghiệm không thay đổi tiến độ bài học.

Sửa câu hỏi theo chặng trong `src/features/quizzes/content`. Giữ ID ổn định, chọn đáp án `a`–`d` tương ứng với bốn lựa chọn, viết lời giải và gắn ID bài học cùng chặng. Mỗi chặng cần đúng 10 câu và mỗi bài học cần ít nhất một câu liên quan. Server kiểm tra cấu trúc ngân hàng khi nạp và chấm điểm qua `/api/quizzes/score`.

## Kiểm thử trình duyệt

Script `tests/workflows.py` dùng Python Playwright. Chạy server ở cổng 3107 hoặc định nghĩa `JOURNEY_URL`. Nếu dùng Chrome đã cài trên máy, đặt `JOURNEY_BROWSER` thành đường dẫn executable. Script tạo ảnh kiểm tra và bản sao lưu thử nghiệm dưới `.next/journey-test`.

```sh
pnpm dev --port 3107
python tests/workflows.py
```

Chạy `python tests/auth.py` với một bản app đã cấu hình Supabase để kiểm tra giao diện và vòng đời phiên qua phản hồi API mô phỏng.

App tô màu và cho sao chép đoạn mã. Những bài có ví dụ chạy được trên Flutter Web hiện DartPad ngay trong mục Ví dụ. Các bài cần thiết bị native, plugin hệ điều hành, kiểm thử hoặc công cụ phát hành vẫn dùng mã minh họa và hướng dẫn thực hành.
Chạy `python tests/quizzes.py` để kiểm tra 8 bài trắc nghiệm, chấm điểm, làm lại và lưu điểm. Đặt `JOURNEY_QUIZ_TEST_AUTH=1` nếu bản app có cấu hình Supabase và cần kiểm tra cách tách điểm của khách và tài khoản. Bài kiểm tra dùng phản hồi Supabase mô phỏng.


Sau khi sửa mã ví dụ, đóng gói lại hai kho lưu trữ trước khi deploy:

```sh
tar -czf public/dartpad/flutter-fundamentals.tar.gz -C examples/flutter-fundamentals pubspec.yaml lib
tar -czf public/dartpad/flutter-journey.tar.gz -C examples/flutter-journey pubspec.yaml lib
```
