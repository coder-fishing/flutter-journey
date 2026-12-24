import type { QuestionRow } from '../question-row';

export const questions = [
  [
    "adaptive-switch", "material-cupertino",
    "Bạn muốn công tắc mang kiểu phù hợp nền tảng trong một MaterialApp. Cách nào phù hợp?",
    [
      "Đổi MaterialApp sang CupertinoApp mỗi khi bấm",
      "Dùng Switch.adaptive và giữ callback quản lý giá trị",
      "Thay đổi toàn bộ ColorScheme khi chạy iOS",
      "Dùng cùng một ảnh công tắc tĩnh cho mọi trạng thái",
    ],
    "b", "Switch.adaptive chọn kiểu theo nền tảng. Giá trị và callback vẫn do màn hình quản lý.",
  ],
  [
    "row-remaining-space", "row-column-stack",
    "Trong một Row có chiều rộng hữu hạn, tên dài cần co lại còn giá giữ nguyên. Nên bọc phần nào bằng Expanded?",
    [
      "Toàn bộ Row",
      "Khoảng cách giữa hai nhãn",
      "Nhãn giá",
      "Nhãn tên sản phẩm",
    ],
    "d", "Row đo các con không linh hoạt trước, rồi cấp phần còn lại cho Expanded chứa tên.",
  ],
  [
    "constraint-parent", "layout-constraints",
    "Cha buộc một hộp rộng đúng 320 px. SizedBox(width: 600) bên trong có thể rộng bao nhiêu?",
    [
      "320 px",
      "600 px",
      "920 px",
      "Tùy vào số ký tự trong Text",
    ],
    "a", "Kích thước phải thỏa constraint từ cha. SizedBox không vượt qua chiều rộng cố định đã được cấp.",
  ],
  [
    "sidebar-width", "responsive-adaptive",
    "Cửa sổ rộng nhưng panel sản phẩm nằm trong sidebar hẹp. Đo gì để chọn số cột?",
    [
      "Độ phân giải vật lý của màn hình",
      "ThemeData.platform",
      "maxWidth từ LayoutBuilder ngay trong vùng sản phẩm",
      "Chiều rộng cửa sổ từ MediaQuery cho cả app",
    ],
    "c", "LayoutBuilder cung cấp constraint tại đúng vị trí, phản ánh không gian mà panel thực sự nhận.",
  ],
  [
    "theme-pair", "theme-data",
    "Một nút tự tạo dùng nền colorScheme.primary. Nên lấy màu chữ từ vai trò nào?",
    [
      "onPrimary",
      "onSurface",
      "surfaceTint",
      "primaryContainer",
    ],
    "a", "onPrimary là màu nội dung đi cùng nền primary trong cùng ColorScheme.",
  ],
  [
    "sliver-scroll", "lists-slivers",
    "Bạn muốn thanh tiêu đề ghim và danh sách dài cuộn cùng nhau. Chọn cấu trúc nào?",
    [
      "Column chứa tất cả hàng và một AppBar thường",
      "Hai ListView có controller riêng",
      "CustomScrollView chứa SliverAppBar và SliverList",
      "Stack chứa hàng cố định ngoài viewport",
    ],
    "c", "Các sliver trong một CustomScrollView chia sẻ vị trí cuộn. SliverList có thể dựng hàng theo nhu cầu.",
  ],
  [
    "implicit-animation", "basic-animation",
    "Card thay chiều cao theo biến expanded, với duration và curve cố định. Widget nào tự chuyển giữa hai chiều cao?",
    [
      "AnimatedContainer",
      "LayoutBuilder",
      "ValueListenableBuilder",
      "RepaintBoundary",
    ],
    "a", "AnimatedContainer nội suy các thuộc tính được hỗ trợ từ giá trị đang hiển thị đến đích mới.",
  ],
  [
    "stack-position", "row-column-stack",
    "Bạn muốn phủ nhãn Giảm giá lên góc phải của ảnh. Cách ghép nào phù hợp?",
    [
      "Row và Expanded phía sau ảnh",
      "Stack có ảnh và nhãn được đặt bằng Positioned",
      "Wrap có hai con tự xuống dòng",
      "Column căn giữa hai con",
    ],
    "b", "Stack cho phép xếp chồng. Positioned đặt nhãn theo các cạnh của Stack.",
  ],
  [
    "unbounded-flex", "layout-constraints",
    "Vì sao Expanded thường báo lỗi trong Column nằm trong ListView cuộn dọc?",
    [
      "Vì Column không hỗ trợ bất kỳ child linh hoạt nào",
      "Vì ListView không cho chứa Column",
      "Vì constraint theo trục dọc có thể không có giới hạn để chia phần còn lại",
      "Vì Expanded chỉ được dùng cho chữ",
    ],
    "c", "Trong trục cuộn, Column có thể nhận maxHeight vô hạn. Expanded cần phần không gian hữu hạn để phân chia.",
  ],
  [
    "dark-theme", "theme-data",
    "Muốn MaterialApp dùng theme sáng hoặc tối theo thiết lập hệ thống. Chọn cách nào?",
    [
      "Đặt themeMode luôn là ThemeMode.light",
      "Tạo hai MaterialApp cùng lúc",
      "Đổi màu từng Text khi đọc kích thước cửa sổ",
      "Khai báo theme, darkTheme và ThemeMode.system",
    ],
    "d", "ThemeMode.system cho MaterialApp chọn theme phù hợp với độ sáng của hệ thống.",
  ],
] satisfies readonly QuestionRow[];
