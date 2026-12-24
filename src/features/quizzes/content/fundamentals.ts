import type { QuestionRow } from '../question-row';

export const questions = [
  [
    "widget-config", "widget-tree",
    "Số lượng trong kho đổi về 0. Cách nào để thẻ sản phẩm hiện nhãn Hết hàng?",
    [
      "Sửa trực tiếp danh sách con của Card đã tạo",
      "Cập nhật dữ liệu rồi dựng lại cây widget có nhãn tương ứng",
      "Tạo lại toàn bộ MaterialApp bằng một key mới",
      "Gọi phương thức paint trên Text cũ",
    ],
    "b", "Widget là cấu hình bất biến. Lần build mới mô tả giao diện dựa trên số lượng hiện tại.",
  ],
  [
    "reusable-input", "reusable-widget",
    "Danh sách và trang chi tiết dùng cùng kiểu tên sản phẩm nhưng số dòng khác nhau. Nên thiết kế thế nào?",
    [
      "Sao chép TextStyle sang cả hai màn hình",
      "Đọc kích thước màn hình để suy ra loại trang",
      "Tạo tham số maxLines và lấy kiểu chữ từ Theme",
      "Đưa số dòng vào biến toàn cục",
    ],
    "c", "Constructor nhận khác biệt cụ thể giữa hai nơi dùng, còn Theme cung cấp kiểu chữ chung.",
  ],
  [
    "stateless-rebuild", "stateless-widget",
    "Khi nào StockLabel là StatelessWidget có thể đổi chữ?",
    [
      "Chỉ khi gọi setState ngay bên trong StockLabel",
      "Khi giá trị count mà widget cha truyền thay đổi",
      "Chỉ khi app khởi động lại",
      "Khi gán lại trường final count của instance cũ",
    ],
    "b", "Widget cha có thể cấp cấu hình mới. StatelessWidget không sở hữu State riêng nhưng vẫn có thể build lại.",
  ],
  [
    "context-position", "build-context",
    "Một widget vừa trả về Theme bao quanh Text. Cách nào để đoạn code dựng Text đọc được Theme mới?",
    [
      "Đặt Builder bên trong Theme và dùng context của Builder",
      "Dùng lại context phía trên Theme",
      "Lưu context của MaterialApp trong biến toàn cục",
      "Gọi Theme.of hai lần với context cũ",
    ],
    "a", "Tra cứu bắt đầu từ vị trí của context trong cây. Context của Builder ở dưới Theme mới.",
  ],
  [
    "stable-key", "const-key",
    "Thêm Todo mới vào đầu danh sách. Key nào giúp trạng thái checkbox đi theo đúng Todo?",
    [
      "Dùng index hiện tại",
      "Dùng thời điểm build cho mỗi hàng",
      "Dùng cùng một ValueKey cho cả danh sách",
      "Dùng ValueKey theo ID ổn định của mỗi Todo",
    ],
    "d", "ID ổn định cho Flutter đối chiếu từng hàng cùng cấp khi thứ tự thay đổi.",
  ],
  [
    "state-ownership", "stateful-widget",
    "Màn hình có nút tăng số lần đọc. Biến đếm cục bộ nên nằm ở đâu?",
    [
      "Trong trường có thể sửa của StatefulWidget",
      "Trong một biến cục bộ khai báo lại ở mỗi build",
      "Trong State của widget sở hữu bộ đếm",
      "Trong ThemeData của app",
    ],
    "c", "State giữ dữ liệu cục bộ giữa các lần build, còn StatefulWidget giữ cấu hình bất biến.",
  ],
  [
    "async-set-state", "set-state",
    "Sau khi chờ repository lưu Todo, nên cập nhật UI thế nào?",
    [
      "Chờ tác vụ bên ngoài setState, kiểm tra mounted rồi gán trong callback đồng bộ",
      "Đặt toàn bộ tác vụ await trong callback setState",
      "Đổi biến rồi gọi build trực tiếp",
      "Đặt lệnh lưu trong build để Flutter tự gọi",
    ],
    "a", "Callback setState chạy đồng bộ. Kiểm tra mounted vì widget có thể đã bị tháo trong lúc chờ.",
  ],
  [
    "lifecycle-subscription", "widget-lifecycle",
    "Widget cha thay scanner nhưng State của màn hình vẫn được giữ. Ở đâu nên thay subscription cũ?",
    [
      "Trong mỗi lần build bất kể scanner có đổi",
      "Trong dispose sau khi màn hình đã đóng",
      "Trong createState của cấu hình mới",
      "Trong didUpdateWidget khi phát hiện scanner đổi",
    ],
    "d", "didUpdateWidget nhận cấu hình cũ. Đây là nơi đối chiếu nguồn và thay subscription nếu cần.",
  ],
  [
    "render-tree-role", "element-render-tree",
    "Cây nào đảm nhận bố cục và vẽ nội dung trong Flutter?",
    [
      "Widget Tree",
      "RenderObject Tree",
      "Focus Tree",
      "Cây các route của Navigator",
    ],
    "b", "Widget mô tả cấu hình, Element giữ vị trí và liên kết, còn RenderObject thực hiện bố cục và vẽ.",
  ],
  [
    "reload-initializer", "hot-reload",
    "Bạn đổi giá trị khởi tạo của bộ đếm Dart và muốn chạy lại main cùng initState. Thao tác nào phù hợp?",
    [
      "Hot reload",
      "Bấm lại nút tăng",
      "Hot restart",
      "Chỉ lưu file mà không reload",
    ],
    "c", "Hot restart khởi động lại phần Dart và tạo lại state trong bộ nhớ. Hot reload không chạy lại main hay initState.",
  ],
] satisfies readonly QuestionRow[];
