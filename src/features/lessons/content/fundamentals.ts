import type { MaterialRow } from '../material';

export const fundamentals = [
  {
    "id": "widget-tree",
    "definition": "Widget là mô tả bất biến của giao diện. Widget Tree ghép các mô tả nhỏ để Flutter dựng màn hình từ dữ liệu hiện tại.",
    "theory": "build trả về cấu hình con. Flutter đối chiếu cấu hình mới với Element cũ theo runtimeType và key ở cùng vị trí, rồi cập nhật RenderObject nếu cần layout hoặc paint.",
    "use": "Dựng thẻ sản phẩm từ tên và giá.",
    "code": "Widget productCard(String name, int price) => Card(\n  child: Column(children: [Text(name), Text('$price đ')]),\n);",
    "explain": "Card chịu trách nhiệm bề mặt. Column sắp xếp hai widget Text theo chiều dọc.",
    "result": "Tên và giá xuất hiện trên hai dòng trong cùng một thẻ.",
    "mistake": "Đừng sửa một widget đã tạo. Thay đổi state rồi trả về cây cấu hình mới.",
    "task": "Thêm nhãn Hết hàng khi stock bằng 0.",
    "expected": "Nhãn chỉ xuất hiện khi hết hàng.",
    "solution": "Thêm if (stock == 0) Text('Hết hàng') vào children.",
    "summary": "Widget mô tả UI, Element giữ vị trí và liên kết lâu hơn qua các lần build.",
    "source": "https://docs.flutter.dev/ui/widgets",
    "rn": [
      "JSX cũng mô tả cây UI bằng các component lồng nhau.",
      "Flutter tự layout và render qua RenderObject. React Native chuyển host components qua renderer của React Native.",
      "const Product = ({ name, price }) => <View><Text>{name}</Text><Text>{price} đ</Text></View>;"
    ]
  },
  {
    "id": "reusable-widget",
    "definition": "Widget tái sử dụng đóng gói cấu trúc hiển thị và nhận dữ liệu qua constructor để nhiều màn hình chia sẻ một thiết kế.",
    "theory": "Giữ dữ liệu đầu vào final. Dùng Theme.of(context) cho typography và màu dùng chung để widget phản ứng khi theme thay đổi.",
    "use": "Hiển thị tên sản phẩm giống nhau ở danh sách và chi tiết.",
    "code": "class ProductName extends StatelessWidget {\n  const ProductName(this.name, {super.key});\n  final String name;\n  @override\n  Widget build(BuildContext context) => Text(name, style: Theme.of(context).textTheme.titleMedium);\n}",
    "explain": "Caller chọn tên. Theme cung cấp style nên hai nơi dùng cùng một quy tắc hiển thị.",
    "result": "Cả hai màn hình đổi typography khi đổi theme.",
    "mistake": "Sao chép TextStyle ra từng màn hình khiến các màn hình lệch nhau khi cập nhật thiết kế.",
    "task": "Thêm tham số maxLines mặc định là 1.",
    "expected": "Caller truyền 2 cho màn chi tiết và tên dài có thể xuống hai dòng.",
    "solution": "Khai báo final int maxLines, thêm this.maxLines = 1 và truyền cho Text.",
    "summary": "Constructor truyền dữ liệu. Theme truyền ngữ cảnh trình bày.",
    "source": "https://docs.flutter.dev/cookbook/design/themes",
    "rn": [
      "Props đưa dữ liệu vào component và StyleSheet gom style.",
      "ThemeData có các nhóm Material chuẩn. StyleSheet.create tự nó không cung cấp theme context.",
      "const Name = ({ name }) => <Text style={styles.name}>{name}</Text>;\nconst styles = StyleSheet.create({ name: { fontSize: 16 } });"
    ]
  },
  {
    "id": "stateless-widget",
    "definition": "StatelessWidget diễn tả UI từ constructor và BuildContext. Nó phù hợp với UI mà dữ liệu được sở hữu ở nơi khác.",
    "theory": "Element gọi build ở lần gắn đầu tiên, khi cấu hình widget đổi hoặc khi dependency được theo dõi thay đổi. Widget có thể build nhiều lần dù không có State riêng.",
    "use": "Hiển thị số sản phẩm do màn hình cha truyền xuống.",
    "code": "class StockLabel extends StatelessWidget {\n  const StockLabel({required this.count, super.key});\n  final int count;\n  @override\n  Widget build(BuildContext context) => Text(count == 0 ? 'Hết hàng' : '$count sản phẩm');\n}",
    "explain": "Giá trị count quyết định nội dung. Màn hình cha xây lại với count mới khi dữ liệu kho đổi.",
    "result": "count bằng 0 hiện Hết hàng và count bằng 3 hiện 3 sản phẩm.",
    "mistake": "Gọi API trong build có thể lặp request sau mỗi rebuild. Tải dữ liệu ở lớp state rồi truyền kết quả xuống.",
    "task": "Đưa StockLabel vào màn hình có bộ đếm và nút giảm.",
    "expected": "Nhãn đổi khi số đếm về 0.",
    "solution": "Để widget cha sở hữu count và dùng setState trong callback nút.",
    "summary": "StatelessWidget có thể rebuild vì input hoặc dependency thay đổi.",
    "source": "https://api.flutter.dev/flutter/widgets/StatelessWidget-class.html",
    "rn": [
      "Function component cũng có thể trả UI từ props.",
      "React function component có thể giữ Hook state. StatelessWidget không có State object riêng.",
      "const StockLabel = ({ count }) => <Text>{count ? count + ' sản phẩm' : 'Hết hàng'}</Text>;"
    ]
  },
  {
    "id": "build-context",
    "definition": "BuildContext xác định vị trí hiện tại trong cây và cho phép widget tìm dependency hoặc tổ tiên phù hợp.",
    "theory": "Context gắn với Element. Một context bên ngoài Theme vừa được tạo chưa nhìn thấy Theme đó. Builder cung cấp context cho node con sau khi nó được gắn dưới Theme.",
    "use": "Áp theme riêng cho một thẻ sản phẩm.",
    "code": "Widget themedName() => Theme(\n  data: ThemeData(colorSchemeSeed: Colors.indigo),\n  child: Builder(builder: (context) {\n    return Text('Tai nghe', style: TextStyle(color: Theme.of(context).colorScheme.primary));\n  }),\n);",
    "explain": "Lookup đi lên từ Builder tới Theme gần nhất.",
    "result": "Text lấy màu indigo từ Theme bao ngoài.",
    "mistake": "Sau await, kiểm tra context.mounted trước khi điều hướng vì Element có thể đã bị tháo.",
    "task": "Bọc thêm Theme màu cam quanh themedName.",
    "expected": "Text vẫn dùng Theme indigo gần nhất.",
    "solution": "Xóa Theme trong themedName và chạy lại để quan sát lúc lookup lấy màu cam.",
    "summary": "Vị trí của context quyết định dependency nhìn thấy.",
    "source": "https://api.flutter.dev/flutter/widgets/BuildContext-class.html",
    "rn": [
      "React Context cũng lấy provider gần nhất.",
      "BuildContext biểu diễn Element và còn dùng cho Navigator hoặc MediaQuery. React useContext nhận một Context cụ thể.",
      "const Name = () => <Text style={{ color: useContext(ThemeContext).accent }}>Tai nghe</Text>;"
    ]
  },
  {
    "id": "const-key",
    "definition": "const có thể tái sử dụng instance bất biến. Key biểu diễn danh tính của widget giữa các lần đối chiếu con cùng cấp.",
    "theory": "Flutter có thể bỏ qua cập nhật một cấu hình con đã dùng lại. Khi item đổi thứ tự, ValueKey theo ID cho phép Flutter nối Element và State với đúng item.",
    "use": "Sắp xếp lại hàng Todo có checkbox riêng.",
    "code": "Column(children: [\n  const Text('Việc cần làm'),\n  for (final todo in todos) TodoRow(key: ValueKey(todo.id), todo: todo),\n]);",
    "explain": "Header dùng const. Mỗi hàng dùng ID bền vững, độc lập với vị trí.",
    "result": "Khi đổi thứ tự, trạng thái hàng đi theo Todo.",
    "mistake": "Key theo index sẽ gắn state vào vị trí khi thêm hoặc xóa đầu danh sách.",
    "task": "Chèn Todo mới vào đầu danh sách rồi đảo thứ tự.",
    "expected": "Checkbox của Todo cũ vẫn đúng.",
    "solution": "Đặt ValueKey trên TodoRow trực tiếp trong children, dùng ID từ dữ liệu.",
    "summary": "Dùng const cho cấu hình cố định và key cho danh tính cần bảo toàn.",
    "source": "https://api.flutter.dev/flutter/foundation/Key-class.html",
    "rn": [
      "React dùng key để đối chiếu phần tử trong cùng danh sách.",
      "const trong Dart liên quan tới canonicalization. const trong JavaScript chỉ khóa việc gán lại biến.",
      "todos.map(todo => <TodoRow key={todo.id} todo={todo} />);"
    ]
  },
  {
    "id": "stateful-widget",
    "definition": "StatefulWidget cung cấp cấu hình bất biến và một State object riêng để giữ dữ liệu qua các lần build.",
    "theory": "createState chạy khi Flutter cần gắn widget mới. State giữ dữ liệu qua các lần cập nhật cùng type và key. Khi bị tháo vĩnh viễn, State nhận dispose.",
    "use": "Giữ số lần người dùng đánh dấu đã đọc.",
    "code": "class Counter extends StatefulWidget {\n  const Counter({super.key});\n  @override\n  State<Counter> createState() => _CounterState();\n}\nclass _CounterState extends State<Counter> {\n  int count = 0;\n  @override\n  Widget build(BuildContext context) => TextButton(onPressed: () => setState(() => count++), child: Text('$count'));\n}",
    "explain": "Widget định nghĩa cấu hình. State cập nhật count khi nhấn nút.",
    "result": "Mỗi lần nhấn tăng số hiển thị thêm một.",
    "mistake": "Đặt count bên trong build khiến biến được tạo lại mỗi lần render.",
    "task": "Thêm nút reset.",
    "expected": "Sau reset hiển thị 0, nhấn lại hiển thị 1.",
    "solution": "Dùng callback setState(() => count = 0).",
    "summary": "Cấu hình Widget ngắn hạn, State sống theo Element.",
    "source": "https://api.flutter.dev/flutter/widgets/StatefulWidget-class.html",
    "rn": [
      "useState cũng giữ giá trị xuyên các lần render.",
      "Flutter dùng State object và phương thức lifecycle. React giữ Hook state theo vị trí hook.",
      "function Counter() {\n  const [count, setCount] = useState(0);\n  return <Button title={String(count)} onPress={() => setCount(n => n + 1)} />;\n}"
    ]
  },
  {
    "id": "set-state",
    "definition": "setState báo cho Flutter rằng dữ liệu UI của State đã đổi và cần lên lịch build.",
    "theory": "Callback chạy đồng bộ rồi Element được đánh dấu dirty. Flutter xử lý dirty Element ở frame tiếp theo, và chỉ thực hiện layout hoặc paint ở phần pipeline bị ảnh hưởng.",
    "use": "Chuyển Todo sang đã xong sau khi repository lưu thành công.",
    "code": "Future<void> markDone() async {\n  await repository.complete(todo.id);\n  if (!mounted) return;\n  setState(() => done = true);\n}",
    "explain": "Repository chạy ngoài callback. Kiểm tra mounted trước khi sửa state sau await.",
    "result": "UI chỉ đổi trạng thái khi lưu thành công.",
    "mistake": "Callback async trong setState gây lỗi vì setState cần biết lúc thay đổi đồng bộ kết thúc.",
    "task": "Hiện loading trong lúc lưu và dọn cả khi request lỗi.",
    "expected": "Nút được bật lại sau success hoặc failure.",
    "solution": "Đặt saving = true trước await rồi trả saving = false trong finally nếu mounted.",
    "summary": "Giới hạn callback ở việc cập nhật giá trị được build đọc.",
    "source": "https://api.flutter.dev/flutter/widgets/State/setState.html",
    "rn": [
      "Cả setState và setter của useState đều yêu cầu render lại UI.",
      "Flutter chạy callback đột biến đồng bộ. React setter lên lịch state mới và hỗ trợ functional update.",
      "const toggle = () => setDone(previous => !previous);"
    ]
  },
  {
    "id": "widget-lifecycle",
    "definition": "Lifecycle quy định lúc State khởi tạo, cập nhật dependency và giải phóng tài nguyên.",
    "theory": "initState chạy một lần, didChangeDependencies chạy sau đó và khi inherited dependency đổi. didUpdateWidget nhận cấu hình cũ khi widget thay đổi. dispose kết thúc quyền sử dụng State.",
    "use": "Lắng nghe stream quét sản phẩm trong một màn hình.",
    "code": "late final StreamSubscription<String> subscription;\n@override\nvoid initState() {\n  super.initState();\n  subscription = scanner.codes.listen((code) => setState(() => lastCode = code));\n}\n@override\nvoid dispose() {\n  subscription.cancel();\n  super.dispose();\n}",
    "explain": "Lớp State sở hữu subscription nên bắt đầu và hủy cùng lifecycle của màn hình.",
    "result": "Rời màn hình sẽ ngừng nhận dữ liệu quét.",
    "mistake": "Đăng ký trong build tạo nhiều listener. Nếu scanner là input có thể đổi, đổi subscription trong didUpdateWidget.",
    "task": "Cho phép truyền scanner mới từ widget cha.",
    "expected": "Scanner cũ ngừng gửi cập nhật sau khi đổi.",
    "solution": "Tách logic attach và gọi cancel trước khi attach trong didUpdateWidget nếu scanner đổi.",
    "summary": "Ghép mỗi tài nguyên với bước khởi tạo, cập nhật và cleanup.",
    "source": "https://api.flutter.dev/flutter/widgets/State-class.html",
    "rn": [
      "useEffect phối hợp đăng ký và cleanup theo dependency.",
      "React effect chạy sau commit. initState và didUpdateWidget chạy trong lifecycle của Flutter State.",
      "useEffect(() => {\n  const subscription = scanner.subscribe(setLastCode);\n  return () => subscription.unsubscribe();\n}, [scanner]);"
    ]
  },
  {
    "id": "element-render-tree",
    "definition": "Element giữ cấu hình, vị trí và lifecycle của widget. RenderObject thực hiện layout, paint và hit testing.",
    "theory": "Widget build tạo cấu hình mới. Element cập nhật con bằng type và key. RenderObject nhận constraint từ cha, báo size và được nhà bố cục định vị trước khi paint.",
    "use": "Đọc đường đi từ SizedBox đến hình chữ nhật được paint.",
    "code": "const SizedBox(width: 120, height: 56, child: ColoredBox(color: Colors.indigo));\n// Gọi debugDumpRenderTree() trong debug để xem render tree.",
    "explain": "SizedBox đưa constraint mong muốn trong phạm vi cha cho phép. ColoredBox paint màu lên vùng được cấp.",
    "result": "Vùng 120 × 56 nếu cha chấp nhận kích thước đó.",
    "mistake": "Không phải mọi Widget đều tạo RenderObject. StatelessWidget có thể trả về nhiều widget cấu thành.",
    "task": "Đặt ví dụ vào parent có kích thước chặt 90 × 40.",
    "expected": "Kích thước thực theo constraint của parent.",
    "solution": "Quan sát Layout Explorer hoặc thêm LayoutBuilder tại vị trí phù hợp.",
    "summary": "Ba cây giúp tách cấu hình, danh tính và công việc render.",
    "source": "https://docs.flutter.dev/resources/architectural-overview",
    "rn": [
      "React Native cũng tách cây React và host layout.",
      "Shadow Tree của Fabric dùng Yoga và commit riêng, khác với Element và pipeline RenderObject của Flutter.",
      "<View style={{ width: 120, height: 56, backgroundColor: 'indigo' }} />;"
    ]
  },
  {
    "id": "hot-reload",
    "definition": "Hot reload cập nhật Dart code trong tiến trình debug và rebuild UI, thường giữ state. Hot restart chạy lại Dart app và khởi tạo state.",
    "theory": "Khi reload, framework gọi reassemble rồi build giao diện hiện có. main và initState không được chạy lại chỉ vì reload. Thay native code thường cần khởi chạy lại ứng dụng đầy đủ.",
    "use": "Thử chỉnh nhãn bộ đếm trong khi số đếm đang là 3.",
    "code": "flutter run\n# r  hot reload\n# R  hot restart",
    "explain": "Chạy ở terminal tương tác. Sửa nhãn trong build trước khi nhấn r.",
    "result": "r cập nhật nhãn và giữ số 3. R đặt state về giá trị khởi tạo.",
    "mistake": "Sửa initial value rồi tưởng hot reload sẽ chạy lại initializer của State đang tồn tại.",
    "task": "Thay đổi default count và so sánh r với R.",
    "expected": "R dùng default mới. r giữ giá trị runtime cũ.",
    "solution": "Quan sát count trước và sau mỗi thao tác với cùng một phiên debug.",
    "summary": "Chọn reload để giữ trạng thái, restart để kiểm tra khởi tạo Dart.",
    "source": "https://docs.flutter.dev/tools/hot-reload",
    "language": "bash",
    "file": "terminal",
    "rn": [
      "Fast Refresh cũng rút ngắn vòng lặp sửa UI.",
      "Quy tắc giữ Hook state của Fast Refresh phụ thuộc module và loại thay đổi. Flutter giữ State theo cây và giới hạn cập nhật của Dart VM.",
      "export default function Counter() {\n  const [count, setCount] = useState(0);\n  return <Button title={'Tổng ' + count} onPress={() => setCount(count + 1)} />;\n}"
    ]
  }
] satisfies MaterialRow[];
