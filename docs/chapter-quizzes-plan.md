# Kế hoạch trắc nghiệm cuối chặng

Người học có thể ôn tập sau mỗi chặng, xem những câu trả lời sai và quay lại đúng bài để đọc thêm. Triển khai trên nhánh `feat/chapter-quizzes` dựa trên giáo trình đã mở rộng lý thuyết.

## Phạm vi bản đầu

- Tạo **8 bài trắc nghiệm**, tương ứng với 8 chặng đang có. Mỗi bài có **10 câu tiếng Việt**, mỗi câu có 4 lựa chọn và một đáp án đúng. Mỗi bài học trong chặng có ít nhất một câu liên quan. Dùng câu hỏi tình huống khi phù hợp.
- Thêm liên kết **Trắc nghiệm cuối chặng** trong thẻ chặng trên `/roadmap` và ở cuối bài học cuối cùng của chặng. Liên kết dẫn đến `/quiz/[stageId]` và dùng ID chặng hiện có.
- Hiện từng câu, cho quay lại và đổi đáp án trước khi nộp. Chỉ chấm sau khi trả lời đủ 10 câu. Khi nộp, hiện điểm và giải thích từng câu, kèm liên kết về bài học. Người học có thể làm lại ngay.
- Ghi điểm tốt nhất qua lần tải lại trang trên cùng trình duyệt. Điểm là thông tin ôn tập. Các chặng vẫn mở và tiến độ 63 bài học được tính theo cách hiện tại.

## Quyết định cho bản đầu

| Hạng mục | Cách thực hiện |
| --- | --- |
| Chấm điểm | Mỗi đáp án đúng được một điểm. Hiện số câu đúng trên 10 và phần trăm. |
| Bài làm dở | Giữ lựa chọn khi chuyển câu trong phiên làm bài. Tải lại trang bắt đầu lượt mới. |
| Lưu điểm | Lưu điểm tốt nhất theo chặng trong khóa LocalStorage riêng. Phân biệt khách và từng tài khoản trên cùng trình duyệt. Hiển thị rõ phạm vi lưu cục bộ. |
| Nội dung đáp án | Gửi câu hỏi và lựa chọn vào trình duyệt. Chấm ở server bằng dữ liệu trong repo, rồi trả đáp án và giải thích của lượt đã nộp. |
| Khi có lỗi | Lỗi nộp bài giữ nguyên lựa chọn để thử lại. Lỗi lưu điểm vẫn cho xem kết quả vừa chấm. |

## Thứ tự triển khai

1. **Nền tảng.** Tạo kiểu dữ liệu, quy tắc kiểm tra câu hỏi và hàm tính điểm. Hoàn thiện chặng Flutter Fundamentals trước để xác nhận cách làm bài và cấu trúc câu hỏi.
2. **Luồng người học.** Tạo trang trắc nghiệm, chấm điểm phía server, màn kết quả và lưu điểm cục bộ. Nối liên kết từ roadmap và bài cuối chặng. Kiểm tra riêng việc đổi câu, đổi đáp án và làm lại.
3. **Nội dung còn lại.** Viết 70 câu cho 7 chặng còn lại và đối chiếu đáp án với phần lý thuyết cùng tài liệu chính thức. Kiểm tra đủ 8 chặng và 80 câu, mỗi câu gắn với một bài hiện có.
4. **Kiểm tra và bàn giao.** Chạy lint, TypeScript và build theo lệnh hiện có. Kiểm tra luồng làm bài trên desktop và mobile, bàn phím, chế độ sáng/tối, tải lại trang, điểm của từng tài khoản và điều hướng bài liền kề.

## Tiêu chí hoàn thành

- Cả 8 chặng có trang trắc nghiệm và mở được từ hai điểm vào. ID sai dẫn tới 404 của ứng dụng.
- Người học hoàn thành, xem giải thích và mở lại bài liên quan. Làm lại cho một lượt mới, còn điểm tốt nhất được giữ sau khi tải trang.
- Chấm điểm từ lựa chọn hợp lệ. Khi thiếu câu hoặc nộp dữ liệu sai, lượt làm bài vẫn còn để sửa.
- Tiến độ, ghi chú, đăng nhập, DartPad và điều hướng bài học vẫn dùng được như trước.

Prompt triển khai nằm ở [build-chapter-quizzes.prompt.md](../prompts/build-chapter-quizzes.prompt.md).
