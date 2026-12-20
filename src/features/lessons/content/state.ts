import type { MaterialRow } from '../material';

export const state = [
  {
    "id": "local-global-state",
    "definition": "Local state có chủ sở hữu hẹp, như tab đang chọn. Shared state cần tồn tại hoặc được đọc ở nhiều nhánh, như giỏ hàng.",
    "theory": "Chọn scope theo dữ liệu và vòng đời. View giữ lựa chọn tạm thời. Provider chia sẻ state trong ProviderScope và có thể được ghi đè khi kiểm thử.",
    "use": "Giữ panel lọc sản phẩm ở màn hình và tổng giỏ ở nhiều trang.",
    "code": "final cartCountProvider = Provider<int>((ref) {\n  return ref.watch(cartProvider).items.length;\n});\n// PanelExpanded chỉ dùng trong màn hình, lưu bằng bool trong State.",
    "explain": "Tổng giỏ là state dẫn xuất, nên không giữ thêm bản sao có thể lệch.",
    "result": "Hai trang đọc cùng tổng giỏ. Đóng panel không tác động giỏ hàng.",
    "mistake": "Đưa mọi flag UI vào provider toàn app làm tăng liên kết và giữ state quá lâu.",
    "task": "Tách query hiển thị khỏi giỏ hàng khi đổi route.",
    "expected": "Về màn hình mới có query mặc định nhưng giỏ giữ nguyên.",
    "solution": "Giữ query trong State và đặt cartProvider ở scope phiên mua sắm.",
    "summary": "Scope state theo nơi sử dụng và vòng đời cần thiết.",
    "source": "https://docs.flutter.dev/data-and-backend/state-mgmt/ephemeral-vs-app",
    "rn": [
      "useState phù hợp state nội bộ, Context hoặc store phù hợp chia sẻ.",
      "Provider Riverpod có dependency graph và vòng đời khác React Context.",
      "const [panelOpen, setPanelOpen] = useState(false);\nconst { cart } = useContext(CartContext);"
    ]
  },
  {
    "id": "notifiers",
    "definition": "ValueNotifier báo thay đổi của một giá trị. ChangeNotifier cho object thông báo khi một nhóm thuộc tính thay đổi.",
    "theory": "ValueNotifier chỉ báo khi gán value mới khác theo equality. ValueListenableBuilder đăng ký và rebuild builder khi có thông báo. Chủ sở hữu notifier gọi dispose.",
    "use": "Hiện số sản phẩm đang chọn để xóa hàng loạt.",
    "code": "final selectedCount = ValueNotifier<int>(0);\n// Trong build:\nValueListenableBuilder<int>(\n  valueListenable: selectedCount,\n  builder: (_, count, _) => Text('$count đã chọn'),\n);\n// Sau thao tác: selectedCount.value = 2;",
    "explain": "Chỉ builder của bộ đếm nghe thay đổi thay vì rebuild cả danh sách.",
    "result": "Khi value là 2 nhãn đổi thành 2 đã chọn.",
    "mistake": "Sửa List tại chỗ trong ValueNotifier<List> không gọi setter. Tạo list mới khi đổi.",
    "task": "Thay số đếm bằng Set ID và cập nhật khi chọn/bỏ chọn.",
    "expected": "Mỗi lần sửa Set sẽ cập nhật nhãn số lượng.",
    "solution": "Gán set mới bằng collection spread và dùng length trong builder.",
    "summary": "Dùng giá trị bất biến để việc phát tín hiệu dễ kiểm tra.",
    "source": "https://api.flutter.dev/flutter/foundation/ValueNotifier-class.html",
    "rn": [
      "useSyncExternalStore đọc snapshot từ nguồn trạng thái bên ngoài React.",
      "ChangeNotifier phát tín hiệu; lớp sử dụng phải tự đọc giá trị. React yêu cầu snapshot ổn định nếu dữ liệu chưa đổi.",
      "const count = useSyncExternalStore(store.subscribe, store.getCount);"
    ]
  },
  {
    "id": "inherited-widget",
    "definition": "InheritedWidget cung cấp dữ liệu cho hậu duệ qua BuildContext và báo khi giá trị được theo dõi đổi.",
    "theory": "dependOnInheritedWidgetOfExactType đăng ký Element làm dependent. Khi ancestor được cập nhật, updateShouldNotify quyết định dependent có cần build lại.",
    "use": "Chia sẻ đơn vị tiền tệ trong nhánh catalog.",
    "code": "class CurrencyScope extends InheritedWidget {\n  const CurrencyScope({required this.code, required super.child, super.key});\n  final String code;\n  static String of(BuildContext context) => context.dependOnInheritedWidgetOfExactType<CurrencyScope>()!.code;\n  @override\n  bool updateShouldNotify(CurrencyScope oldWidget) => code != oldWidget.code;\n}",
    "explain": "Giá con gọi CurrencyScope.of trong build và được cập nhật khi code thay đổi.",
    "result": "Đổi VND sang USD làm các giá phụ thuộc scope được build lại.",
    "mistake": "Dùng lookup không đăng ký dependency cho dữ liệu UI sẽ không được báo thay đổi.",
    "task": "Bọc hai catalog với hai mã tiền khác nhau.",
    "expected": "Giá ở mỗi catalog đọc scope gần mình.",
    "solution": "Tạo hai CurrencyScope cạnh nhau, kiểm tra từng context bên trong phạm vi.",
    "summary": "InheritedWidget truyền dữ liệu theo vị trí và đăng ký cập nhật có điều kiện.",
    "source": "https://api.flutter.dev/flutter/widgets/InheritedWidget-class.html",
    "rn": [
      "React Context cũng lan truyền dữ liệu từ provider tới consumer.",
      "updateShouldNotify cho phép định nghĩa phép so sánh. Context Provider dùng Object.is giữa các value.",
      "<CurrencyContext.Provider value=\"VND\"><ProductList /></CurrencyContext.Provider>;"
    ]
  },
  {
    "id": "hooks-state-effect",
    "definition": "useState lưu giá trị local trong HookWidget. useEffect đồng bộ một side effect với key và có thể trả cleanup.",
    "theory": "Hook được định danh theo thứ tự gọi. Trong flutter_hooks, useEffect được gọi đồng bộ lúc build khi keys yêu cầu, và cleanup chạy khi effect bị thay hoặc dispose.",
    "use": "Theo dõi số barcode mới từ scanner hiện tại.",
    "code": "final count = useState(0);\nuseEffect(() {\n  final sub = scanner.codes.listen((_) => count.value++);\n  return () { sub.cancel(); };\n}, [scanner]);\nreturn Text('${count.value} lượt quét');",
    "explain": "Scanner đổi làm subscription trước được hủy. Sự kiện mới cập nhật ValueNotifier mà useState trả về.",
    "result": "Màn hình đếm lượt quét và ngừng nghe sau khi rời màn hình.",
    "mistake": "Gọi hook trong if làm thay đổi thứ tự. Đưa điều kiện vào body effect.",
    "task": "Chỉ lắng nghe khi chế độ quét đang bật.",
    "expected": "Tắt chế độ hủy subscription ngay.",
    "solution": "Đặt enabled trong keys và return null từ effect khi disabled.",
    "summary": "Thứ tự hook ổn định và cleanup theo đúng dependency.",
    "source": "https://pub.dev/documentation/flutter_hooks/latest/flutter_hooks/useEffect.html",
    "rn": [
      "React useEffect có dependency và cleanup tương tự.",
      "Flutter Hooks effect chạy đồng bộ trong build. React useEffect thường chạy sau commit.",
      "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const sub = scanner.subscribe(() => setCount(n => n + 1));\n  return () => sub.unsubscribe();\n}, [scanner]);"
    ]
  },
  {
    "id": "hooks-memo",
    "definition": "useMemoized giữ kết quả tính toán, useCallback giữ identity của hàm và useRef giữ tham chiếu mutable không phát rebuild.",
    "theory": "Hook so sánh keys để quyết định dùng lại giá trị. useRef giữ object chứa value; cập nhật value không báo UI. Những giá trị cần hiển thị nên nằm trong state.",
    "use": "Tính danh sách tên và ghi thời điểm thao tác mà không gây render.",
    "code": "final names = useMemoized(() => products.map((p) => p.name).toList(), [products]);\nfinal lastTap = useRef<DateTime?>(null);\nfinal onTap = useCallback(() => lastTap.value = DateTime.now(), [lastTap]);",
    "explain": "Input products phải đổi identity khi nội dung đổi. Ref lưu thông tin phân tích riêng khỏi dữ liệu hiển thị.",
    "result": "Tên được tính lại khi products mới, còn lần nhấn không tự đổi UI.",
    "mistake": "Bỏ biến được capture khỏi keys khiến callback giữ giá trị cũ.",
    "task": "Thêm query vào kết quả lọc đã memoized.",
    "expected": "Gõ query làm kết quả lọc thay đổi.",
    "solution": "Đưa cả products và query vào keys của useMemoized.",
    "summary": "Memoization hữu ích khi dependency và vòng đời được mô tả đúng.",
    "source": "https://pub.dev/documentation/flutter_hooks/latest/flutter_hooks/useMemoized.html",
    "rn": [
      "React có useMemo, useCallback và useRef.",
      "Flutter Hooks dùng useMemoized và value của ref. React dùng useMemo và current.",
      "const names = useMemo(() => products.map(p => p.name), [products]);\nconst lastTap = useRef(null);\nconst onTap = useCallback(() => { lastTap.current = Date.now(); }, []);"
    ]
  },
  {
    "id": "custom-hooks",
    "definition": "Custom hook gom logic state và lifecycle có thể dùng lại giữa các HookWidget.",
    "theory": "Một custom hook dạng hàm gọi các hook khác theo thứ tự cố định. Mỗi lần gọi thuộc scope của widget đang build và giữ state độc lập.",
    "use": "Dùng cùng logic lưu lựa chọn một mục ở màn Todo và danh sách sản phẩm.",
    "code": "ValueNotifier<String?> useSelectedId() => useState<String?>(null);\n// Trong HookWidget:\nfinal selection = useSelectedId();\nreturn TextButton(onPressed: () => selection.value = '42', child: Text(selection.value ?? 'Chọn mục'));",
    "explain": "Hook chỉ quản lý lựa chọn. Widget sử dụng quyết định cách render.",
    "result": "Chọn 42 ở màn này không đổi lựa chọn của màn khác.",
    "mistake": "Không gọi hook từ onPressed. Gọi trong build và cập nhật giá trị đã trả về trong callback.",
    "task": "Mở rộng hook để nhận initialId.",
    "expected": "Một màn bắt đầu với ID truyền vào, màn còn lại bắt đầu rỗng.",
    "solution": "Thêm tham số String? initialId và dùng làm đầu vào useState. Giải thích initial value chỉ dùng lần đầu.",
    "summary": "Tách logic lifecycle khỏi phần tử UI và xác định rõ API hook.",
    "source": "https://pub.dev/packages/flutter_hooks",
    "rn": [
      "Custom Hook của React cũng đóng gói logic có state.",
      "Cú pháp trả giá trị của Dart phụ thuộc thư viện Hook; React useState trả cặp state/setter.",
      "function useSelectedId(initialId = null) {\n  return useState(initialId);\n}"
    ]
  },
  {
    "id": "riverpod",
    "definition": "Provider cung cấp giá trị dẫn xuất. Notifier quản lý state đồng bộ. AsyncNotifier quản lý state bất đồng bộ với loading và error.",
    "theory": "ProviderContainer theo dõi dependency. ref.watch cập nhật consumer khi provider đổi. AsyncNotifier.build trả kết quả tương lai và expose AsyncValue cho UI biết dữ liệu hoặc lỗi.",
    "use": "Tải catalog và hiển thị trạng thái lỗi khi mạng gián đoạn.",
    "code": "final catalogProvider = AsyncNotifierProvider<Catalog, List<Product>>(Catalog.new);\nclass Catalog extends AsyncNotifier<List<Product>> {\n  @override\n  Future<List<Product>> build() => ref.watch(productRepositoryProvider).list();\n}",
    "explain": "Repository là dependency có thể override. UI đọc AsyncValue<List<Product>> và hiện nhánh loading, data hoặc error.",
    "result": "Catalog tải khi có consumer và hiển thị lỗi khi repository ném exception.",
    "mistake": "Gọi repository trực tiếp trong build của widget làm request lặp. Để provider kiểm soát cache và invalidation.",
    "task": "Thêm nút thử lại khi tải lỗi.",
    "expected": "Nhấn thử lại hiện loading rồi kết quả mới.",
    "solution": "Gọi ref.invalidate(catalogProvider) từ onPressed và render AsyncValue.",
    "summary": "Provider là nơi khai báo dependency và vòng đời dữ liệu được dùng chung.",
    "source": "https://riverpod.dev/docs/concepts2/providers",
    "rn": [
      "TanStack Query cung cấp snapshot loading/data/error cho truy vấn.",
      "Riverpod dùng provider graph cho nhiều loại state. Query quản lý server-state theo query key.",
      "const catalog = useQuery({ queryKey: ['catalog'], queryFn: () => repo.list() });"
    ]
  },
  {
    "id": "hook-consumer",
    "definition": "HookConsumerWidget kết hợp lifecycle của Flutter Hooks và WidgetRef của Riverpod trong một widget.",
    "theory": "Dùng hook cho editor state ngắn hạn và ref.watch cho dữ liệu provider. Callback dùng ref.read khi chỉ cần hành động tại thời điểm người dùng nhấn.",
    "use": "Tìm Todo với query local và danh sách dùng chung.",
    "code": "class TodoSearch extends HookConsumerWidget {\n  const TodoSearch({super.key});\n  @override\n  Widget build(BuildContext context, WidgetRef ref) {\n    final query = useState('');\n    final todos = ref.watch(todosProvider);\n    return Column(children: [TextField(onChanged: (text) => query.value = text), Text('${todos.where((todo) => todo.title.contains(query.value)).length} kết quả')]);\n  }\n}",
    "explain": "Widget nhận recompute khi query local hoặc provider thay đổi.",
    "result": "Gõ tìm kiếm chỉ lọc trong màn hình này. Danh sách nguồn vẫn được chia sẻ.",
    "mistake": "Dùng ref.read thay watch cho dữ liệu hiển thị làm UI không cập nhật khi provider đổi.",
    "task": "Hiển thị từ khóa không phân biệt hoa thường.",
    "expected": "Todo viết hoa vẫn xuất hiện khi nhập thường.",
    "solution": "Chuẩn hóa query và title bằng toLowerCase trước khi so sánh.",
    "summary": "Sở hữu input ở widget, nguồn dữ liệu ở provider.",
    "source": "https://pub.dev/packages/hooks_riverpod",
    "rn": [
      "React component có thể dùng useState cùng hook của store.",
      "HookConsumerWidget cung cấp WidgetRef riêng. React truy cập state ngoài qua hook của thư viện hoặc context.",
      "const [query, setQuery] = useState('');\nconst todos = useTodos();\nconst visible = todos.filter(todo => todo.title.includes(query));"
    ]
  },
  {
    "id": "dependency-injection",
    "definition": "Dependency Injection cấp dependency từ bên ngoài để class có thể dùng các implementation khác nhau.",
    "theory": "Composition root khởi tạo repository, client và use case. Riverpod override thay provider ở scope kiểm thử mà class nghiệp vụ vẫn nhận dependency qua constructor.",
    "use": "Kiểm thử tạo Todo mà không cần API.",
    "code": "final repositoryProvider = Provider<TodoRepository>((ref) => ApiTodoRepository(ref.watch(dioProvider)));\nfinal createTodoProvider = Provider<CreateTodo>((ref) => CreateTodo(ref.watch(repositoryProvider)));\n// Test: ProviderContainer(overrides: [repositoryProvider.overrideWithValue(fake)]);",
    "explain": "Use case nhận repository qua constructor. Container test cấp fake thay cho API.",
    "result": "Gọi use case trong test ghi vào fake và không gọi mạng.",
    "mistake": "Khởi tạo Dio trong từng use case trói nghiệp vụ vào adapter HTTP và khó thay thế trong test.",
    "task": "Thêm fake từ chối tên trùng và kiểm thử lỗi.",
    "expected": "Test bắt được lỗi trùng mà không cần server.",
    "solution": "Ghi nhận các tiêu đề trong fake, gọi use case hai lần và assert lỗi ở lần thứ hai.",
    "summary": "Ghép dependency tại composition root, truyền contract vào lớp sử dụng.",
    "source": "https://riverpod.dev/docs/concepts2/overrides",
    "rn": [
      "Có thể truyền service qua React Context hoặc tham số.",
      "Riverpod override áp vào container graph. React Context override theo cây provider lồng nhau.",
      "<ServicesContext.Provider value={{ todoRepository: fake }}><TodoScreen /></ServicesContext.Provider>;"
    ]
  }
] satisfies MaterialRow[];
