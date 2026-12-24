import type { QuestionRow } from '../question-row';

export const questions = [
  [
    "scope-state", "local-global-state",
    "Panel lọc chỉ mở hoặc đóng ở một màn, còn giỏ dùng ở nhiều màn. Nên đặt hai trạng thái ở đâu?",
    [
      "Cả hai trong biến tĩnh",
      "Cả hai trong widget danh sách",
      "Panel trong state của màn, giỏ ở phạm vi dùng chung",
      "Panel trong provider toàn app, giỏ trong biến cục bộ của một lần build",
    ],
    "c", "Chọn phạm vi nhỏ đủ dùng. Trạng thái giỏ thuộc phạm vi có thể truy cập từ các màn cần nó.",
  ],
  [
    "notifier-list", "notifiers",
    "ValueNotifier chứa một List thường. Sửa danh sách thế nào để setter nhận biết giá trị mới?",
    [
      "Gọi selected.value.add(id)",
      "Gán selected.value = [...selected.value, id]",
      "Tạo lại ValueListenableBuilder không đổi value",
      "Đọc selected.value hai lần",
    ],
    "b", "Gán danh sách mới đi qua setter. Thay đổi tại chỗ trên cùng danh sách không tự phát thông báo.",
  ],
  [
    "inherited-dependency", "inherited-widget",
    "Nhãn giá cần dựng lại khi CurrencyScope đổi đồng tiền. Lookup nào đăng ký phụ thuộc?",
    [
      "findAncestorWidgetOfExactType",
      "Tìm giá trị bằng biến tĩnh",
      "context.widget",
      "dependOnInheritedWidgetOfExactType",
    ],
    "d", "Lookup này đăng ký quan hệ phụ thuộc. Scope dùng updateShouldNotify để quyết định thông báo khi dữ liệu đổi.",
  ],
  [
    "scanner-effect", "hooks-state-effect",
    "Khi scanner đầu vào có thể đổi, cách nào giữ đúng một subscription trên nguồn hiện tại?",
    [
      "Dùng useEffect với khóa scanner và trả hàm hủy subscription",
      "Gọi useEffect chỉ trong nhánh if khác nhau giữa các lần build",
      "Để khóa rỗng cho dù scanner có đổi",
      "Lắng nghe trong build và không hủy",
    ],
    "a", "Khóa scanner khiến effect được thiết lập lại khi nguồn đổi. Cleanup giải phóng subscription trước đó.",
  ],
  [
    "memo-ref", "hooks-memo",
    "Cần nhớ thời điểm lần bấm mới nhất để ghi phân tích, UI không dùng giá trị đó. Hook nào phù hợp?",
    [
      "useMemoized tính lại ở mọi build",
      "useRef",
      "useState để luôn dựng lại",
      "useEffect với khóa rỗng để lấy lần bấm cuối",
    ],
    "b", "useRef giữ một đối tượng có thể chỉnh sửa qua nhiều lần build. Cập nhật giá trị ref không tự dựng lại widget.",
  ],
  [
    "independent-hooks", "custom-hooks",
    "Hai HookWidget gọi cùng useSelectedId. Nếu mỗi widget chọn một ID, kết quả nào đúng?",
    [
      "Một lựa chọn ghi đè lựa chọn kia",
      "Cả hai bắt buộc dùng provider toàn app",
      "Mỗi widget giữ lựa chọn riêng",
      "Hook chỉ chạy ở widget được dựng đầu tiên",
    ],
    "c", "Custom hook dùng chung logic. Trạng thái được giữ riêng theo widget và vị trí gọi.",
  ],
  [
    "async-provider", "riverpod",
    "Màn catalog cần phân biệt đang tải, có dữ liệu và lỗi khi gọi API. AsyncNotifierProvider cung cấp kiểu nào cho UI theo dõi?",
    [
      "BuildContext",
      "ValueKey",
      "NavigatorState",
      "AsyncValue",
    ],
    "d", "AsyncValue biểu diễn trạng thái bất đồng bộ để UI chọn cách hiển thị phù hợp.",
  ],
  [
    "hooks-and-ref", "hook-consumer",
    "Trong TodoSearch, query thuộc màn hiện tại và danh sách Todo dùng chung. Cách đọc nào đúng?",
    [
      "useState cho query, ref.watch cho danh sách",
      "ref.read cho danh sách đang hiển thị để nhận mọi thay đổi",
      "useRef cho query và mong UI tự cập nhật",
      "Tạo lại repository mỗi lần nhập một ký tự",
    ],
    "a", "useState cập nhật phần lọc khi query đổi. ref.watch khiến widget nhận danh sách mới từ provider.",
  ],
  [
    "provider-test", "dependency-injection",
    "Muốn kiểm tra CreateTodo mà không gọi API. Nên chuẩn bị gì?",
    [
      "Đổi Dio thành một singleton test trong use case",
      "Đổi endpoint production trong quá trình chạy test",
      "Override repository provider bằng fake trong container của ca kiểm thử",
      "Thay toàn bộ widget thành placeholder",
    ],
    "c", "Constructor của use case nhận repository. Provider override thay dependency trong test mà vẫn chạy logic thật của use case.",
  ],
  [
    "memo-key", "hooks-memo",
    "Khi callback đọc một giá trị có thể đổi qua từng build, nên làm gì nếu giữ callback bằng useCallback?",
    [
      "Để khóa rỗng để callback tự đọc lại mọi biến captured",
      "Đưa giá trị đó vào danh sách khóa",
      "Chuyển callback thành biến static",
      "Gọi callback trước khi màn hình build xong",
    ],
    "b", "Khóa đổi tạo callback mới với dữ liệu được capture từ lần build hiện tại.",
  ],
] satisfies readonly QuestionRow[];
