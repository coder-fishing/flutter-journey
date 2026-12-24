import type { QuestionRow } from '../question-row';

export const questions = [
  [
    "policy-contract", "solid",
    "CheckoutTotal có thể dùng chính sách thành viên hoặc không giảm giá. Điều gì giúp hai chính sách thay thế nhau an toàn?",
    [
      "Tất cả đều dùng chung một tên class",
      "Check lại từng loại chính sách trong UI",
      "Các triển khai tuân cùng hợp đồng về giá trị giảm giá",
      "Mỗi chính sách đặt lại tổng tiền theo quy tắc riêng của caller",
    ],
    "c", "Caller dựa vào hành vi của hợp đồng, chẳng hạn mức giảm hợp lệ nằm giữa 0 và tổng tiền.",
  ],
  [
    "feature-boundary", "feature-first",
    "Màn đơn hàng cần tên sản phẩm. Nên lấy tên thông qua đâu?",
    [
      "Giao diện tra cứu công khai hoặc dependency được truyền vào",
      "Widget nội bộ của màn quản lý kho",
      "Tên trường JSON do API kho tình cờ đang dùng",
      "Một biến static đã khai báo trên trang kho",
    ],
    "a", "Hợp đồng giữa các feature tránh phụ thuộc vào chi tiết UI hoặc payload nội bộ.",
  ],
  [
    "view-model", "presentation",
    "Mạng lỗi khi màn catalog đang tải. Presentation nên hiển thị gì?",
    [
      "Đối tượng DioException nguyên dạng",
      "Luôn hiện danh sách rỗng",
      "Điều hướng về trang đầu không giải thích",
      "Thông báo phù hợp và hành động thử lại",
    ],
    "d", "Presentation chuyển trạng thái kỹ thuật thành thông tin người dùng có thể hiểu và hành động.",
  ],
  [
    "domain-invariant", "domain",
    "Số lượng đơn hàng tối thiểu là 1 và dữ liệu đến từ form lẫn import. Đặt kiểm tra bắt buộc ở đâu?",
    [
      "Chỉ ở validator của form",
      "Tại kiểu hoặc thao tác nghiệp vụ quản lý số lượng",
      "Trong đoạn CSS làm mờ nút lưu",
      "Chỉ ở dòng log của adapter",
    ],
    "b", "Domain bảo vệ quy tắc cho mọi đường vào dữ liệu, kể cả khi không có biểu mẫu.",
  ],
  [
    "repository-mapping", "data-layer",
    "API trả onHand còn app dùng Product.quantity. Nơi nào nên chuyển dữ liệu?",
    [
      "Mỗi widget đọc tự đổi tên trường",
      "Trong route chuyển màn hình",
      "Adapter hoặc repository ở ranh giới dữ liệu",
      "Trong Theme của app",
    ],
    "c", "Biên dữ liệu chuyển tên trường bên ngoài thành mô hình mà phần còn lại của app sử dụng.",
  ],
  [
    "dto-schema-change", "entity-dto",
    "API đổi price_vnd thành unit_price_vnd, còn ý nghĩa giá trong app giữ nguyên. Nên sửa gì trước?",
    [
      "DTO và mapper của API",
      "Đổi mọi widget sang đọc unit_price_vnd",
      "Sửa domain để giữ cả hai trường bắt buộc",
      "Đổi đường dẫn điều hướng của sản phẩm",
    ],
    "a", "DTO phản ánh schema bên ngoài. Mapper giữ cho Product nhận cùng dữ liệu theo hợp đồng nội bộ.",
  ],
  [
    "rename-validation", "use-case",
    "Use case RenameTodo nhận tên chỉ gồm khoảng trắng. Nên xử lý lúc nào?",
    [
      "Sau khi ghi tên rồi cập nhật lại",
      "Ở database sau khi UI báo thành công",
      "Sau khi đẩy sự kiện đồng bộ",
      "Chuẩn hóa và từ chối trước khi gọi repository",
    ],
    "d", "Use case có thể kiểm tra đầu vào trước I/O để tránh thay đổi dữ liệu không hợp lệ.",
  ],
  [
    "repository-stream", "repository",
    "Hai màn cần thấy cùng danh sách Todo sau khi lưu. Cách nào phù hợp?",
    [
      "Mỗi màn tự gọi một API và tự ghi cache riêng",
      "Cả hai theo dõi cùng hợp đồng dữ liệu của repository",
      "Mỗi màn giữ một danh sách tĩnh riêng",
      "Chỉ cập nhật màn đã gọi save",
    ],
    "b", "Repository cung cấp cùng nguồn dữ liệu và thông báo thay đổi cho các màn đang theo dõi.",
  ],
  [
    "dependency-direction", "dependency-inversion",
    "SaveTodo cần dùng SQLite khi chạy thật và bộ nhớ khi kiểm thử. Hướng import nào phù hợp?",
    [
      "SaveTodo import thẳng SqliteTodoStore",
      "Domain import mã kết nối SQLite rồi gửi client cho UI",
      "SaveTodo biết TodoStore, adapter triển khai TodoStore",
      "Interface của domain đặt trong module driver SQLite",
    ],
    "c", "Lớp nghiệp vụ phụ thuộc vào hợp đồng gần nhu cầu của nó. Phần lắp ráp chọn adapter.",
  ],
  [
    "optional-domain", "domain",
    "Màn chỉ đọc danh sách từ repository và không có quy tắc phối hợp riêng. Điểm bắt đầu hợp lý là gì?",
    [
      "View model đọc repository theo kiến trúc hiện có",
      "Thêm một use case rỗng cho từng getter",
      "Đưa câu SQL vào Widget",
      "Tạo domain model lặp cho mọi map nội bộ",
    ],
    "a", "Tầng domain riêng hữu ích khi có quy tắc hoặc phối hợp đáng kể. Luồng đọc đơn giản có thể dùng view model và repository.",
  ],
] satisfies readonly QuestionRow[];
