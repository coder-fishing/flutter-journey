import type { QuestionRow } from '../question-row';

export const questions = [
  [
    "plugin-support", "packages-plugins",
    "Bạn muốn dùng plugin chia sẻ trên Android, iOS và web. Nên kiểm tra gì trước khi chọn phiên bản?",
    [
      "Chỉ số lượt tải trên pub.dev",
      "Nền tảng hỗ trợ, yêu cầu SDK và khác biệt hành vi",
      "Tên file Dart của module đầu tiên",
      "Ngôn ngữ backend của app",
    ],
    "b", "Plugin có phần triển khai theo nền tảng. Cùng API Dart có thể không hỗ trợ đủ hành vi trên mọi đích.",
  ],
  [
    "matching-channel", "platform-channel",
    "Dart gọi journey/capabilities. Native cần đăng ký gì để nhận đúng lời gọi?",
    [
      "Cùng tên channel và kiểu codec tương thích",
      "Chỉ tên class của widget",
      "Một channel ngẫu nhiên theo phiên",
      "Chỉ cùng tên ứng dụng trên store",
    ],
    "a", "Cầu nối dựa trên tên và nội dung được mã hóa. Hai phía cần hiểu cùng thông điệp và method.",
  ],
  [
    "battery-updates", "method-event-channel",
    "Bạn cần cập nhật mức pin liên tục khi màn hình đang mở. API nào phù hợp?",
    [
      "Chỉ Future của lần đọc pin đầu",
      "Hot reload theo mỗi phần trăm pin",
      "EventChannel và subscription theo vòng đời màn hình",
      "Tạo lại Flutter engine để đọc lại pin",
    ],
    "c", "EventChannel cung cấp luồng các giá trị lặp lại. Hủy lắng nghe khi không còn cần cập nhật.",
  ],
  [
    "native-fallback", "kotlin-swift",
    "Handler Kotlin nhận tên method mà nó không hỗ trợ. Nên phản hồi gì?",
    [
      "Luôn trả true",
      "Không gọi callback kết quả",
      "Ném lỗi UI Flutter qua Android",
      "Gọi result.notImplemented()",
    ],
    "d", "Báo không triển khai giúp Dart phân biệt method không hỗ trợ với kết quả của một lời gọi hợp lệ.",
  ],
  [
    "motion-signal", "sensors-camera-gps",
    "DontLift chỉ quan tâm thay đổi do thiết bị di chuyển. Nguồn nào phù hợp với ví dụ?",
    [
      "userAccelerometerEventStream",
      "Danh sách ảnh từ camera",
      "Một lần đọc GPS",
      "Tần suất frame của Flutter",
    ],
    "a", "User accelerometer cung cấp mẫu đã loại thành phần trọng lực, thích hợp làm tín hiệu chuyển động.",
  ],
  [
    "permission-alternative", "permissions-background",
    "Người dùng từ chối cấp camera khi quét mã sản phẩm. Hành vi nào phù hợp?",
    [
      "Bắt buộc thoát ứng dụng",
      "Tiếp tục mở camera như thể đã cấp quyền",
      "Cho nhập mã thủ công và mở cài đặt khi phù hợp",
      "Xin thêm quyền vị trí để thay thế camera",
    ],
    "c", "Một luồng nhập thủ công vẫn đáp ứng mục tiêu. Khi không còn hiện prompt được, có thể đưa tùy chọn mở cài đặt.",
  ],
  [
    "missing-plugin", "platform-channel",
    "Máy có handler nhưng trả false cho hasAccelerometer, còn đích khác không có handler. Hai trường hợp khác nhau thế nào?",
    [
      "Cả hai luôn trả false",
      "Có handler thì false là dữ liệu hợp lệ, thiếu handler có thể báo MissingPluginException",
      "Không có handler sẽ trả true mặc định",
      "False luôn là lỗi codec",
    ],
    "b", "Ứng dụng có thể báo thiết bị không có cảm biến hoặc báo nền tảng chưa hỗ trợ tính năng, tùy trường hợp.",
  ],
  [
    "native-lifecycle", "method-event-channel",
    "Khi người dùng rời màn theo dõi pin, nơi đã gọi listen nên làm gì?",
    [
      "Tạo thêm subscription để bảo toàn stream",
      "Khởi động coroutine mới đọc pin",
      "Giữ listener mãi để lần sau khỏi đăng ký",
      "Hủy subscription khi không còn dùng",
    ],
    "d", "Hủy subscription giúp ngừng cập nhật UI đã tháo và cho phía native giải phóng nguồn theo dõi khi không còn listener.",
  ],
  [
    "engine-messenger", "kotlin-swift",
    "App Android dùng hai Flutter engine. Handler của một màn hình nên gắn với gì?",
    [
      "Binary messenger của engine chạy màn đó",
      "Binary messenger của engine bất kỳ",
      "Context của một Text trong cây Flutter",
      "Một port cố định ở backend",
    ],
    "a", "Messenger xác định bên trao đổi thông điệp. Đăng ký sai engine khiến lời gọi từ màn hình không tới handler mong đợi.",
  ],
  [
    "background-scheduling", "permissions-background",
    "Catalog có thể đồng bộ nền, nhưng OS chưa cấp thời gian chạy. Cách nào giúp app vẫn xử lý việc chờ?",
    [
      "Chặn UI cho tới khi job nền được chạy",
      "Xin quyền camera để WorkManager chạy ngay",
      "Lưu việc chờ và thử lại khi app quay lại hoạt động",
      "Giả định job nền chạy tại thời điểm cố định",
    ],
    "c", "Hệ điều hành điều phối thời điểm chạy nền. Khôi phục từ trạng thái bền vững khi app hoạt động giúp xử lý phần còn lại.",
  ],
] satisfies readonly QuestionRow[];
