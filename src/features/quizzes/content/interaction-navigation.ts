import type { QuestionRow } from '../question-row';

export const questions = [
  [
    "drag-versus-tap", "events-gestures",
    "Người dùng bắt đầu chạm trên ảnh rồi kéo dọc một đoạn để cuộn danh sách. Cơ chế nào phân xử tap và cuộn?",
    [
      "Gesture arena",
      "Theme inheritance",
      "Focus traversal",
      "Navigator stack",
    ],
    "a", "Các recognizer cùng quan sát chuỗi sự kiện. Chuyển động có thể khiến thao tác được nhận diện là kéo dọc.",
  ],
  [
    "controller-dispose", "text-controller",
    "Ô tên sản phẩm cần giữ nội dung qua rebuild. Nên tạo controller ở đâu?",
    [
      "Trong itemBuilder mỗi lần dựng",
      "Trong State và dispose khi không còn dùng",
      "Trong biến toàn cục chung cho mọi form",
      "Trong validator mỗi khi bấm Lưu",
    ],
    "b", "State giữ một controller ổn định để bảo toàn bản nháp và chịu trách nhiệm giải phóng nó.",
  ],
  [
    "validator-result", "form-validation",
    "Khi giá nhập là số nguyên dương hợp lệ, validator của TextFormField nên trả gì?",
    [
      "Một chuỗi rỗng",
      "true",
      "Giá đã chuyển thành số",
      "null",
    ],
    "d", "Validator trả null khi hợp lệ. Một chuỗi báo lỗi sẽ được hiển thị tại trường tương ứng.",
  ],
  [
    "focus-next", "focus-node",
    "Khi người dùng nhấn Next ở ô email và cần chuyển chính xác sang mật khẩu, nên gọi gì?",
    [
      "passwordFocus.requestFocus()",
      "emailFocus.dispose()",
      "FocusManager.instance.primaryFocus?.unfocus() mà không chọn đích",
      "setState để tạo FocusNode mới",
    ],
    "a", "requestFocus yêu cầu focus cho node cụ thể đã gắn với ô mật khẩu.",
  ],
  [
    "dialog-result", "overlays",
    "Dialog xác nhận xóa trả bool?. App chỉ nên gọi repository xóa trong trường hợp nào?",
    [
      "Khi dialog trả null",
      "Khi dialog trả false",
      "Khi dialog trả true và context còn mounted nếu sau đó cần dùng context",
      "Ngay khi gọi showDialog",
    ],
    "c", "Chỉ giá trị true biểu thị đã xác nhận. Đóng ngoài hoặc quay lại có thể trả null.",
  ],
  [
    "deep-link-id", "navigation",
    "Người dùng mở /products/42 trực tiếp từ tab mới. Chi tiết nên lấy ID 42 từ đâu?",
    [
      "Từ object lần trước được truyền qua extra",
      "Từ pathParameters của route",
      "Từ hàng đang chọn trên màn danh sách",
      "Từ phần tử cuối của Navigator stack",
    ],
    "b", "Tham số trên URL có sẵn cả khi vào trực tiếp. Màn hình tải dữ liệu theo ID đó.",
  ],
  [
    "raw-pointer", "events-gestures",
    "Bạn cần quan sát chuyển động thô của con trỏ để ghi tọa độ. Widget nào phù hợp?",
    [
      "SnackBar",
      "FormField",
      "FocusScope",
      "Listener",
    ],
    "d", "Listener nhận các sự kiện con trỏ thô như di chuyển, còn GestureDetector nhận thao tác đã được diễn giải.",
  ],
  [
    "controller-selection", "text-controller",
    "Bạn cần thay văn bản và đặt con trỏ ở cuối trong cùng một cập nhật. Nên gán gì?",
    [
      "controller.value với văn bản và TextSelection phù hợp",
      "Chỉ controller.text rồi trông đợi vùng chọn cũ còn nguyên",
      "controller.selection mà không sửa văn bản",
      "TextField.key bằng key mới",
    ],
    "a", "TextEditingValue chứa cả text và selection. Gán chỉ text sẽ xóa vùng chọn đang có.",
  ],
  [
    "snackbar-purpose", "overlays",
    "Sau khi đã lưu Todo, bạn cần báo thành công ngắn và cho người dùng tiếp tục. Chọn gì?",
    [
      "Dialog yêu cầu xác nhận lần nữa",
      "Modal bottom sheet luôn mở",
      "SnackBar thông qua ScaffoldMessenger",
      "Route chi tiết mới chỉ để hiện thông báo",
    ],
    "c", "SnackBar phù hợp với phản hồi ngắn sau thao tác và có thể chứa hành động Hoàn tác.",
  ],
  [
    "go-versus-push", "navigation",
    "Thao tác nào chuyển tới location và dựng ngăn xếp theo cấu hình route khớp?",
    [
      "context.pop()",
      "context.go(location)",
      "Navigator.maybePop(context)",
      "context.push(location) để luôn giữ ngăn xếp cũ",
    ],
    "b", "go chọn đích theo cấu hình URL. push dùng để thêm màn hình vào ngăn xếp khi cần luồng quay lại.",
  ],
] satisfies readonly QuestionRow[];
