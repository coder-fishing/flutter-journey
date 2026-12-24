import type { MaterialRow } from '../material';

export const network = [
  {
    "id": "dio",
    "definition": "Dio là HTTP client hỗ trợ timeout, Options, cancellation và interceptor để gọi REST API ổn định.",
    "theory": [
      "### Cấu hình HTTP dùng chung",
      "Dùng một `Dio` được cấu hình theo API để các request chia sẻ `baseUrl`, chính sách timeout và interceptor. Trong ví dụ, ID được mã hóa bằng `Uri.encodeComponent` trước khi đưa vào một đoạn của đường dẫn, nên dấu cách hoặc dấu gạch chéo trong ID không làm đổi cấu trúc route.",
      "### Timeout cho biết bước nào đang chờ",
      "`connectTimeout` giới hạn lúc thiết lập kết nối. `receiveTimeout` áp vào việc chờ dữ liệu phản hồi theo cơ chế của Dio. Ví dụ đặt hai giới hạn khác nhau để phân biệt kết nối chậm với phản hồi chậm. Với màn tìm kiếm hoặc màn vừa rời đi, có thể dùng `CancelToken` để hủy request đã hết tác dụng.",
      "### Kiểm tra kết quả trước khi đưa lên UI",
      "`Response<Map<String, dynamic>>` thể hiện dạng dữ liệu mà caller mong đợi. Adapter vẫn cần xử lý trường hợp body rỗng hoặc thiếu field trước khi tạo `ProductDto`. Khi có `DioException`, phân biệt lỗi kết nối với phản hồi 404 để màn hình có thể đưa ra thao tác phù hợp.",
      "**Đọc bản gốc**  \n[Tài liệu Dio](https://pub.dev/packages/dio)",
    ].join("\n\n"),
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
    "theory": [
      "### Giải mã JSON và kiểm tra schema",
      "`jsonDecode` đổi chuỗi JSON thành các giá trị Dart như `Map`, `List`, số và chuỗi. Ví dụ kiểm tra payload là một object, có `sku` dạng chuỗi và `stock` dạng `int`. Nhờ đó UI nhận được kiểu đã xác định thay vì phải suy đoán từ một map.",
      "### Tách lỗi cú pháp khỏi lỗi dữ liệu",
      "Chuỗi bị thiếu dấu đóng có thể lỗi ngay khi `jsonDecode`. Chuỗi `{\"sku\":\"A1\",\"stock\":\"3\"}` lại có cú pháp hợp lệ nhưng sai kiểu theo ví dụ. Nếu API cam kết gửi số nguyên, hãy báo lỗi payload. Chỉ chuyển `\"3\"` thành `3` khi hợp đồng dữ liệu cho phép cả hai dạng.",
      "### Chọn cách parse theo quy mô",
      "Viết hàm parse thủ công phù hợp với vài kiểu nhỏ và giúp thấy rõ từng trường hợp lỗi. Khi nhiều DTO có quy tắc lặp lại, code generation giảm phần ánh xạ viết tay. Nếu payload lớn làm giật giao diện, hãy đo thời gian parse rồi cân nhắc chuyển phần tính toán nặng sang isolate trên nền tảng phù hợp.",
      "**Đọc bản gốc**  \n[JSON và serialization trong Flutter](https://docs.flutter.dev/data-and-backend/serialization/json)",
    ].join("\n\n"),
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
    "theory": [
      "### Một kết quả hoặc nhiều lần thay đổi",
      "`FutureBuilder` hợp với tác vụ có một lần hoàn thành như tải chi tiết sản phẩm. `StreamBuilder` hợp với dữ liệu tiếp tục phát bản chụp, chẳng hạn truy vấn Todo theo dõi cơ sở dữ liệu. Sau khi một Todo được sửa, stream có thể gửi danh sách mới cho cùng một màn hình.",
      "### Đọc snapshot theo trạng thái",
      "Trong ví dụ, `hasError` dẫn đến thông báo lỗi. Khi chưa có dữ liệu, màn hình hiện chỉ báo chờ. Một danh sách rỗng đã nhận được vẫn là kết quả thành công, nên có thể hiện thông báo chưa có Todo. Nếu stream có thể đóng trước khi phát dữ liệu, hãy xử lý cả `ConnectionState.done` để tránh chờ mãi.",
      "### Giữ nguồn ổn định khi widget dựng lại",
      "Lấy future hoặc stream trước lần `build()` dùng nó, ví dụ từ `initState` hoặc một repository được giữ ổn định. Tạo nguồn mới trong mỗi lần dựng có thể khởi động lại công việc. `builder` dùng snapshot để vẽ UI và có thể bỏ qua một số snapshot trung gian, nên đừng dùng nó để ghi dữ liệu cho từng sự kiện.",
      "**Đọc bản gốc**  \n[FutureBuilder](https://api.flutter.dev/flutter/widgets/FutureBuilder-class.html) · [StreamBuilder](https://api.flutter.dev/flutter/widgets/StreamBuilder-class.html)",
    ].join("\n\n"),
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
    "theory": [
      "### Interceptors nằm trên đường đi của request",
      "Dio cho phép quan sát request, response và lỗi. Ví dụ đặt `Accept-Language: vi` trước khi gửi request, rồi gọi `handler.next(options)` để request tiếp tục. Đây là nơi phù hợp cho quy tắc chung giữa nhiều endpoint. Quy tắc chỉ có ý nghĩa với một endpoint có thể đặt ở adapter của endpoint đó.",
      "### Chuyển lỗi HTTP thành thông tin có ích",
      "Một `DioException` có `response` khi máy chủ đã trả lời theo trường hợp đang xử lý. Mã 404 ở API chi tiết sản phẩm có thể chuyển thành thông báo không tìm thấy. Nếu không nhận được phản hồi, kiểm tra loại lỗi như timeout hoặc kết nối thay vì đọc một mã HTTP không tồn tại.",
      "### Giữ retry có giới hạn",
      "Nhiều request có thể đi qua interceptor cùng lúc. Nếu thêm cơ chế thử lại, hãy giới hạn số lần và phân biệt thao tác đọc với thao tác ghi có thể tạo bản ghi trùng. Khi ghi log, loại thông tin phiên đăng nhập và dữ liệu người dùng để tránh đưa chúng vào log của app.",
      "**Đọc bản gốc**  \n[Interceptors và xử lý lỗi trong Dio](https://pub.dev/packages/dio)",
    ].join("\n\n"),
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
    "theory": [
      "### Access token và refresh token dùng ở hai nơi",
      "Access token được gửi tới API cần quyền truy cập. Refresh token được gửi đến endpoint cấp token khi client cần làm mới phiên. Nếu máy chủ cấp refresh token mới, lưu token mới theo hợp đồng của dịch vụ để lần làm mới tiếp theo dùng đúng giá trị.",
      "### Chia sẻ một lần làm mới trong cùng phiên",
      "Khi hai request cùng phát hiện phiên hết hạn, `RefreshGate` cho cả hai chờ cùng một `Future`. Khi tác vụ hoàn thành hoặc thất bại, `whenComplete` xóa `_pending`. Cơ chế này nên thuộc một phiên cụ thể để khi người dùng đăng xuất và đăng nhập tài khoản khác, kết quả cũ không ghi đè phiên mới.",
      "### Quyết định khi nào thử lại",
      "Chỉ làm mới khi phản hồi hoặc trạng thái hiện tại cho biết phiên cần được làm mới. Sau khi có access token mới, thử lại request phù hợp với giới hạn rõ ràng. Nếu dịch vụ từ chối refresh token, kết thúc phiên và đưa người dùng về đăng nhập theo luồng của app. Nếu dùng SDK đã tự làm mới phiên, hãy dùng cơ chế của SDK.",
      "**Đọc bản gốc**  \n[OAuth 2.0 và làm mới access token](https://datatracker.ietf.org/doc/html/rfc6749#section-6)",
    ].join("\n\n"),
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
    "theory": [
      "### Schema mô tả dữ liệu cục bộ",
      "Drift cung cấp API truy vấn có kiểu trên SQLite. Schema khai báo bảng, cột và ràng buộc để thao tác với Todo thông qua kiểu Dart. UI có thể theo dõi kết quả truy vấn qua repository thay vì biết tên bảng hay cách viết SQL.",
      "### Ghi Todo và outbox trong cùng transaction",
      "Ví dụ cập nhật Todo rồi thêm thao tác chờ đồng bộ. Khi cả hai câu lệnh thành công, thay đổi được lưu cùng nhau. Nếu một bước thất bại, transaction có thể hủy toàn bộ. Hãy `await` các lệnh trong callback để transaction bao trọn công việc, và gửi request mạng sau khi ghi cục bộ đã xong.",
      "### Bảo toàn dữ liệu khi đổi schema",
      "Nếu bản cập nhật thêm cột `syncedAt`, hãy định nghĩa bước migration để database cũ tiếp tục mở được. Kiểm tra với bản chụp database phiên bản trước, bao gồm Todo đang chờ gửi. Việc app cài mới hoạt động chỉ xác nhận đường tạo schema mới.",
      "**Đọc bản gốc**  \n[Transactions trong Drift](https://drift.simonbinder.eu/dart_api/transactions/) · [Migrations trong Drift](https://drift.simonbinder.eu/migrations/)",
    ].join("\n\n"),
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
    "theory": [
      "### Chọn kho lưu theo loại dữ liệu",
      "`flutter_secure_storage` cung cấp API lưu các giá trị nhỏ như refresh token theo cơ chế của nền tảng. Trên iOS, plugin dùng Keychain. Tùy chọn, cách cấu hình và mức bảo vệ thay đổi theo hệ điều hành. Danh sách Todo hay ảnh cache nên nằm trong kho dữ liệu phù hợp với khối lượng và cách truy vấn.",
      "### Quản lý giá trị qua vòng đời phiên",
      "Ví dụ ghi refresh token khi đăng nhập, đọc lại khi khôi phục phiên và xóa khi đăng xuất. Nếu đọc trả `null`, app nên xử lý như chưa có phiên cục bộ. Khi dùng SDK auth, kiểm tra SDK đang sở hữu phiên và kho lưu nào để tránh hai nơi duy trì hai token khác nhau.",
      "### Giữ bí mật khỏi các kênh hiển thị",
      "Tránh đưa token vào log, URL, thông báo lỗi hoặc bản sao lưu người dùng có thể xuất. Kiểm tra cấu hình và hành vi lưu trữ trên từng thiết bị đích. Việc xóa token cục bộ kết thúc khả năng dùng token đó trên thiết bị này, còn thu hồi phiên phía máy chủ là một thao tác riêng nếu dịch vụ hỗ trợ.",
      "**Đọc bản gốc**  \n[flutter_secure_storage](https://pub.dev/packages/flutter_secure_storage)",
    ].join("\n\n"),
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
    "theory": [
      "### Đọc dữ liệu từ một nguồn ổn định cho UI",
      "Repository có thể trả trước các Todo trong database cục bộ rồi làm mới từ máy chủ. Khi dữ liệu mới đến, repository cập nhật nguồn cục bộ để UI đang theo dõi nhận bản chụp mới. Giao diện có thể hiển thị thời điểm đồng bộ hoặc trạng thái dữ liệu cũ nếu thông tin đó ảnh hưởng quyết định người dùng.",
      "### Lưu ý định người dùng cùng dữ liệu",
      "Trong ví dụ, khi mất mạng, thao tác hoàn thành Todo và việc thêm một mục vào outbox được ghi cùng transaction. Outbox là danh sách thao tác cần gửi lại. Việc ghi chung giúp khi app bị tắt, Todo đã đổi vẫn có thao tác tương ứng để đồng bộ khi mở lại.",
      "### Gửi lại an toàn và xử lý xung đột",
      "Worker hoặc tác vụ lúc app hoạt động lấy từng mục chờ gửi. Chỉ đánh dấu đã đồng bộ khi có xác nhận. Nếu API hỗ trợ, gửi `operationId` làm khóa chống thực hiện trùng khi thử lại. Nếu hai thiết bị sửa cùng dữ liệu, xác định trước quy tắc chọn phiên bản hoặc cách để người dùng xử lý xung đột.",
      "**Đọc bản gốc**  \n[Offline-first trong Flutter](https://docs.flutter.dev/app-architecture/design-patterns/offline-first)",
    ].join("\n\n"),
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
