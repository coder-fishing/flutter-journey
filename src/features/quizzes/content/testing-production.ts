import type { QuestionRow } from '../question-row';

export const questions = [
  [
    "unit-rename", "unit-testing",
    "Ca unit test tên Todo rỗng nên xác nhận thêm điều gì ngoài lỗi đầu vào?",
    [
      "Màn hình hiện SnackBar màu đỏ",
      "Repository chưa được gọi ghi",
      "Tên đã cập nhật trong database thật",
      "Widget đã dựng thêm một frame",
    ],
    "b", "Việc kiểm tra fake không nhận lệnh ghi chứng minh use case dừng trước I/O.",
  ],
  [
    "pump-counter", "widget-testing",
    "Đã dùng tester.tap trên nút Counter. Lệnh nào cho Flutter dựng frame để kiểm tra nhãn mới?",
    [
      "tester.pump()",
      "flutter build ipa",
      "testWidgets lồng thêm một ca mới",
      "find.text() tự đợi và dựng frame",
    ],
    "a", "pump cho framework xử lý một frame sau thao tác để UI phản ánh state mới.",
  ],
  [
    "integration-flow", "integration-testing",
    "Bạn muốn kiểm tra màn tạo Todo, lưu dữ liệu và quay về danh sách trong cùng một luồng. Dùng loại test nào?",
    [
      "Unit test hàm trim",
      "Kiểm tra tĩnh bằng analyzer",
      "Widget test chỉ một TextField",
      "Integration test chạy luồng qua app",
    ],
    "d", "Integration test phù hợp với hành vi đi qua nhiều màn hoặc nhiều phần của hệ thống.",
  ],
  [
    "profile-frames", "devtools",
    "Mode nào phù hợp để đo frame của đoạn cuộn catalog bằng DevTools trên thiết bị đại diện?",
    [
      "Debug với breakpoint dừng liên tục",
      "Chỉ mở widget inspector và bỏ qua số đo",
      "Profile",
      "Chạy unit test thuần Dart",
    ],
    "c", "Profile giữ công cụ đo cần thiết và tránh sai lệch hiệu năng thường có trong debug.",
  ],
  [
    "separate-flavors", "flavors",
    "Muốn cài staging và production song song trên điện thoại. Thay đổi nào cần nhất?",
    [
      "Chỉ đổi API_BASE_URL",
      "Cấp application ID hoặc bundle ID riêng",
      "Đặt hai build number bất kỳ nhưng giữ nguyên ID",
      "Dùng cùng ID và đổi tên hiển thị",
    ],
    "b", "Hệ điều hành nhận diện ứng dụng cài đặt theo ID. Hai ID cho phép hai bản cùng tồn tại.",
  ],
  [
    "required-ci", "ci-cd",
    "Workflow đã chạy trên PR nhưng vẫn merge được khi job fail. Cần kiểm tra gì?",
    [
      "Đặt job cần thiết thành required check cho nhánh đích",
      "Thêm biểu tượng thành công vào README",
      "Chạy lại local trên chế độ debug",
      "Thêm kiểm tra sau bước deploy production",
    ],
    "a", "Job chạy là điều kiện cần. Quy tắc bảo vệ nhánh xác định check nào phải qua mới được merge.",
  ],
  [
    "android-play-artifact", "build-artifacts",
    "Bạn cần gói tải lên Google Play để store tạo các APK theo thiết bị. Chọn định dạng nào?",
    [
      "IPA",
      "Dart source archive",
      "AAB",
      "APK cài trực tiếp là định dạng duy nhất",
    ],
    "c", "Android App Bundle chứa nội dung để Google Play cung cấp APK phù hợp với thiết bị.",
  ],
  [
    "rollout-compatibility", "deployment",
    "Trong rollout, bản cũ và bản mới cùng gọi API. Nên tổ chức thay đổi API thế nào?",
    [
      "Tắt API của bản cũ ngay khi mở internal testing",
      "Đổi schema không kiểm tra luồng cũ",
      "Chờ người dùng tự cập nhật đồng loạt",
      "Giữ hai bản tương thích trong giai đoạn chuyển đổi",
    ],
    "d", "Người dùng nâng cấp ở thời điểm khác nhau. Thứ tự triển khai cần cho phép các phiên bản đang dùng tiếp tục hoạt động.",
  ],
  [
    "infinite-frames", "widget-testing",
    "Màn hình có vòng xoay tải chạy vô hạn. Chờ bằng pumpAndSettle có vấn đề gì?",
    [
      "Có thể timeout vì animation không dừng lên lịch frame",
      "Tự thay vòng xoay thành ảnh tĩnh",
      "Tắt animation production",
      "Tự gọi API để hoàn thành ca test",
    ],
    "a", "pumpAndSettle đợi hết frame đã lên lịch. Với tải vô hạn, dùng pump có thời lượng hoặc điều khiển nguồn dữ liệu test.",
  ],
  [
    "public-build-config", "flavors",
    "Giá trị nào phù hợp để truyền qua --dart-define cho ứng dụng client?",
    [
      "Private key dùng ký phát hành",
      "Mật khẩu database production",
      "URL công khai của API staging",
      "Service-role key để client dùng khi tải chậm",
    ],
    "c", "Giá trị cấu hình build có thể đọc từ bản phân phối. Chỉ đưa dữ liệu mà ứng dụng client được phép biết.",
  ],
] satisfies readonly QuestionRow[];
