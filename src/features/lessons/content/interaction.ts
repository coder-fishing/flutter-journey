import type { MaterialRow } from '../material';

export const interaction = [
  {
    "id": "events-gestures",
    "definition": "GestureDetector chuyển chuỗi pointer events thành thao tác có nghĩa như tap, kéo hoặc nhấn giữ.",
    "theory": "Hit test chọn các vùng nhận pointer. Khi nhiều recognizer tranh nhau một chuỗi, gesture arena quyết định recognizer thắng tùy chuyển động và quy tắc của loại thao tác.",
    "use": "Cho phép mở chi tiết khi nhấp ảnh sản phẩm.",
    "code": "Semantics(button: true, child: GestureDetector(\n  onTap: openDetails,\n  child: ExcludeSemantics(child: Image.network(url)),\n));",
    "explain": "Semantics bổ sung vai trò nút. Với UI cần hỗ trợ bàn phím và focus, ưu tiên nút Material có sẵn.",
    "result": "Một tap hợp lệ gọi openDetails một lần.",
    "mistake": "Dùng cả onTap và onPointerUp cho cùng hành động có thể gọi hai lần.",
    "task": "Thử dùng IconButton để mở chi tiết.",
    "expected": "Mở được bằng chạm, Enter và Space khi có focus.",
    "solution": "Đặt tooltip và onPressed trên IconButton.",
    "summary": "Chọn abstraction gesture hoặc button đúng với mục đích và accessibility.",
    "source": "https://docs.flutter.dev/ui/interactivity/gestures",
    "rn": [
      "Pressable cũng chuyển chạm thành hành động cấp cao.",
      "Cạnh tranh giữa recognizer của Flutter dùng gesture arena. React Native có responder system riêng.",
      "<Pressable accessibilityRole=\"button\" onPress={openDetails}><Image source={{ uri: url }} /></Pressable>;"
    ]
  },
  {
    "id": "text-controller",
    "definition": "TextEditingController sở hữu TextEditingValue, gồm text, selection và composing range.",
    "theory": "TextField cập nhật controller từ input system và lắng nghe chiều ngược lại để hiển thị thay đổi lập trình. State tạo controller một lần và dispose khi tháo màn hình.",
    "use": "Điền tên nháp vào form chỉnh sửa sản phẩm.",
    "code": "late final name = TextEditingController(text: widget.initialName);\n@override\nvoid dispose() {\n  name.dispose();\n  super.dispose();\n}\n// Trong build: TextField(controller: name)",
    "explain": "Controller giữ text và vị trí con trỏ xuyên rebuild của màn hình.",
    "result": "Form mở với tên nháp và giữ nội dung khi widget cha rebuild.",
    "mistake": "Sửa composing range trong listener có thể xung đột với IME. Định dạng input bằng TextInputFormatter.",
    "task": "Thêm nút xóa chỉ hiện khi có nội dung.",
    "expected": "Nút biến mất ngay sau khi xóa.",
    "solution": "Dùng ValueListenableBuilder<TextEditingValue> theo dõi name và gọi name.clear().",
    "summary": "Đặt controller ở scope sở hữu input và hủy đúng lúc.",
    "source": "https://api.flutter.dev/flutter/widgets/TextEditingController-class.html",
    "rn": [
      "Controlled TextInput cũng đồng bộ text vào state.",
      "React Native thường truyền value và onChangeText. Controller Flutter còn giữ selection và composing trong một giá trị.",
      "const [name, setName] = useState(initialName);\nreturn <TextInput value={name} onChangeText={setName} />;"
    ]
  },
  {
    "id": "form-validation",
    "definition": "Form nhóm nhiều FormField để kiểm tra và lưu dữ liệu nhất quán trước khi submit.",
    "theory": "FormState.validate gọi validator của từng field, cập nhật error text và trả về false nếu có lỗi. Kiểm tra bất đồng bộ phía server nên chạy sau kiểm tra cục bộ.",
    "use": "Yêu cầu giá dương trước khi lưu sản phẩm.",
    "code": "final formKey = GlobalKey<FormState>();\n// Gắn formKey vào Form và validator sau vào TextFormField.\nString? validatePrice(String? text) {\n  final price = int.tryParse(text?.trim() ?? '');\n  return price != null && price > 0 ? null : 'Nhập giá nguyên dương';\n}\nvoid submit() {\n  if (formKey.currentState?.validate() ?? false) saveProduct();\n}",
    "explain": "Validator trả null khi hợp lệ, chuỗi lỗi khi không hợp lệ.",
    "result": "Form chặn giá rỗng, âm và sai định dạng.",
    "mistake": "Tạo GlobalKey mới trong build làm mất trạng thái Form. Giữ key trong State.",
    "task": "Thêm giới hạn giá tối đa và kiểm tra lỗi trùng mã từ server.",
    "expected": "Lỗi giới hạn xuất hiện ngay, lỗi mã xuất hiện sau khi server phản hồi.",
    "solution": "Giữ validator đồng bộ và map lỗi server thành nội dung lỗi của field.",
    "summary": "Validation cục bộ cho phản hồi nhanh, quy tắc server bảo vệ dữ liệu thật.",
    "source": "https://docs.flutter.dev/cookbook/forms/validation",
    "rn": [
      "React Native có thể gom lỗi form khi submit.",
      "Core TextInput không có FormState validator như Flutter. Có thể dùng thư viện hoặc tự quản lý lỗi.",
      "const submit = () => {\n  const valid = /^\\d+$/.test(price) && Number(price) > 0;\n  if (valid) saveProduct(); else setError('Nhập giá nguyên dương');\n};"
    ]
  },
  {
    "id": "focus-node",
    "definition": "FocusNode là đối tượng lâu bền đại diện cho một điểm nhận tương tác bàn phím trong focus tree.",
    "theory": "FocusManager giữ primary focus. Khi người dùng chuyển trường, traversal policy chọn node kế tiếp. State sở hữu node cần dispose khi không dùng nữa.",
    "use": "Chuyển từ ô email sang ô mật khẩu khi nhấn Next.",
    "code": "final passwordFocus = FocusNode();\n// Trong build của State:\nColumn(children: [\n  TextField(textInputAction: TextInputAction.next, onSubmitted: (_) => passwordFocus.requestFocus()),\n  TextField(focusNode: passwordFocus, obscureText: true),\n]);",
    "explain": "Ô email yêu cầu focus cho node được gắn vào ô mật khẩu.",
    "result": "Nhấn Next chuyển con trỏ sang ô mật khẩu.",
    "mistake": "Tạo FocusNode trong build làm mất focus khi dựng lại. Khai báo trong State và dispose.",
    "task": "Thêm ô xác nhận mật khẩu và hỗ trợ Tab.",
    "expected": "Tab đi qua ba trường theo thứ tự đọc.",
    "solution": "Dùng FocusTraversalGroup cho nhóm nếu bố cục tùy chỉnh không theo thứ tự mặc định.",
    "summary": "Focus nên có chủ sở hữu và thứ tự di chuyển có thể dự đoán.",
    "source": "https://docs.flutter.dev/ui/interactivity/focus",
    "rn": [
      "Ref của TextInput có thể focus trường tiếp theo.",
      "FocusNode tham gia focus tree và traversal của Flutter, ref trỏ tới một instance TextInput.",
      "<TextInput returnKeyType=\"next\" onSubmitEditing={() => passwordRef.current?.focus()} />;"
    ]
  },
  {
    "id": "overlays",
    "definition": "Dialog, BottomSheet và SnackBar giải quyết ba nhu cầu: quyết định, thao tác theo ngữ cảnh và thông báo ngắn.",
    "theory": "Dialog và modal sheet dùng Navigator và có thể trả kết quả khi pop. ScaffoldMessenger điều phối SnackBar cho Scaffold trong scope thích hợp.",
    "use": "Xác nhận xóa Todo rồi thông báo khi xóa thành công.",
    "code": "final confirm = await showDialog<bool>(context: context, builder: (dialogContext) => AlertDialog(\n  title: const Text('Xóa công việc?'),\n  actions: [TextButton(onPressed: () => Navigator.pop(dialogContext, true), child: const Text('Xóa'))],\n));\nif (confirm != true || !context.mounted) return;\nawait repository.remove(id);\nif (context.mounted) ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Đã xóa')));",
    "explain": "Dialog trả bool. Callback đợi xóa xong rồi mới thông báo.",
    "result": "Đóng dialog không xóa dữ liệu. Chọn Xóa sẽ hiện thông báo sau khi repository thành công.",
    "mistake": "Dùng SnackBar làm xác nhận chặn thao tác sẽ không cung cấp modal semantics.",
    "task": "Thêm nút Hủy và thông báo lỗi nếu xóa thất bại.",
    "expected": "Hủy giữ nguyên Todo, lỗi hiển thị thông báo thay vì xác nhận thành công.",
    "solution": "Navigator.pop(dialogContext, false) và xử lý lỗi ngay quanh lời gọi repository.",
    "summary": "Chọn bề mặt phù hợp mức gián đoạn cần thiết.",
    "source": "https://api.flutter.dev/flutter/material/showDialog.html",
    "rn": [
      "React Native có Alert và Modal cho các tác vụ tương tự.",
      "Alert trả kết quả qua callbacks. Flutter Dialog future hoàn thành khi route bị pop.",
      "Alert.alert('Xóa công việc?', undefined, [{ text: 'Hủy' }, { text: 'Xóa', onPress: remove }]);"
    ]
  },
  {
    "id": "navigation",
    "definition": "Navigator quản lý stack route. GoRouter ánh xạ URI sang trang để hỗ trợ deep link và điều hướng khai báo.",
    "theory": "Router parse location thành danh sách page. go thay location theo cấu hình. push thêm route để người dùng có thể trở về màn hình gọi. Truyền ID qua path để deep link dựng lại được màn hình.",
    "use": "Mở sản phẩm từ URL mà vẫn có thể quay lại từ danh sách.",
    "code": "final router = GoRouter(routes: [\n  GoRoute(path: '/', builder: (_, _) => const ProductList(), routes: [\n    GoRoute(path: 'products/:id', builder: (_, route) => ProductPage(id: route.pathParameters['id']!)),\n  ]),\n]);\n// Trong ProductList: context.push('/products/42');",
    "explain": "Cấu hình đọc ID chuỗi từ URI. Màn chi tiết lấy dữ liệu theo ID.",
    "result": "Mở /products/42 trực tiếp cho cùng màn chi tiết như nhấn từ danh sách.",
    "mistake": "Chỉ đưa object qua extra làm bài toán mở deep link thiếu dữ liệu.",
    "task": "Thêm route sửa sản phẩm cùng ID và nút quay lại.",
    "expected": "Người dùng mở thẳng editor và quay lại đúng màn nguồn.",
    "solution": "Tạo route con edit và dùng push cho luồng mở từ chi tiết.",
    "summary": "URL mang danh tính, screen tải dữ liệu cần thiết.",
    "source": "https://pub.dev/packages/go_router",
    "rn": [
      "React Navigation có stack và linking config.",
      "GoRouter dựng Page list cho Navigator. React Navigation ánh xạ route state và màn hình theo navigator.",
      "navigation.push('Product', { id: '42' });\n// linking: { config: { screens: { Product: 'products/:id' } } }"
    ]
  }
] satisfies MaterialRow[];
