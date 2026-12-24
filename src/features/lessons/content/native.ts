import type { MaterialRow } from '../material';

export const native = [
  {
    "id": "packages-plugins",
    "definition": "Package đóng gói Dart code và tài nguyên. Flutter plugin thêm implementation cho một hoặc nhiều nền tảng.",
    "theory": [
      "### Package và plugin giải quyết nhu cầu khác nhau",
      "Package có thể chỉ chứa Dart hoặc widget dùng lại. Plugin cung cấp API Dart nối tới phần triển khai riêng của nền tảng. Trong ví dụ, `share_plus` mở giao diện chia sẻ của hệ điều hành thông qua plugin thay cho việc app tự viết kết nối Android và iOS.",
      "### Đọc khả năng hỗ trợ trước khi thêm dependency",
      "`flutter pub add share_plus` khai báo dependency và giải phiên bản phù hợp. Xem nền tảng được hỗ trợ, yêu cầu SDK và bước cấu hình của bản đang dùng. Một plugin có hỗ trợ web vẫn có thể cung cấp hành vi khác trên web so với điện thoại, nên hãy thử đúng thao tác chia sẻ trên từng đích.",
      "### Khi nào cần một plugin riêng",
      "Nếu dùng một API nền tảng trong một app, có thể bắt đầu bằng platform channel trong app. Nếu nhiều app cần dùng chung cầu nối, có thể đóng gói thành plugin. Plugin liên kết nhiều package có thể tách API công khai, hợp đồng và phần triển khai riêng cho từng nền tảng.",
      "**Đọc bản gốc**  \n[Dùng package trong Flutter](https://docs.flutter.dev/packages-and-plugins/using-packages) · [Phát triển package và plugin](https://docs.flutter.dev/packages-and-plugins/developing-packages)",
    ].join("\n\n"),
    "use": "Dùng chia sẻ nội dung sản phẩm mà không viết cầu nối riêng.",
    "code": "flutter pub add share_plus\nflutter pub get",
    "explain": "pub add chỉnh pubspec và resolve phiên bản. Sau khi cài, chạy lại app đầy đủ khi cần đăng ký native code.",
    "result": "pubspec có dependency và Flutter tải implementation tương ứng với platform.",
    "mistake": "Giả định plugin hỗ trợ web vì nó chạy trên Android. Đọc bảng platform và thiết kế phương án thay thế.",
    "task": "Kiểm tra hỗ trợ web và viết fallback sao chép URL nếu hành động không khả dụng.",
    "expected": "Cả web và mobile đều có cách cung cấp URL.",
    "solution": "Bọc share trong một service và chuyển sang Clipboard khi platform trả lỗi unsupported.",
    "summary": "Chọn package theo khả năng bảo trì, platform support và API cần dùng.",
    "source": "https://docs.flutter.dev/packages-and-plugins/using-packages",
    "language": "bash",
    "file": "terminal",
    "rn": [
      "React Native packages cũng có thể chứa native modules và autolinking.",
      "Hệ dependency và plugin registry của Flutter khác với CocoaPods, Gradle và RN autolinking.",
      "import Share from 'react-native-share';\nawait Share.open({ url: productUrl });"
    ]
  },
  {
    "id": "platform-channel",
    "definition": "Platform Channel trao đổi thông điệp bất đồng bộ giữa Dart isolate và phần host native của Flutter engine.",
    "theory": [
      "### Một tên channel nối hai đầu",
      "Dart gọi `invokeMethod` trên `journey/capabilities`. Android hoặc iOS phải đăng ký cùng tên channel và xử lý đúng `hasAccelerometer`. Tên channel nên phân biệt theo app hoặc tính năng để tránh bị dùng trùng với một cầu nối khác trong cùng engine.",
      "### Codec quy định giá trị qua cầu nối",
      "Flutter mã hóa tên phương thức, đối số và kết quả bằng codec phù hợp ở hai phía. Ví dụ dùng `bool` để trả có hay không có cảm biến. Nếu cần trả nhiều khả năng, có thể dùng map với các trường đã thống nhất, rồi chuyển nó thành kiểu Dart ở adapter.",
      "### Kiểm tra kết quả và lỗi riêng biệt",
      "`false` có thể là kết quả hợp lệ khi thiết bị không có cảm biến. Không có handler cho nền tảng đang chạy là trường hợp khác, có thể dẫn đến `MissingPluginException`. Nếu cần hỗ trợ nền tảng đó, cung cấp handler hoặc một nhánh thay thế có thông báo rõ ràng.",
      "**Đọc bản gốc**  \n[Platform channels trong Flutter](https://docs.flutter.dev/platform-integration/platform-channels)",
    ].join("\n\n"),
    "use": "Đọc khả năng có cảm biến gia tốc qua bridge riêng của app.",
    "code": "const capabilities = MethodChannel('journey/capabilities');\nFuture<bool> hasMotionSensor() async {\n  return await capabilities.invokeMethod<bool>('hasAccelerometer') ?? false;\n}",
    "explain": "Host đăng ký tên channel và method tương ứng. Dữ liệu trả là bool chuẩn được codec hỗ trợ.",
    "result": "Dart nhận true nếu host báo cảm biến có sẵn.",
    "mistake": "Sai tên channel hoặc chưa đăng ký host có thể gây MissingPluginException. Cung cấp fallback cho platform không hỗ trợ.",
    "task": "Trả thêm thông tin phiên bản API bridge.",
    "expected": "Dart đọc được enabled và version mà host cũ vẫn dùng được.",
    "solution": "Thêm method getCapabilities mới với payload map và giữ hasAccelerometer cho host cũ.",
    "summary": "Đặt contract channel có tên, kiểu dữ liệu và lỗi rõ ràng.",
    "source": "https://docs.flutter.dev/platform-integration/platform-channels",
    "rn": [
      "Native Module của React Native cũng expose chức năng host.",
      "Flutter channel gửi thông điệp qua codec. TurboModule khai báo spec có thể sinh bindings bằng Codegen.",
      "const capabilities = TurboModuleRegistry.get('JourneyCapabilities');\nconst supported = await capabilities?.hasAccelerometer();"
    ]
  },
  {
    "id": "method-event-channel",
    "definition": "MethodChannel hợp với yêu cầu và phản hồi. EventChannel hợp với luồng sự kiện có bắt đầu và kết thúc subscription.",
    "theory": [
      "### Chọn cách trao đổi theo số lần trả dữ liệu",
      "`MethodChannel` phù hợp khi cần gọi một thao tác và đợi một kết quả, như đọc mức pin hiện tại. `EventChannel` phù hợp khi native tiếp tục phát sự kiện, như thay đổi mức pin khi người dùng đang ở màn hình theo dõi.",
      "### Đăng ký nguồn phát cùng vòng đời lắng nghe",
      "Phía native có thể bắt đầu quan sát pin khi có listener và dừng khi phía Dart hủy lắng nghe. Dart dùng `receiveBroadcastStream()` rồi chuyển dữ liệu về kiểu mong đợi. Nếu widget tự gọi `listen()`, giữ subscription và hủy nó khi widget dừng dùng để tránh xử lý sự kiện sau khi rời màn hình.",
      "### Kết hợp lần đọc đầu và cập nhật sau",
      "Có thể đọc mức pin tại lúc vào màn hình để có dữ liệu sớm rồi cập nhật theo stream. Giữa hai bước có thể xuất hiện thay đổi, nên nguồn native có thể phát ngay trạng thái hiện tại khi đăng ký nếu cần bảo đảm có bản chụp mới nhất. Kiểm tra cả trường hợp native báo lỗi và trường hợp chưa có sự kiện.",
      "**Đọc bản gốc**  \n[EventChannel](https://api.flutter.dev/flutter/services/EventChannel-class.html) · [MethodChannel](https://api.flutter.dev/flutter/services/MethodChannel-class.html)",
    ].join("\n\n"),
    "use": "Đọc pin một lần và quan sát thay đổi pin trong lúc mở màn hình.",
    "code": "const battery = MethodChannel('journey/battery');\nconst updates = EventChannel('journey/battery_updates');\nFuture<int?> batteryLevel() => battery.invokeMethod<int>('level');\nStream<int> batteryLevels() => updates.receiveBroadcastStream().where((e) => e is int).cast<int>();",
    "explain": "Pin hiện tại là snapshot qua method. Các giá trị mới đi qua stream khi có subscriber.",
    "result": "Người dùng thấy giá trị ban đầu rồi các cập nhật do host phát.",
    "mistake": "Polling MethodChannel với tần số cao hao pin và dễ dồn request. Đăng ký stream có cleanup khi cần dữ liệu liên tục.",
    "task": "Ngừng theo dõi khi rời màn hình.",
    "expected": "Host nhận onCancel và ngắt listener pin khi không còn subscriber.",
    "solution": "Giữ StreamSubscription trong State và cancel khi dispose.",
    "summary": "Dùng method cho lệnh hoặc snapshot, dùng event cho nhiều kết quả theo thời gian.",
    "source": "https://api.flutter.dev/flutter/services/EventChannel-class.html",
    "rn": [
      "Promise-returning native method dùng cho snapshot, native event emitter dùng cho cập nhật.",
      "Vòng đời đăng ký native emitter phụ thuộc spec module. EventChannel có contract onListen/onCancel.",
      "const initial = await Battery.level();\nconst subscription = Battery.onLevel(level => setLevel(level));\n// Cleanup: subscription.remove();"
    ]
  },
  {
    "id": "kotlin-swift",
    "definition": "Native host code thực thi chức năng Android và iOS khi Dart không có API trực tiếp.",
    "theory": [
      "### Giữ hợp đồng giống nhau trên Android và iOS",
      "Trong ví dụ Kotlin, `journey/device` nhận phương thức `platform` và trả chuỗi `Android`. Handler Swift có thể đăng ký cùng tên và trả `iOS`. Với tên phương thức không hỗ trợ, trả trạng thái không triển khai để Dart có thể phân biệt với lỗi trong quá trình xử lý.",
      "### Gắn handler với đúng Flutter engine",
      "Android dùng binary messenger của Flutter engine, như `flutterEngine.dartExecutor.binaryMessenger` trong ví dụ. iOS cũng dùng messenger của engine hoặc Flutter view controller tương ứng với cách app khởi tạo. Nếu có nhiều engine, handler cần được đăng ký cho engine phục vụ đúng màn hình Flutter.",
      "### Trả kết quả một lần và tránh chặn UI",
      "Đọc tên nền tảng có thể đáp ngay. Với tác vụ nặng hoặc cần chờ I/O, dùng cơ chế chạy nền phù hợp và trả kết quả theo yêu cầu thread của API. Kiểm tra cả nhánh thành công, nhánh native trả lỗi và trường hợp không có handler trên thiết bị đích.",
      "**Đọc bản gốc**  \n[Ví dụ Android và iOS trong hướng dẫn platform channels](https://docs.flutter.dev/platform-integration/platform-channels)",
    ].join("\n\n"),
    "use": "Expose tên hệ điều hành qua channel dùng chung.",
    "code": "val channel = MethodChannel(flutterEngine.dartExecutor.binaryMessenger, \"journey/device\")\nchannel.setMethodCallHandler { call, result ->\n    when (call.method) {\n        \"platform\" -> result.success(\"Android\")\n        else -> result.notImplemented()\n    }\n}",
    "explain": "Đăng ký trong configureFlutterEngine sau khi gọi super. Swift phía iOS tạo channel cùng tên và trả iOS cho method platform.",
    "result": "Dart invokeMethod<String>('platform') nhận chuỗi tương ứng hệ điều hành.",
    "mistake": "Thực hiện I/O dài trên UI thread của host làm app đứng. Chạy công việc nền phù hợp rồi hoàn thành callback theo API thread contract.",
    "task": "Viết handler Swift tương ứng và thử method không tồn tại.",
    "expected": "Dart nhận iOS khi gọi platform và lỗi khi gọi method lạ.",
    "solution": "Dùng FlutterMethodChannel, setMethodCallHandler và trả FlutterMethodNotImplemented cho trường hợp khác.",
    "summary": "Định nghĩa contract Dart trước và kiểm thử thực tế trên từng host.",
    "source": "https://docs.flutter.dev/platform-integration/platform-channels",
    "language": "kotlin",
    "file": "MainActivity.kt",
    "rn": [
      "Cả Flutter và React Native đều cần Kotlin/Swift khi tích hợp một API host riêng.",
      "TurboModule dùng spec, bindings và registry khác MethodChannel. Hai app không thể dùng chung phần bridge trực tiếp.",
      "const device = TurboModuleRegistry.get('JourneyDevice');\nconst platform = await device?.platform();"
    ]
  },
  {
    "id": "sensors-camera-gps",
    "definition": "Cảm biến, camera và GPS cung cấp dữ liệu liên tục với chi phí pin và yêu cầu quyền khác nhau. Quản lý kích hoạt theo màn hình hoặc nghiệp vụ chủ động.",
    "theory": [
      "### Chọn dữ liệu đúng với mục tiêu",
      "Gia tốc giúp quan sát chuyển động, camera cung cấp hình ảnh và GPS cung cấp vị trí. Ví dụ DontLift dùng `userAccelerometerEventStream`, đã loại thành phần gia tốc do trọng lực theo dữ liệu cảm biến. Nhờ vậy phép đo tập trung hơn vào thay đổi do người dùng di chuyển thiết bị.",
      "### Đọc ngưỡng như tín hiệu cần xem tiếp",
      "Mã mẫu tính độ lớn từ ba trục và gọi `onMotionCandidate()` nếu vượt 3,0 m/s². Một mẫu vượt ngưỡng có thể đến từ rung, rơi nhẹ hoặc chuyển động lặp. Nếu chỉ cần báo một lần cho một chuyển động, cân nhắc lấy nhiều mẫu liên tiếp hoặc thêm khoảng nghỉ giữa hai lần báo, rồi thử trên thiết bị thật.",
      "### Quản lý phần cứng theo vòng đời",
      "Bắt đầu theo dõi khi màn hình có nhu cầu và hủy subscription khi thao tác kết thúc. Với camera, giải phóng controller khi rời màn. Với vị trí, chỉ theo dõi trong phạm vi người dùng đã cho phép. Kiểm tra trường hợp thiết bị thiếu cảm biến, tần suất lấy mẫu khác nhau hoặc người dùng từ chối quyền.",
      "**Đọc bản gốc**  \n[sensors_plus](https://pub.dev/packages/sensors_plus) · [Dùng camera trong Flutter](https://docs.flutter.dev/cookbook/plugins/picture-using-camera)",
    ].join("\n\n"),
    "use": "DontLift ghi nhận một chuyển động cử động rõ rệt bằng gia tốc đã loại trọng lực.",
    "code": "final samples = userAccelerometerEventStream(samplingPeriod: SensorInterval.gameInterval);\nfinal subscription = samples.map((sample) => sqrt(sample.x * sample.x + sample.y * sample.y + sample.z * sample.z))\n    .where((magnitude) => magnitude > 3.0)\n    .listen((_) => onMotionCandidate());\n// Khi dừng theo dõi: await subscription.cancel();",
    "explain": "Tính độ lớn vector với dart:math. Ngưỡng tạo ứng viên chuyển động; debounce và nhiều mẫu liên tiếp giúp giảm báo sai.",
    "result": "Di chuyển nhanh tạo ứng viên. Để nhận biết một lần nhấc, cần kiểm thử mẫu trên nhiều thiết bị.",
    "mistake": "Khởi động camera hoặc location trong build tạo tài nguyên lặp. Gắn vào lifecycle và chỉ yêu cầu quyền lúc cần.",
    "task": "Chỉ báo một sự kiện mỗi 600 ms trong đoạn chuyển động liên tục.",
    "expected": "Lắc liên tục không phát liên tiếp từng mẫu vượt ngưỡng.",
    "solution": "Giữ thời điểm lần báo cuối, bỏ mẫu trong cửa sổ 600 ms và test bằng timestamp giả.",
    "summary": "Lấy mẫu có mục đích, kiểm soát tài nguyên và tách bộ phân loại khỏi plugin.",
    "source": "https://pub.dev/packages/sensors_plus",
    "rn": [
      "expo-sensors cũng expose subscription và update interval.",
      "Đơn vị và quy ước sensor khác API. Hãy chuẩn hóa đơn vị và trọng lực trước khi dùng cùng ngưỡng.",
      "const sub = Accelerometer.addListener(({ x, y, z }) => recordSample({ x, y, z }));\n// Cleanup: sub.remove();"
    ]
  },
  {
    "id": "permissions-background",
    "definition": "Permission cấp quyền dùng tài nguyên; background scheduling chịu chính sách hệ điều hành dù người dùng đã cấp quyền.",
    "theory": [
      "### Xin quyền khi hành động cần đến",
      "Trong ví dụ, app xin quyền camera khi người dùng chọn quét sản phẩm. Cần khai báo quyền và lý do dùng trên nền tảng đích theo hướng dẫn của plugin. Nếu đã cấp quyền thì mở scanner. Nếu bị từ chối, cho phép nhập thủ công. Nếu hệ thống không còn hiện lời xin quyền, có thể đưa ra tùy chọn mở cài đặt.",
      "### Đồng bộ nền có vòng đời riêng",
      "Đồng bộ catalog không phụ thuộc camera. Android có WorkManager cho việc trì hoãn và chạy bền vững theo điều kiện như kết nối mạng. iOS có BackgroundTasks với lịch do hệ thống điều phối. Vì thời điểm chạy phụ thuộc hệ điều hành, hãy giữ một luồng đồng bộ khi app trở lại hoạt động để xử lý việc còn chờ.",
      "### Thiết kế công việc có thể tiếp tục",
      "Ghi tiến độ đồng bộ vào dữ liệu bền vững và chia công việc thành phần có thể thử lại. Kiểm tra việc mở lại app khi lần đồng bộ nền bị dừng giữa chừng. Nếu permission thay đổi trong cài đặt hệ thống, đọc lại quyền khi người dùng quay lại màn scanner.",
      "**Đọc bản gốc**  \n[permission_handler](https://pub.dev/packages/permission_handler) · [Lập lịch tác vụ nền trên Android](https://developer.android.com/develop/background-work/background-tasks/persistent) · [BackgroundTasks trên iOS](https://developer.apple.com/documentation/backgroundtasks)",
    ].join("\n\n"),
    "use": "Xin camera lúc quét sản phẩm, tách đồng bộ catalog khỏi camera.",
    "code": "final status = await Permission.camera.request();\nif (status.isGranted) {\n  await openScanner();\n} else if (status.isPermanentlyDenied) {\n  showSettingsOption();\n} else {\n  showManualEntry();\n}",
    "explain": "Scanner chỉ khởi động khi được cấp quyền. App vẫn có đường nhập thủ công.",
    "result": "Từ chối không mở camera và người dùng vẫn nhập được SKU.",
    "mistake": "Yêu cầu lại vô hạn hoặc giả định tác vụ nền chạy đúng phút sẽ tạo UX lỗi. Dùng OS scheduler và hiển thị thời điểm sync thực.",
    "task": "Thiết kế đồng bộ outbox khi kết nối sẵn sàng.",
    "expected": "Job có thể chạy lặp mà không gửi dữ liệu hai lần.",
    "solution": "Lên lịch riêng với network constraint nếu nền tảng hỗ trợ, dùng ID thao tác và backoff khi server lỗi.",
    "summary": "Xử lý permission và scheduling như hai hợp đồng nền tảng khác nhau.",
    "source": "https://pub.dev/packages/permission_handler",
    "rn": [
      "React Native trên Android có PermissionsAndroid.",
      "Quyền iOS và tác vụ nền cần module hoặc cấu hình riêng, giống việc Flutter phải đặt đúng manifest và entitlement.",
      "const result = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA);\nif (result === PermissionsAndroid.RESULTS.GRANTED) openScanner();"
    ]
  }
] satisfies MaterialRow[];
