import type { MaterialRow } from '../material';

export const interaction = [
  {
    "id": "events-gestures",
    "definition": "GestureDetector chuyển chuỗi pointer events thành thao tác có nghĩa như tap, kéo hoặc nhấn giữ.",
    "theory": [
      "### Từ lần chạm đến phần tử nhận sự kiện",
      "Khi con trỏ chạm xuống, Flutter xác định các phần tử ở vị trí đó bằng hit test. `Listener` có thể quan sát sự kiện con trỏ thô. `GestureDetector` nhận biết thao tác ở mức cao hơn, như tap, kéo hoặc nhấn giữ, và gọi callback tương ứng khi nhận diện được thao tác.",
      "### Vì sao kéo qua ảnh có thể không mở chi tiết?",
      "Nếu ảnh nằm trong `ListView`, cả nhận diện tap của ảnh và nhận diện cuộn dọc có thể theo dõi cùng chuỗi sự kiện. Gesture arena phân xử dựa trên cách thao tác diễn ra. Nhấc tay sau một lần chạm ngắn có thể gọi `onTap`, còn kéo theo chiều dọc có thể được hiểu là cuộn danh sách.",
      "### Dùng một hành động cho nhiều cách tương tác",
      "Gắn việc mở chi tiết vào một callback. Với thành phần đóng vai trò nút, cân nhắc dùng nút Flutter chuẩn để có hỗ trợ focus, bàn phím và ngữ nghĩa. Nếu xây thành phần từ ảnh như trong ví dụ, hãy đặt nhãn có nghĩa cho trình đọc màn hình và kiểm tra thao tác bằng bàn phím nếu chạy trên web.",
      "**Đọc bản gốc**  \n[Taps, drags, and other gestures](https://docs.flutter.dev/ui/interactivity/gestures)",
    ].join("\n\n"),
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
    "theory": [
      "### Một bộ điều khiển giữ nhiều hơn chuỗi ký tự",
      "`TextEditingController.value` chứa văn bản, vùng chọn và vùng đang được bộ gõ soạn. Khi người dùng nhập, `TextField` cập nhật controller. Khi chương trình sửa controller, ô nhập phản ánh thay đổi. Điều này cho phép điền tên sản phẩm sẵn có, đọc bản nháp khi lưu hoặc xử lý nút xóa nội dung.",
      "### Giữ controller qua các lần dựng lại",
      "Khởi tạo controller một lần trong `State` với tên ban đầu, như ví dụ. Nếu tạo lại trong `build()`, tên mới nhập có thể bị ghi đè và vị trí con trỏ có thể đổi khi màn hình dựng lại. Gọi `dispose()` khi màn hình không còn sử dụng controller.",
      "### Cập nhật nội dung mà vẫn đặt được con trỏ",
      "Gán `controller.text` sẽ xóa vùng chọn và vùng soạn thảo hiện có. Khi cần thay giá trị và đặt con trỏ cùng lúc, cập nhật `controller.value` với vùng chọn hợp lệ. Nếu muốn định dạng khi nhập, dùng `TextInputFormatter` để hạn chế xung đột với bộ gõ, nhất là khi người dùng đang ghép dấu tiếng Việt.",
      "**Đọc bản gốc**  \n[TextEditingController](https://api.flutter.dev/flutter/widgets/TextEditingController-class.html)",
    ].join("\n\n"),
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
    "theory": [
      "### Form tập hợp trạng thái của các trường",
      "`Form` nhóm các trường có thể kiểm tra như `TextFormField`. Mỗi `validator` trả một thông báo nếu dữ liệu chưa hợp lệ hoặc `null` nếu hợp lệ. Khi bấm lưu trong ví dụ, `FormState.validate()` gọi các validator và cập nhật thông báo ngay tại những ô đang lỗi.",
      "### Kiểm tra điều kiện ở đúng thời điểm",
      "Ví dụ dùng `int.tryParse()` sau khi bỏ khoảng trắng ở hai đầu rồi kiểm tra giá lớn hơn 0. Khi gửi biểu mẫu, chỉ gọi lưu nếu mọi trường hợp lệ. Nếu cần kiểm tra sớm hơn, `AutovalidateMode.onUserInteraction` cho phép hiển thị lỗi sau khi người dùng đã bắt đầu thao tác.",
      "### Tách kiểm tra tại chỗ và phản hồi từ máy chủ",
      "Điều kiện như giá nguyên dương có thể kiểm tra ngay trong validator. Điều kiện như mã sản phẩm đã tồn tại thường cần gọi API sau khi kiểm tra tại chỗ thành công. Hãy giữ nội dung người dùng đã nhập nếu API từ chối và đưa thông báo về đúng trường để họ sửa.",
      "**Đọc bản gốc**  \n[Build a form with validation](https://docs.flutter.dev/cookbook/forms/validation)",
    ].join("\n\n"),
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
    "theory": [
      "### Focus xác định nơi nhận bàn phím",
      "Flutter duy trì cây focus bên cạnh cây widget. Các sự kiện bàn phím bắt đầu ở node có primary focus và có thể truyền lên tổ tiên nếu node chưa xử lý chúng. Với form đăng nhập, ô có focus là nơi nhận các ký tự vừa gõ.",
      "### Chuyển đến ô cụ thể hoặc theo thứ tự",
      "Ví dụ gọi `passwordFocus.requestFocus()` khi người dùng hoàn tất ô email để chuyển thẳng đến mật khẩu. Nếu hành động chỉ cần đi tới trường tiếp theo theo thứ tự hiện có, có thể dùng `FocusScope.of(context).nextFocus()`. Kiểm tra cả thao tác Next trên bàn phím điện thoại lẫn thứ tự Tab trên web.",
      "### Sở hữu FocusNode theo vòng đời của form",
      "Khai báo node trong `State`, truyền nó vào `TextField` và gọi `dispose()` khi form bị tháo. Việc tái sử dụng cùng node qua các lần dựng lại giúp giữ chỗ nhập khi phần khác của màn hình thay đổi. Với một form nhiều vùng, `FocusTraversalGroup` có thể giúp định nghĩa cách di chuyển trong từng nhóm.",
      "**Đọc bản gốc**  \n[Understanding Flutter’s keyboard focus system](https://docs.flutter.dev/ui/interactivity/focus)",
    ].join("\n\n"),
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
    "theory": [
      "### Chọn thành phần theo việc cần người dùng làm",
      "Dùng dialog để hỏi trước khi xóa, modal bottom sheet để đưa ra nhóm lựa chọn ở cạnh dưới, và `SnackBar` để báo kết quả ngắn. Dialog và modal sheet chặn tương tác với nội dung phía sau trong lúc mở. `SnackBar` cho người dùng tiếp tục thao tác, và có thể kèm hành động như Hoàn tác.",
      "### Nhận kết quả khi đóng",
      "`showDialog<bool>` trả về một `Future<bool?>`. Trong ví dụ, nút Xóa đóng dialog với `true`. Đóng bằng cách quay lại hoặc chạm ngoài có thể trả `null`. Chỉ gọi repository khi nhận `true`, rồi kiểm tra `context.mounted` trước khi dùng lại context sau mỗi lần chờ.",
      "### Dùng đúng context để đóng và thông báo",
      "Dùng context trong builder để đóng route của dialog. Khi màn hình có nhiều `Navigator`, kiểm tra dialog được đẩy vào Navigator nào trước khi chọn nơi gọi `pop`. Sau khi xóa thành công, dùng `ScaffoldMessenger` của màn hình để thông báo hiển thị trong phạm vi mong muốn.",
      "**Đọc bản gốc**  \n[showDialog](https://api.flutter.dev/flutter/material/showDialog.html) · [showModalBottomSheet](https://api.flutter.dev/flutter/material/showModalBottomSheet.html) · [ScaffoldMessenger](https://api.flutter.dev/flutter/material/ScaffoldMessenger-class.html)",
    ].join("\n\n"),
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
    "theory": [
      "### Route là màn hình trong ngăn xếp điều hướng",
      "`Navigator.push()` đưa route lên ngăn xếp và `pop()` lấy route trên cùng ra. `GoRouter` dùng URL và cấu hình route để xác định những màn hình cần hiển thị. Với ví dụ có route chi tiết nằm dưới route danh sách, `/products/42` xác định đích và quan hệ giữa hai màn hình.",
      "### Chọn go hoặc push theo luồng thao tác",
      "`context.go('/products/42')` chuyển đến địa chỉ và dựng ngăn xếp theo các route khớp. `context.push('/products/42')` thêm màn hình vào ngăn xếp đang có để người dùng có thể trở về luồng vừa mở. Nếu làm web, hãy thử cả nút Back và Forward của trình duyệt vì điều hướng kiểu `push` có các giới hạn về lịch sử trên web.",
      "### Để link hoạt động khi mở trực tiếp",
      "Lấy ID từ `pathParameters` rồi đọc sản phẩm theo ID. Nhờ vậy, khi người dùng mở link `/products/42` ở tab mới, màn hình vẫn biết phải tải sản phẩm nào. Hãy xử lý cả ID không hợp lệ và sản phẩm không còn tồn tại, thay vì giả định màn hình chi tiết luôn được mở từ danh sách.",
      "**Đọc bản gốc**  \n[Điều hướng trong Flutter](https://docs.flutter.dev/ui/navigation) · [Cách dùng go và push trong go_router](https://pub.dev/documentation/go_router/latest/topics/Navigation-topic.html)",
    ].join("\n\n"),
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
