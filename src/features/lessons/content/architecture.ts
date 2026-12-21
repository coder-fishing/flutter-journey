import type { MaterialRow } from '../material';

export const architecture = [
  {
    "id": "solid",
    "definition": "SOLID là nhóm nguyên tắc thiết kế giúp thay đổi một trách nhiệm mà ít ảnh hưởng lớp khác. Dependency Rule hướng phụ thuộc mã nguồn về quy tắc nghiệp vụ.",
    "theory": "Use case phụ thuộc contract, adapter thực thi contract. Dữ liệu của tầng ngoài được map trước khi đi vào domain để SDK và persistence có thể thay đổi độc lập.",
    "use": "Tính giảm giá giỏ hàng bằng chính sách có thể thay được.",
    "code": "abstract interface class DiscountPolicy {\n  int discountFor(int total);\n}\nclass CheckoutTotal {\n  CheckoutTotal(this.policy);\n  final DiscountPolicy policy;\n  int call(int total) => total - policy.discountFor(total);\n}",
    "explain": "CheckoutTotal không quyết định mức khuyến mãi. Adapter hoặc policy domain cụ thể cung cấp phép tính.",
    "result": "Thay policy ưu đãi thành viên không cần sửa CheckoutTotal.",
    "mistake": "Tạo interface cho mọi class khiến cấu trúc khó đọc. Đặt abstraction ở biên có trách nhiệm hoặc implementation cần thay.",
    "task": "Thêm policy không giảm giá và policy giảm tối đa 50.000.",
    "expected": "Cùng use case trả đúng tổng với cả hai policy.",
    "solution": "Thực thi hai DiscountPolicy và truyền lần lượt vào CheckoutTotal trong unit test.",
    "summary": "Phụ thuộc hướng vào nghiệp vụ để giảm mức liên kết với chi tiết thay đổi.",
    "source": "https://docs.flutter.dev/app-architecture/guide",
    "rn": [
      "TypeScript cũng có thể dùng interface để tách policy khỏi UI.",
      "TypeScript dùng structural typing. Dart yêu cầu contract phù hợp theo khai báo implements.",
      "type DiscountPolicy = { discountFor(total: number): number };\nconst checkoutTotal = (total: number, policy: DiscountPolicy) => total - policy.discountFor(total);"
    ]
  },
  {
    "id": "feature-first",
    "definition": "Feature-first gom UI, nghiệp vụ và adapter của một chức năng vào cùng vùng mã nguồn để dễ thay đổi theo tính năng.",
    "theory": "Mỗi feature công bố API nhỏ. Tầng ngoài trong feature gọi tầng trong. Chỉ đẩy thứ thực sự dùng chung sang core để tránh các feature phụ thuộc vòng.",
    "use": "Tách quản lý kho khỏi luồng đăng nhập.",
    "code": "lib/\n  features/\n    inventory/\n      presentation/inventory_page.dart\n      domain/product.dart\n      domain/inventory_repository.dart\n      data/inventory_api.dart\n    auth/\n      presentation/sign_in_page.dart\n  core/http/http_client.dart",
    "explain": "Inventory sở hữu Product và contract. core chỉ chứa HTTP client dùng chung.",
    "result": "Tìm thay đổi nghiệp vụ kho trong inventory mà không phải duyệt toàn bộ thư mục widgets và services.",
    "mistake": "Đưa entity riêng của một feature vào core quá sớm làm đứt ranh giới sở hữu dữ liệu.",
    "task": "Thêm feature orders cần tên sản phẩm.",
    "expected": "Orders không import file UI nội bộ của inventory.",
    "solution": "Chia sẻ API đọc product summary qua contract công khai hoặc truyền DTO qua composition root.",
    "summary": "Tổ chức file theo luồng thay đổi và kiểm soát chiều import.",
    "source": "https://docs.flutter.dev/app-architecture/recommendations",
    "language": "bash",
    "file": "project-tree",
    "rn": [
      "Có thể dùng cùng cấu trúc theo feature trong React Native.",
      "Metro và route framework có quy ước riêng. Feature-first là cách tổ chức mã nghiệp vụ, độc lập renderer.",
      "// features/inventory/index.ts\nexport { InventoryScreen } from './presentation/InventoryScreen';"
    ]
  },
  {
    "id": "presentation",
    "definition": "Presentation quản lý state hiển thị, user intent và điều hướng. Nó chuyển kết quả nghiệp vụ thành dữ liệu mà màn hình đọc.",
    "theory": "View chuyển sự kiện cho view model. View model gọi use case và expose loading, data hoặc error. UI render snapshot, không cần hiểu HTTP response.",
    "use": "Render trạng thái tải sản phẩm từ Riverpod.",
    "code": "final products = ref.watch(catalogProvider);\nreturn products.when(\n  loading: () => const CircularProgressIndicator(),\n  error: (_, _) => TextButton(onPressed: () => ref.invalidate(catalogProvider), child: const Text('Thử lại')),\n  data: (items) => ProductList(items: items),\n);",
    "explain": "Mỗi trạng thái có phản hồi rõ ràng. Màn hình chỉ biết Product và hành động thử lại.",
    "result": "Mất mạng cho nút thử lại. Khi tải lại thành công, danh sách xuất hiện.",
    "mistake": "Trình bày nguyên server exception có thể lộ nội dung kỹ thuật và khó hiểu. Map sang lỗi hiển thị.",
    "task": "Thêm empty state cho dữ liệu rỗng.",
    "expected": "Danh sách rỗng có nội dung hướng dẫn và không giống lỗi.",
    "solution": "Ở nhánh data, kiểm tra items.isEmpty trước khi render ProductList.",
    "summary": "Presentation diễn tả trạng thái và chuyển tiếp intent, không chứa nguồn dữ liệu.",
    "source": "https://docs.flutter.dev/app-architecture/guide",
    "rn": [
      "React Native view có thể render từ query hoặc view model.",
      "AsyncValue cung cấp pattern matching theo Riverpod. Hook phía React trả fields và UI tự chọn nhánh.",
      "if (query.isPending) return <ActivityIndicator />;\nif (query.isError) return <Button title=\"Thử lại\" onPress={() => query.refetch()} />;\nreturn <ProductList items={query.data} />;"
    ]
  },
  {
    "id": "domain",
    "definition": "Domain chứa entity, quy tắc và contract nghiệp vụ không phụ thuộc Flutter UI, database hoặc HTTP.",
    "theory": "Invariant được kiểm tra khi tạo entity hoặc thực hiện hành động. Unit test chạy Dart thuần. Feature cần điều phối phức tạp có thể thêm use case để giữ view model gọn.",
    "use": "Bảo vệ số lượng sản phẩm trong đơn.",
    "code": "class OrderQuantity {\n  OrderQuantity(this.value) {\n    if (value < 1) throw ArgumentError.value(value, 'value');\n  }\n  final int value;\n}",
    "explain": "Lớp tập trung quy tắc số lượng dương. Mọi caller phải tạo được quantity hợp lệ trước khi dùng.",
    "result": "Số lượng 1 hợp lệ và số lượng 0 bị từ chối.",
    "mistake": "Chỉ kiểm tra ở Form khiến dữ liệu import hoặc adapter bỏ qua invariant.",
    "task": "Thêm giới hạn 99 sản phẩm trên một dòng.",
    "expected": "Giá trị 99 hợp lệ, 100 bị chặn.",
    "solution": "Đưa điều kiện quá 99 vào constructor và viết test ranh giới.",
    "summary": "Đưa quy tắc vào domain nếu mọi đường nhập dữ liệu đều phải tuân thủ.",
    "source": "https://docs.flutter.dev/app-architecture/guide#optional-domain-layer",
    "rn": [
      "Domain logic JavaScript có thể chạy ngoài UI React.",
      "TypeScript static type không tự validate giá trị runtime. Cả hai ví dụ đều cần kiểm tra thực tế.",
      "function orderQuantity(value: number) {\n  if (!Number.isInteger(value) || value < 1) throw new RangeError('Invalid quantity');\n  return value;\n}"
    ]
  },
  {
    "id": "data-layer",
    "definition": "Data layer kết nối nguồn bên ngoài, chuyển dữ liệu và thực hiện contract repository.",
    "theory": "Service biết protocol HTTP hoặc SQLite. Repository quyết định cách gom, cache và map sang domain. DTO tồn tại ở biên để schema bên ngoài không chi phối UI.",
    "use": "Đọc hàng tồn kho từ API.",
    "code": "class ApiInventoryRepository implements InventoryRepository {\n  ApiInventoryRepository(this.api);\n  final InventoryApi api;\n  @override\n  Future<Product> get(String id) async {\n    final dto = await api.getProduct(id);\n    return Product(id: dto.id, quantity: dto.onHand);\n  }\n}",
    "explain": "Adapter dịch onHand thành quantity và trả Product theo contract domain.",
    "result": "Tầng gọi nhận Product, không nhận Map hay HTTP response.",
    "mistake": "Đưa mã lỗi HTTP vào entity khiến phiên bản local phải giả lập HTTP. Map lỗi ở adapter.",
    "task": "Bổ sung đường đọc SQLite khi API mất mạng.",
    "expected": "Domain dùng cùng Product từ cả hai nguồn.",
    "solution": "Tiêm LocalInventory vào repo và map row sang Product trước khi trả.",
    "summary": "Data layer che giấu chi tiết protocol và schema của nguồn.",
    "source": "https://docs.flutter.dev/app-architecture/guide",
    "rn": [
      "React Native có thể đặt Axios và mapper trong data adapter.",
      "Future và Promise có mô hình tương đồng nhưng cancellation và thể hiện lỗi phụ thuộc thư viện cụ thể.",
      "const getProduct = async id => {\n  const { data } = await api.get('/products/' + encodeURIComponent(id));\n  return { id: data.id, quantity: data.on_hand };\n};"
    ]
  },
  {
    "id": "entity-dto",
    "definition": "Entity mang định danh và quy tắc nghiệp vụ. DTO mang shape của dữ liệu đi qua API hoặc storage. Model là tên tổng quát cần nói rõ vai trò trong dự án.",
    "theory": "Parser xác thực field của DTO tại biên. Mapper chuyển kiểu, giá trị mặc định theo quy tắc và tạo entity. Khi API đổi tên field, thay DTO và mapper.",
    "use": "Map trường price_vnd trong API thành giá của Product.",
    "code": "class ProductDto {\n  ProductDto.fromJson(Map<String, Object?> json)\n      : id = json['id'] as String, priceVnd = json['price_vnd'] as int;\n  final String id;\n  final int priceVnd;\n  Product toDomain() => Product(id: id, price: priceVnd);\n}",
    "explain": "Hai kiểu có tên field riêng. Cast sẽ từ chối shape sai và adapter cần map lỗi phù hợp.",
    "result": "Domain đọc price, trong khi network vẫn dùng price_vnd.",
    "mistake": "Dùng obj as Map rồi truyền sâu xuống UI đẩy lỗi parsing tới runtime muộn hơn.",
    "task": "Giả sử API đổi price_vnd thành amount.",
    "expected": "Chỉ lớp DTO và test parser đổi, widget vẫn đọc Product.price.",
    "solution": "Sửa fromJson và thêm test dữ liệu cũ nếu API cần tương thích.",
    "summary": "DTO tuân theo schema nguồn. Entity tuân theo nghiệp vụ.",
    "source": "https://docs.flutter.dev/data-and-backend/serialization/json",
    "rn": [
      "TypeScript DTO cũng nên parse tại biên runtime.",
      "Type assertion của TypeScript bị xóa khi chạy. Cast Dart có kiểm tra runtime nhưng cần map lỗi rõ ràng.",
      "const dto = ProductDtoSchema.parse(raw);\nconst product = { id: dto.id, price: dto.price_vnd };"
    ]
  },
  {
    "id": "use-case",
    "definition": "Use case đóng gói một hành động nghiệp vụ và điều phối nhiều contract để thực hiện hành động đó.",
    "theory": "Use case nhận input, kiểm tra quy tắc, gọi repository và trả kết quả có nghĩa với caller. Luồng có nhiều ghi phụ thuộc nhau cần transaction hoặc cơ chế bù.",
    "use": "Đổi tên Todo khi tên mới có nội dung.",
    "code": "class RenameTodo {\n  RenameTodo(this.repository);\n  final TodoRepository repository;\n  Future<void> call(String id, String value) async {\n    final title = value.trim();\n    if (title.isEmpty) throw ArgumentError.value(value, 'title');\n    await repository.rename(id, title);\n  }\n}",
    "explain": "Kiểm tra input trước khi làm I/O. Repository nhận tên đã chuẩn hóa.",
    "result": "Chuỗi toàn khoảng trắng không tạo request lưu.",
    "mistake": "Đưa mọi getter qua use case rỗng làm tăng số tầng mà không thêm quy tắc.",
    "task": "Chặn đổi tên Todo đã lưu trữ.",
    "expected": "Todo active đổi tên được, Todo archived trả lỗi nghiệp vụ.",
    "solution": "Đọc trạng thái qua repository, kiểm tra archived rồi gọi rename. Nếu nhiều client có thể cập nhật, thực thi invariant tại nguồn ghi.",
    "summary": "Use case hữu ích khi hành động có quy tắc hoặc cần điều phối.",
    "source": "https://docs.flutter.dev/app-architecture/guide#optional-domain-layer",
    "rn": [
      "React Native có thể gọi hàm use case độc lập từ callback.",
      "Đây là pattern ứng dụng, không phụ thuộc vòng đời widget hoặc component.",
      "async function renameTodo(repo, id, value) {\n  const title = value.trim();\n  if (!title) throw new Error('Thiếu tiêu đề');\n  await repo.rename(id, title);\n}"
    ]
  },
  {
    "id": "repository",
    "definition": "Repository cung cấp một góc nhìn ổn định về dữ liệu của feature từ một hay nhiều nguồn.",
    "theory": "Repository định nghĩa đọc, cập nhật và theo dõi dữ liệu theo nhu cầu domain. Nó chọn nguồn dữ liệu chính, cách làm mới cache và quy tắc khi mạng lỗi.",
    "use": "Hiển thị Todo đã lưu qua stream để UI thấy chỉnh sửa ngay.",
    "code": "abstract interface class TodoRepository {\n  Stream<List<Todo>> watchAll();\n  Future<void> save(Todo todo);\n}",
    "explain": "Caller không biết dữ liệu đến từ SQLite hay bộ nhớ. Adapter phải phát snapshot mới sau khi lưu.",
    "result": "Hai màn hình cùng xem danh sách có thể phản ánh cùng một thay đổi.",
    "mistake": "Cho UI truy cập HTTP và SQLite song song khiến hai màn hình có thể đọc hai phiên bản.",
    "task": "Viết InMemoryTodoRepository cho test watch rồi save.",
    "expected": "Subscriber nhận danh sách mới sau save.",
    "solution": "Lưu theo ID trong Map, phát bản sao danh sách và định nghĩa rõ giá trị ban đầu khi subscribe.",
    "summary": "Định nghĩa nguồn dữ liệu đáng tin cậy và semantics đọc/ghi trong repository.",
    "source": "https://docs.flutter.dev/app-architecture/guide",
    "rn": [
      "React Native cũng có thể dùng repository chung cho hook query và storage.",
      "API observable và lifecycle tùy thư viện JavaScript, không giống Dart Stream theo mặc định.",
      "const repo = { watchAll: listener => db.subscribe(listener), save: todo => db.upsert(todo) };"
    ]
  },
  {
    "id": "dependency-inversion",
    "definition": "Dependency Inversion đặt contract do nghiệp vụ cần ở tầng trong và để implementation hạ tầng phụ thuộc contract đó.",
    "theory": "Use case import interface, data adapter implements interface. Composition root là nơi biết cả hai đầu. Luồng gọi runtime đi ra adapter trong khi chiều import vẫn hướng vào contract.",
    "use": "Đổi lưu Todo từ SQLite sang memory khi chạy test.",
    "code": "abstract interface class TodoStore {\n  Future<void> put(Todo todo);\n}\nclass SaveTodo {\n  SaveTodo(this.store);\n  final TodoStore store;\n  Future<void> call(Todo todo) => store.put(todo);\n}\n// Composition root: SaveTodo(SqliteTodoStore(database));",
    "explain": "Lớp SaveTodo chỉ đọc contract. SQLite adapter có thể thay bằng fake mà không đổi use case.",
    "result": "Cùng hành động lưu chạy với adapter production và test.",
    "mistake": "Đặt contract trong package adapter buộc domain import ra tầng ngoài dù đã dùng interface.",
    "task": "Kiểm tra chiều import ở ba tầng.",
    "expected": "File use case không import Flutter, SQLite hoặc Dio.",
    "solution": "Đặt TodoStore cạnh domain và binding trong provider/composition root.",
    "summary": "Dependency Inversion nói về quyền sở hữu contract. DI là cách cấp implementation.",
    "source": "https://docs.flutter.dev/app-architecture/recommendations",
    "rn": [
      "TypeScript có thể mô tả contract mà adapter phải đáp ứng.",
      "Kiểm tra kiểu structural ở TypeScript cho phép object literal làm fake nhanh. Dart dùng implements hoặc subtype thích hợp.",
      "type TodoStore = { put(todo: Todo): Promise<void> };\nconst saveTodo = (store: TodoStore, todo: Todo) => store.put(todo);"
    ]
  }
] satisfies MaterialRow[];
