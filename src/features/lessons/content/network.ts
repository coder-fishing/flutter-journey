import type { MaterialRow } from '../material';

export const network = [
  {
    "id": "dio",
    "definition": "Dio là HTTP client hỗ trợ timeout, Options, cancellation và interceptor để gọi REST API ổn định.",
    "theory": "BaseOptions đặt cấu hình chung. Request đi qua interceptor, transport và response parser. Repository quyết định map response thành domain hoặc lỗi nghiệp vụ.",
    "use": "Tải sản phẩm theo ID với timeout rõ ràng.",
    "code": "final dio = Dio(BaseOptions(baseUrl: apiBaseUrl, connectTimeout: const Duration(seconds: 5), receiveTimeout: const Duration(seconds: 10)));\nFuture<ProductDto> fetchProduct(String id) async {\n  final response = await dio.get<Map<String, dynamic>>('/products/${Uri.encodeComponent(id)}');\n  return ProductDto.fromJson(response.data!);\n}",
    "explain": "Path mã hóa ID, generic biểu diễn shape dự kiến. Adapter cần xử lý response thiếu data trước khi parse trong production.",
    "result": "ID hợp lệ trả ProductDto, 404 hoặc timeout đi vào luồng lỗi.",
    "mistake": "Tạo Dio mới ở mọi hàm làm cấu hình, interceptor và vòng đời quản lý khó nhất quán.",
    "task": "Thêm CancelToken khi người dùng rời màn hình tìm kiếm.",
    "expected": "Request thừa bị hủy và không hiện lỗi mạng giả.",
    "solution": "Truyền cancelToken vào get, gọi cancel khi dispose và phân loại lỗi cancellation riêng.",
    "summary": "Cấu hình client một chỗ và giữ parsing ở biên dữ liệu.",
    "source": "https://pub.dev/packages/dio",
    "rn": [
      "Axios cũng có instance, timeout và interceptor.",
      "Dio có CancelToken và các timeout riêng. Axios dùng AbortSignal phổ biến và semantics timeout phụ thuộc adapter.",
      "const api = axios.create({ baseURL, timeout: 10000 });\nconst { data } = await api.get('/products/' + encodeURIComponent(id), { signal });"
    ]
  },
  {
    "id": "json",
    "definition": "JSON serialization chuyển dữ liệu giữa string JSON và Dart object. Kiểm tra schema runtime là bước riêng với việc parse cú pháp.",
    "theory": "jsonDecode cho cấu trúc động. DTO đọc field, kiểm tra kiểu và áp dụng quy tắc chuyển đổi. json_serializable có thể sinh mã ánh xạ cho nhiều kiểu lặp lại.",
    "use": "Parse số lượng và SKU từ API kho.",
    "code": "ProductDto parseProduct(String body) {\n  final raw = jsonDecode(body);\n  if (raw is! Map<String, dynamic> || raw['sku'] is! String || raw['stock'] is! int) {\n    throw const FormatException('Invalid product payload');\n  }\n  return ProductDto(sku: raw['sku'] as String, stock: raw['stock'] as int);\n}",
    "explain": "Kiểm tra top-level và field trước khi tạo DTO để lỗi được quy về protocol.",
    "result": "JSON có stock nguyên được chấp nhận. String hoặc object sai shape bị từ chối.",
    "mistake": "Dùng ép kiểu ngầm có thể biến dữ liệu thiếu thành crash xa vị trí parse.",
    "task": "Chấp nhận field discount vắng nhưng từ chối chuỗi.",
    "expected": "Thiếu discount dùng 0. String discount gây lỗi format.",
    "solution": "Đọc field trước, xử lý null rồi kiểm tra is int.",
    "summary": "Phân biệt JSON hợp lệ về cú pháp với payload đúng schema.",
    "source": "https://docs.flutter.dev/data-and-backend/serialization/json",
    "rn": [
      "JSON.parse ở JavaScript cũng cần schema validation sau parse.",
      "TypeScript type annotations không kiểm tra payload trực tiếp. Dart DTO vẫn cần kiểm tra nội dung động.",
      "const product = z.object({ sku: z.string(), stock: z.number().int() }).parse(JSON.parse(body));"
    ]
  },
  {
    "id": "future-stream-builder",
    "definition": "FutureBuilder quan sát một kết quả bất đồng bộ. StreamBuilder quan sát các giá trị theo thời gian.",
    "theory": "Builder nhận AsyncSnapshot do framework lập lịch. Khi đổi Future hoặc Stream, builder có thể giữ dữ liệu snapshot cũ trong lúc chờ. Tạo nguồn ở lifecycle hoặc provider để tránh đăng ký lại qua build.",
    "use": "Hiển thị danh sách Todo từ stream cơ sở dữ liệu.",
    "code": "StreamBuilder<List<Todo>>(\n  stream: todosStream,\n  builder: (context, snapshot) {\n    if (snapshot.hasError) return const Text('Không đọc được Todo');\n    if (!snapshot.hasData) return const CircularProgressIndicator();\n    return TodoList(items: snapshot.requireData);\n  },\n);",
    "explain": "todosStream được tạo phía trên widget. Builder chọn UI theo snapshot hiện tại.",
    "result": "Danh sách cập nhật khi stream gửi snapshot mới.",
    "mistake": "Gọi repository.watchAll ngay trong build có thể tạo stream khác mỗi lần. Giữ reference nếu nguồn không đổi.",
    "task": "Đổi nguồn khi workspaceId thay đổi.",
    "expected": "Workspace mới không hiển thị lâu dữ liệu của workspace cũ.",
    "solution": "Cập nhật stream tại didUpdateWidget, hoặc key builder theo workspaceId để reset snapshot.",
    "summary": "Quản lý identity nguồn async và render đầy đủ trạng thái snapshot.",
    "source": "https://api.flutter.dev/flutter/widgets/StreamBuilder-class.html",
    "rn": [
      "React hook có thể trình bày async state từ một source bên ngoài.",
      "useSyncExternalStore yêu cầu snapshot đồng bộ; StreamBuilder nhận event stream bất đồng bộ.",
      "const snapshot = useSyncExternalStore(todosStore.subscribe, todosStore.getSnapshot);\nreturn snapshot.error ? <Text>Lỗi tải</Text> : <TodoList items={snapshot.items} />;"
    ]
  },
  {
    "id": "interceptors",
    "definition": "Interceptor xử lý logic HTTP dùng chung trước khi gửi request hoặc sau khi có response hay lỗi.",
    "theory": "Dio chạy request, response và error qua handler chuỗi. Mỗi nhánh phải gọi next, resolve hoặc reject một lần. Adapter phân loại timeout, lỗi mạng, lỗi HTTP và hủy theo nhu cầu UI.",
    "use": "Gắn ngôn ngữ và phân loại lỗi API catalog.",
    "code": "dio.interceptors.add(InterceptorsWrapper(\n  onRequest: (options, handler) {\n    options.headers['Accept-Language'] = 'vi';\n    handler.next(options);\n  },\n));\nString message(DioException e) => e.response?.statusCode == 404\n    ? 'Không tìm thấy sản phẩm' : 'Không tải được sản phẩm';",
    "explain": "Interceptor chỉnh request chung. Hàm map lỗi tạo thông báo theo ngữ cảnh nghiệp vụ.",
    "result": "Request có header ngôn ngữ; 404 nhận thông báo phù hợp.",
    "mistake": "Quên gọi handler làm request treo. In toàn bộ body và header có thể lộ thông tin phiên.",
    "task": "Phân biệt hủy request với timeout trong UI.",
    "expected": "Hủy khi rời màn hình không tạo toast; timeout hiện nút thử lại.",
    "solution": "Kiểm tra DioExceptionType.cancel trước khi map lỗi và phân loại các loại timeout.",
    "summary": "Interceptor chịu logic protocol dùng chung, UI nhận lỗi đã chuẩn hóa.",
    "source": "https://pub.dev/packages/dio",
    "rn": [
      "Axios có request và response interceptors.",
      "Axios nối Promise và return config. Dio interceptor chuyển luồng qua handler.",
      "api.interceptors.request.use(config => {\n  config.headers.set('Accept-Language', 'vi');\n  return config;\n});"
    ]
  },
  {
    "id": "token-refresh",
    "definition": "Access token có thời hạn ngắn cấp quyền gọi API. Refresh flow xin access token mới theo quy tắc của nhà cung cấp danh tính.",
    "theory": "Khi API xác nhận token hết hạn, client phối hợp một refresh đang chạy cho nhiều request. Retry giới hạn một lần và chỉ phát lại request phù hợp. Refresh thất bại kết thúc phiên theo quy tắc của ứng dụng.",
    "use": "Tránh hai request đồng thời làm mới cùng một phiên.",
    "code": "class RefreshGate {\n  Future<Session>? _pending;\n  Future<Session> run(Future<Session> Function() refresh) {\n    return _pending ??= Future.sync(refresh).whenComplete(() => _pending = null);\n  }\n}",
    "explain": "Mọi caller trong cùng phiên đợi cùng Future. HTTP client refresh riêng tránh tự kích hoạt interceptor refresh.",
    "result": "Hai lời gọi đồng thời chỉ khởi động một lần refresh.",
    "mistake": "Retry mọi 401 vô hạn sẽ treo khi người dùng bị thu hồi session. Đánh dấu request đã retry và báo đăng nhập lại.",
    "task": "Viết test refresh chậm khi hai request 401 đồng thời.",
    "expected": "Bộ đếm refresh bằng 1 và cả hai lần nhận cùng phiên mới.",
    "solution": "Dùng Completer để giữ lời gọi đầu đang chạy, gọi gate lần hai rồi complete phiên.",
    "summary": "Làm mới phiên một lần cho mỗi đợt lỗi, giữ quyền kiểm soát retry và đăng xuất.",
    "source": "https://datatracker.ietf.org/doc/html/rfc6749#section-6",
    "rn": [
      "Axios cũng có thể dùng một Promise chung trong interceptor.",
      "Protocol phiên do backend quyết định. Implementation hủy và replay request khác nhau giữa hai client.",
      "let pending;\nconst refreshOnce = () => pending ??= Promise.resolve().then(refresh).finally(() => { pending = undefined; });"
    ]
  },
  {
    "id": "drift",
    "definition": "SQLite lưu dữ liệu quan hệ cục bộ. Drift cung cấp query có kiểu, migration và stream cập nhật từ bảng được quan sát.",
    "theory": "Schema bảng được khai báo hoặc viết SQL. Drift sinh Dart APIs. Transaction nhóm nhiều thao tác thành một lần commit; rollback khi callback ném lỗi.",
    "use": "Ghi Todo và sự kiện đồng bộ trong một transaction.",
    "code": "await transaction(() async {\n  await into(todos).insertOnConflictUpdate(todo);\n  await into(outbox).insert(operation);\n});",
    "explain": "Khai báo bảng có primary key phù hợp cho upsert. Outbox được commit cùng hàng Todo.",
    "result": "Nếu insert outbox lỗi, thay đổi Todo cũng bị rollback.",
    "mistake": "Tăng schemaVersion mà thiếu bước migration làm bản cài cũ lỗi khi mở.",
    "task": "Thêm cột archived với default false và thử nâng từ dữ liệu cũ.",
    "expected": "Todo cũ vẫn còn và archived mặc định false.",
    "solution": "Bổ sung migration addColumn và chạy test trên snapshot cơ sở dữ liệu phiên bản trước.",
    "summary": "Dùng transaction cho dữ liệu phải tồn tại đồng bộ và test nâng phiên bản.",
    "source": "https://drift.simonbinder.eu/dart_api/transactions/",
    "rn": [
      "Expo SQLite cũng có transaction và truy vấn tham số hóa.",
      "Stream thông báo theo bảng là tính năng Drift. SQLite API thấp hơn cần cơ chế quan sát riêng.",
      "await db.withExclusiveTransactionAsync(async tx => {\n  await tx.runAsync('INSERT INTO todos (id, title) VALUES (?, ?)', id, title);\n  await tx.runAsync('INSERT INTO outbox (todo_id) VALUES (?)', id);\n});"
    ]
  },
  {
    "id": "secure-storage",
    "definition": "Secure storage lưu bí mật phiên bằng dịch vụ bảo mật của hệ điều hành. Nó phù hợp số lượng nhỏ token hoặc dữ liệu nhạy cảm.",
    "theory": "Plugin bắc cầu tới nền tảng như Keychain hoặc cơ chế lưu mã hóa trên Android. Chính sách backup, điều kiện khóa thiết bị và cấu hình platform ảnh hưởng lúc đọc được dữ liệu.",
    "use": "Lưu refresh token sau khi đăng nhập và xóa phiên khi đăng xuất.",
    "code": "const storage = FlutterSecureStorage();\nawait storage.write(key: 'refresh_token', value: session.refreshToken);\nfinal token = await storage.read(key: 'refresh_token');\n// Khi đăng xuất: await storage.delete(key: 'refresh_token');",
    "explain": "Chỉ ghi token cần giữ. Khi đọc null hoặc lỗi, view model chuyển sang luồng đăng nhập phù hợp.",
    "result": "Đọc lại phiên sau khi khởi động nếu hệ điều hành cho phép.",
    "mistake": "Dùng log, shared preferences hoặc file plaintext để giữ token làm lộ bí mật phiên.",
    "task": "Kiểm thử khi secure storage không khả dụng.",
    "expected": "Ứng dụng đưa ra lỗi có thể xử lý hoặc yêu cầu đăng nhập lại.",
    "solution": "Giả lập adapter read lỗi và không ghi nội dung token ra log.",
    "summary": "Dùng API hệ điều hành qua thư viện, giới hạn dữ liệu lưu và xử lý lỗi đọc.",
    "source": "https://pub.dev/packages/flutter_secure_storage",
    "rn": [
      "Expo SecureStore cũng cấp API key/value cho bí mật ứng dụng.",
      "Điều kiện backup và accessibility phụ thuộc nền tảng, cấu hình và plugin; không giả định hai plugin có cùng mặc định.",
      "await SecureStore.setItemAsync('refresh_token', token);\nconst current = await SecureStore.getItemAsync('refresh_token');"
    ]
  },
  {
    "id": "offline-first",
    "definition": "Offline-first cho phép đọc và cập nhật dữ liệu khi mất mạng, rồi đồng bộ lại khi kết nối phục hồi.",
    "theory": "UI đọc local database. Ghi local và outbox cùng transaction. Worker gửi operation ID ổn định, xử lý lỗi tạm với backoff và giải quyết xung đột theo phiên bản.",
    "use": "Đánh dấu Todo hoàn thành khi đi tàu không có mạng.",
    "code": "Future<void> completeOffline(String id, String operationId) async {\n  await db.transaction(() async {\n    await db.markDone(id);\n    await db.enqueueComplete(operationId, id);\n  });\n}",
    "explain": "UI thấy thay đổi local ngay. Worker chỉ xóa outbox khi server xác nhận operation.",
    "result": "Todo được đánh dấu xong dù offline và đồng bộ sau khi mạng trở lại.",
    "mistake": "Xóa outbox trước khi server trả thành công làm mất thao tác khi kết nối đứt.",
    "task": "Mô phỏng server xử lý xong nhưng response bị mất.",
    "expected": "Retry cùng ID không tạo thay đổi lặp.",
    "solution": "Gửi cùng operationId và yêu cầu server ghi nhận idempotency key theo người dùng.",
    "summary": "Bảo toàn ý định người dùng qua transaction, retry có kiểm soát và chính sách xung đột.",
    "source": "https://docs.flutter.dev/app-architecture/design-patterns/offline-first",
    "rn": [
      "React Native cũng có thể dùng SQLite và hàng đợi đồng bộ.",
      "Đăng ký background worker tùy nền tảng và thư viện. Lưu local đúng không tự đảm bảo đồng bộ khi app bị dừng.",
      "await db.withExclusiveTransactionAsync(async tx => {\n  await markDone(tx, id);\n  await enqueueComplete(tx, operationId, id);\n});"
    ]
  }
] satisfies MaterialRow[];
