import type { MaterialRow } from '../material';

export const native = [
  {
    "id": "packages-plugins",
    "definition": "Package đóng gói Dart code và tài nguyên. Flutter plugin thêm implementation cho một hoặc nhiều nền tảng.",
    "theory": "pubspec khai báo dependency và nền tảng hỗ trợ. Federated plugin có thể tách API, platform interface và các package triển khai. Kiểm tra platform support trước khi gọi.",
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
    "theory": "Hai đầu thống nhất tên channel và codec. Codec chuyển các kiểu hỗ trợ qua binary messenger. Host kiểm tra input, thực hiện việc nền tảng và trả kết quả hoặc lỗi.",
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
    "theory": "Channel phía host xử lý MethodCall và trả kết quả một lần. StreamHandler của EventChannel xử lý onListen và onCancel để bật hoặc tắt nguồn sự kiện.",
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
    "theory": "Android thường đăng ký channel với binaryMessenger của FlutterEngine. iOS dùng FlutterMethodChannel từ messenger của engine hoặc registrar. Hai host trả cùng semantic dù API nền tảng khác nhau.",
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
    "theory": "Sensor stream gửi mẫu theo hệ tọa độ và nhịp riêng của thiết bị. CameraController quản lý tài nguyên camera. Location stream cần permission và cấu hình chính xác phù hợp.",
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
    "theory": "UI giải thích lúc cần, yêu cầu quyền, rồi xử lý từ chối hoặc giới hạn. Lịch nền nên idempotent và chấp nhận trì hoãn. Foreground Service ở Android và background modes ở iOS có yêu cầu riêng.",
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
