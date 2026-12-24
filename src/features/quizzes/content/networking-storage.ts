import type { QuestionRow } from '../question-row';

export const questions = [
  [
    "encode-path-id", "dio",
    "ID sản phẩm chứa dấu gạch chéo nhưng phải nằm trong đúng một đoạn URL. Nên xử lý thế nào?",
    [
      "Ghép ID thẳng vào đường dẫn",
      "Thay dấu gạch chéo bằng khoảng trắng",
      "Mã hóa ID bằng Uri.encodeComponent trước khi ghép",
      "Mã hóa toàn bộ URL như một tham số",
    ],
    "c", "Mã hóa đúng đoạn ID để ký tự phân tách không bị hiểu là cấu trúc đường dẫn.",
  ],
  [
    "invalid-stock", "json",
    "API cam kết stock là số nguyên, nhưng payload có stock là chuỗi “3”. Với parser trong bài, kết quả nào đúng?",
    [
      "Payload bị từ chối vì sai kiểu",
      "JSON tự chuyển “3” thành số nguyên",
      "Giá trị biến thành null rồi parser vẫn thành công",
      "Payload bị từ chối vì sai cú pháp JSON",
    ],
    "a", "JSON có thể đúng cú pháp mà sai schema. Parser kiểm tra kiểu của stock sau khi giải mã.",
  ],
  [
    "stream-rebuild", "future-stream-builder",
    "Danh sách Todo đổi mỗi khi database cập nhật. Widget nên nhận nguồn dữ liệu nào?",
    [
      "Future mới được tạo trong mỗi lần build",
      "Stream ổn định từ repository qua StreamBuilder",
      "Một biến final lấy từ snapshot đầu tiên",
      "AnimationController dùng để đọc lại SQL theo frame",
    ],
    "b", "StreamBuilder phù hợp với nhiều bản chụp. Giữ nguồn ổn định để rebuild không tạo lại subscription.",
  ],
  [
    "interceptor-next", "interceptors",
    "Sau khi gắn Accept-Language trong onRequest của Dio, gọi gì để request tiếp tục đi?",
    [
      "handler.reject",
      "dio.close()",
      "handler.resolve với dữ liệu rỗng",
      "handler.next(options)",
    ],
    "d", "next chuyển request cùng các tùy chọn đã cập nhật tới bước còn lại trong chuỗi xử lý.",
  ],
  [
    "concurrent-refresh", "token-refresh",
    "Hai request phát hiện access token hết hạn cùng lúc trong một phiên. RefreshGate nên làm gì?",
    [
      "Tạo hai refresh riêng để mỗi request có token khác",
      "Đăng xuất trước khi thử làm mới",
      "Cho cả hai chờ cùng một Future làm mới",
      "Thử lại vô hạn với token cũ",
    ],
    "c", "Chia sẻ Future đang chạy tránh làm mới trùng. Sau khi xong hoặc lỗi, cờ đang làm mới được xóa.",
  ],
  [
    "atomic-outbox", "drift",
    "Todo được cập nhật nhưng ghi vào outbox thất bại trong cùng transaction. Theo thiết kế, điều gì xảy ra?",
    [
      "Thao tác của transaction bị hủy, không lưu Todo dở dang",
      "Todo luôn lưu, chỉ mất bản ghi outbox",
      "SQLite tự gửi đồng bộ ngay lập tức",
      "App bắt buộc xóa toàn bộ cơ sở dữ liệu",
    ],
    "a", "Transaction bảo đảm hai thay đổi được lưu trọn bộ hoặc không thay đổi, nếu lỗi được truyền ra khỏi callback.",
  ],
  [
    "remove-local-token", "secure-storage",
    "Khi đăng xuất, thao tác nào loại bỏ refresh token trên thiết bị?",
    [
      "Xóa mục token khỏi kho lưu bảo mật",
      "Chỉ điều hướng về màn đăng nhập",
      "Để token trong bản sao lưu JSON",
      "Ghi token vào URL để app dễ khôi phục",
    ],
    "a", "Xóa mục lưu cục bộ ngăn app đọc lại token đó. Thu hồi phiên trên server là thao tác riêng nếu dịch vụ hỗ trợ.",
  ],
  [
    "offline-retry", "offline-first",
    "Máy chủ đã xử lý thao tác nhưng thiết bị mất mạng trước khi nhận phản hồi. Cách nào giúp gửi lại an toàn nếu API hỗ trợ?",
    [
      "Tạo operationId khác mỗi lần gửi",
      "Hủy toàn bộ các Todo khác",
      "Dùng lại operationId để server nhận ra cùng một thao tác",
      "Giữ kết nối mở vô hạn",
    ],
    "c", "Khóa ổn định giúp server nhận ra lần gửi lại mà không thực hiện cùng thao tác hai lần.",
  ],
  [
    "different-errors", "dio",
    "API trả 404 khi đọc một sản phẩm. Thông báo và hành động nào phù hợp với ngữ cảnh?",
    [
      "Báo lỗi kết nối dù máy chủ đã phản hồi",
      "Hiện sản phẩm không tìm thấy và cho quay lại danh sách",
      "Lặp lại GET cho tới khi HTTP 200",
      "Xóa hết dữ liệu đã lưu của app",
    ],
    "b", "404 từ API chi tiết thường biểu thị không có sản phẩm ở địa chỉ đó. Phân biệt với timeout hay mất kết nối.",
  ],
  [
    "sqlite-upgrade", "drift",
    "Bản mới thêm cột syncedAt. Nên kiểm tra thêm điều gì trước phát hành?",
    [
      "Ảnh chụp màn hình app khi trống",
      "Chỉ việc tạo database mới",
      "Tốc độ theme khi đổi màu",
      "Migration trên dữ liệu của phiên bản trước, gồm Todo đang chờ gửi",
    ],
    "d", "Đường nâng cấp phải bảo toàn dữ liệu người dùng đang có. Cài mới chỉ kiểm tra việc tạo schema mới.",
  ],
] satisfies readonly QuestionRow[];
