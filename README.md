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
2. Cấu hình Supabase Auth và truyền URL dự án, publishable key cùng hàm cung cấp access token của người đã đăng nhập vào `supabasePersistence`.
3. Ghép luồng đồng bộ vào màn hình cài đặt bằng cách đọc cả hai snapshot và cho người dùng quyết định bản cần giữ trước khi ghi. Mỗi lần adapter ghi sẽ thay toàn bộ snapshot cloud của người đó trong một transaction.

Migration bật RLS theo user ID cho tiến độ, ghi chú và tùy chọn. Adapter có thể đọc và ghi snapshot cho một phiên Supabase Auth đã có. Bản hiện tại chưa có UI đăng nhập, chưa kết nối adapter vào store local và chưa chạy migration trên dự án Supabase thật.

## Thêm bài học

1. Thêm ID cố định, tiêu đề và từ khóa vào đúng chặng trong `src/features/lessons/curriculum.ts`.
2. Thêm entry cùng ID trong file nội dung dưới `src/features/lessons/content`. Cung cấp phần định nghĩa, cơ chế, ví dụ, bài tập và tài liệu chính thức. Thêm ví dụ đối chiếu React Native khi phù hợp.
3. Chạy typecheck và build. Bộ nạp nội dung kiểm tra mapping một-một giữa mục lục và bài học.

## Kiểm thử trình duyệt

Script `tests/workflows.py` dùng Python Playwright. Chạy server ở cổng 3107 hoặc định nghĩa `JOURNEY_URL`. Nếu dùng Chrome đã cài trên máy, đặt `JOURNEY_BROWSER` thành đường dẫn executable. Script tạo ảnh kiểm tra và bản sao lưu thử nghiệm dưới `.next/journey-test`.

```sh
pnpm dev --port 3107
python tests/workflows.py
```

Ví dụ Dart là snippet học tập và chạy trong môi trường Flutter phù hợp. App tô màu và cho sao chép mã, không nhúng Dart runtime.
