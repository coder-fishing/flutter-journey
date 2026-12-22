import type { MaterialRow } from '../material';

export const production = [
  {
    "id": "unit-testing",
    "definition": "Unit test kiểm chứng một hàm hoặc đối tượng trong isolation, dùng đầu vào và dependency xác định.",
    "theory": "Arrange chuẩn bị dữ liệu và fake. Act gọi hành động. Assert kiểm tra kết quả hoặc tương tác quan sát được. Giữ clock và network ngoài test bằng dependency injection.",
    "use": "Kiểm thử use case từ chối tên Todo rỗng.",
    "code": "test('rename rejects a blank title', () async {\n  final repo = FakeTodoRepository();\n  final rename = RenameTodo(repo);\n  await expectLater(rename('todo-1', '  '), throwsArgumentError);\n  expect(repo.renameCalls, 0);\n});",
    "explain": "Kiểm tra cả lỗi và việc repository chưa bị gọi.",
    "result": "Test pass khi tên rỗng bị chặn trước I/O.",
    "mistake": "Test quá sát implementation sẽ thất bại vì refactor dù hành vi giữ nguyên. Assert hợp đồng nghiệp vụ.",
    "task": "Thêm test tên có khoảng trắng đầu cuối.",
    "expected": "Repository nhận đúng tên đã trim.",
    "solution": "Gọi rename với ' Học Flutter ' và assert fake ghi tiêu đề 'Học Flutter'.",
    "summary": "Kiểm thử invariant, ranh giới và lỗi quan trọng bằng dependency xác định.",
    "source": "https://docs.flutter.dev/cookbook/testing/unit/introduction",
    "rn": [
      "Jest cũng kiểm thử hàm độc lập và fake.",
      "Dart test dùng matcher như throwsArgumentError, Jest có rejects.toThrow và API mock riêng.",
      "test('rejects blank title', async () => {\n  await expect(renameTodo(repo, 'todo-1', '  ')).rejects.toThrow();\n});"
    ]
  },
  {
    "id": "widget-testing",
    "definition": "Widget test dựng một cây widget trong môi trường thử nghiệm Flutter và điều khiển frame qua WidgetTester.",
    "theory": "pumpWidget gắn cây. Finder tìm widget hoặc text. tester.tap gửi sự kiện, pump chạy frame để UI phản ánh cập nhật. pumpAndSettle không phù hợp với animation chạy vô hạn.",
    "use": "Kiểm tra Counter tăng sau khi nhấn.",
    "code": "testWidgets('increments after tapping', (tester) async {\n  await tester.pumpWidget(const MaterialApp(home: Scaffold(body: Counter())));\n  expect(find.text('0'), findsOneWidget);\n  await tester.tap(find.byType(TextButton));\n  await tester.pump();\n  expect(find.text('1'), findsOneWidget);\n});",
    "explain": "Test kiểm tra label trước và sau tap, đúng điều người dùng quan sát.",
    "result": "Phát hiện regression nếu callback không gọi setState hoặc UI đọc sai biến.",
    "mistake": "Đọc UI trước pump có thể assert snapshot cũ. Dùng pump với duration phù hợp khi test animation.",
    "task": "Thêm test nút không thay đổi khi disabled.",
    "expected": "Tap nút disabled giữ label ban đầu.",
    "solution": "Pump Counter cấu hình disabled và expect không đổi sau tap.",
    "summary": "Kiểm thử hành vi hiển thị theo từng frame thay vì truy cập State nội bộ.",
    "source": "https://docs.flutter.dev/cookbook/testing/widget/introduction",
    "rn": [
      "React Native Testing Library dùng render và fireEvent hoặc userEvent.",
      "Flutter test control frame bằng pump. React Testing Library điều phối cập nhật qua act và async queries.",
      "const screen = render(<Counter />);\nfireEvent.press(screen.getByText('0'));\nexpect(screen.getByText('1')).toBeTruthy();"
    ]
  },
  {
    "id": "integration-testing",
    "definition": "Integration test chạy ứng dụng trên môi trường gần thiết bị thật để kiểm tra nhiều lớp làm việc cùng nhau.",
    "theory": "integration_test binding khởi động harness, với WidgetTester tương tác qua UI. Dùng tài khoản hoặc dữ liệu test ổn định và dọn dữ liệu giữa các phiên.",
    "use": "Kiểm tra Todo mới xuất hiện sau khi thêm và quay lại danh sách.",
    "code": "IntegrationTestWidgetsFlutterBinding.ensureInitialized();\ntestWidgets('creates a todo', (tester) async {\n  await tester.pumpWidget(const TodoApp());\n  await tester.enterText(find.byKey(const ValueKey('todo-title')), 'Học Flutter');\n  await tester.tap(find.byKey(const ValueKey('todo-submit')));\n  await tester.pumpAndSettle();\n  expect(find.text('Học Flutter'), findsOneWidget);\n});",
    "explain": "Test dùng khóa ổn định cho input và button. App test cần nguồn dữ liệu có thể tái lập.",
    "result": "Luồng tạo Todo qua UI, state và dữ liệu chạy cùng nhau.",
    "mistake": "Dùng server production hoặc delay cố định khiến test khó tái lập. Dùng môi trường test, chờ trạng thái quan sát được.",
    "task": "Thêm kiểm tra sau khi đóng và mở lại ứng dụng ở lượt smoke thiết bị.",
    "expected": "Todo vẫn còn nếu đã lưu cục bộ.",
    "solution": "Chạy hai bước với storage test giữ nguyên giữa lần restart, rồi cleanup lúc test kết thúc.",
    "summary": "Dành integration test cho luồng xuyên nhiều lớp và lỗi quan trọng.",
    "source": "https://docs.flutter.dev/testing/integration-tests",
    "rn": [
      "Detox hoặc Maestro có thể kiểm tra flow RN qua thiết bị.",
      "Detox/Maestro điều khiển app qua hạ tầng E2E riêng. Flutter integration_test dùng test binding và WidgetTester.",
      "await element(by.id('todo-title')).typeText('Học Flutter');\nawait element(by.id('todo-submit')).tap();\nawait expect(element(by.text('Học Flutter'))).toBeVisible();"
    ]
  },
  {
    "id": "devtools",
    "definition": "Flutter DevTools giúp quan sát frame, bộ nhớ, layout và CPU. Dùng profile mode để đo luồng gần release trên thiết bị đại diện.",
    "theory": "UI thread thực thi Dart và tạo layer tree. Raster thread rasterize theo engine và nền tảng. Frame bị trễ khi vượt ngân sách thiết bị, khoảng 16,7 ms ở 60 Hz.",
    "use": "Tìm nguyên nhân giật khi cuộn catalog nhiều ảnh.",
    "code": "flutter run --profile\n# Mở DevTools > Performance, chọn Record rồi cuộn cùng đoạn catalog.",
    "explain": "Đọc UI và raster timing, dùng timeline truy tìm tác vụ trùng frame chậm. So sánh với cùng dữ liệu và thiết bị sau sửa.",
    "result": "Nắm frame nào trễ và phần nào của pipeline chiếm thời gian.",
    "mistake": "Đo ở debug rồi kết luận hiệu năng release vì debug có thêm instrumentation.",
    "task": "Thử resize ảnh theo kích thước hiển thị và đo lại.",
    "expected": "Giảm bộ nhớ decode hoặc raster load nếu ảnh quá lớn là nguyên nhân.",
    "solution": "Dùng tham số cacheWidth theo kích thước vật lý hợp lý và so sánh frame trace trước/sau.",
    "summary": "Đo trước và sau ở profile với kịch bản có thể lặp.",
    "source": "https://docs.flutter.dev/tools/devtools/performance",
    "language": "bash",
    "file": "terminal",
    "rn": [
      "React Native cũng đo JS và UI bottleneck riêng.",
      "Timeline Flutter cho thấy UI/raster của Flutter engine. JS frame và native UI frame của RN có pipeline khác.",
      "const start = performance.now();\nrunMeasuredWork();\nconsole.log('JS duration ms', performance.now() - start);"
    ]
  },
  {
    "id": "flavors",
    "definition": "Flavors phân biệt binary, app ID, tên hiển thị và cấu hình native theo môi trường. Dart defines truyền cấu hình build vào Dart code.",
    "theory": "Android dùng product flavors. iOS thường dùng scheme và build configuration. --dart-define là giá trị compile-time có thể nằm trong binary, nên dùng cho endpoint công khai.",
    "use": "Chạy app staging cạnh production mà không ghi đè dữ liệu app chính.",
    "code": "flutter run --flavor staging --dart-define=API_BASE_URL=https://staging.example.com\n# Dart: const apiUrl = String.fromEnvironment('API_BASE_URL');",
    "explain": "staging phải tồn tại trong cấu hình Android hoặc iOS. Dart nhận endpoint qua define.",
    "result": "App staging gọi API staging khi được build đúng flavor.",
    "mistake": "Lưu service secret trong dart-define không an toàn vì người dùng có thể đọc ứng dụng đã build.",
    "task": "Đặt application ID staging riêng và nhìn thấy trên launcher.",
    "expected": "Staging và production cài song song, staging có tên phân biệt.",
    "solution": "Đặt applicationIdSuffix trên Android và bundle identifier riêng cho scheme iOS.",
    "summary": "Tách cấu hình binary, cấu hình công khai và bí mật CI.",
    "source": "https://docs.flutter.dev/deployment/flavors",
    "language": "bash",
    "file": "terminal",
    "rn": [
      "React Native cũng dùng Gradle flavors và Xcode schemes.",
      "Cách nạp biến JavaScript phụ thuộc Metro/Expo và build tool, không dùng Dart defines.",
      "const apiUrl = process.env.EXPO_PUBLIC_API_BASE_URL;"
    ]
  },
  {
    "id": "ci-cd",
    "definition": "CI xác minh thay đổi tự động. CD xây và phân phối bản đã kiểm tra theo chính sách môi trường và phát hành.",
    "theory": "Job pin SDK, cài dependency, chạy analyze/test, rồi tạo artifact có thể truy xuất. Tách job phân phối có credentials và approvals khỏi kiểm tra pull request.",
    "use": "Chặn merge nếu Flutter analyze hoặc unit test thất bại.",
    "code": "steps:\n  - uses: actions/checkout@v4\n  - run: flutter pub get\n  - run: flutter analyze\n  - run: flutter test",
    "explain": "Đây là phần steps cho runner đã cài Flutter SDK phiên bản dự án. Mỗi lệnh thất bại chặn việc chạy các bước tiếp theo theo mặc định.",
    "result": "Pull request có lỗi phân tích hoặc test bị đánh dấu thất bại.",
    "mistake": "Chạy ký release trong job nhận code không tin cậy làm lộ bí mật CI. Tách chạy trên branch/tag được bảo vệ.",
    "task": "Tạo job build Android chỉ khi tag phiên bản được tạo.",
    "expected": "PR chạy kiểm tra. Tag hợp lệ tạo artifact có version truy xuất được.",
    "solution": "Dùng job riêng phụ thuộc checks và điều kiện ref tag, lưu artifact theo commit và build number.",
    "summary": "Phân tách xác minh, đóng gói và phát hành, pin toolchain để tái lập.",
    "source": "https://docs.flutter.dev/deployment/cd",
    "language": "yaml",
    "file": "workflow.yml",
    "rn": [
      "React Native dùng cùng mô hình job, runner và artifact.",
      "Lint, test và build command khác nhau theo toolchain. iOS vẫn cần runner macOS khi dùng Xcode.",
      "// CI steps for a React Native project:\n// pnpm install --frozen-lockfile\n// pnpm lint\n// pnpm test;"
    ]
  },
  {
    "id": "build-artifacts",
    "definition": "APK cài trực tiếp trên Android. AAB dùng để phân phối qua Google Play. IPA là gói iOS được export sau bước archive và ký.",
    "theory": "Build release biên dịch Ahead-of-Time cho mục tiêu. Android và iOS yêu cầu thiết lập signing riêng. Bundle ID, version và build number liên kết gói với ứng dụng store.",
    "use": "Tạo gói nội bộ cho QA và gói phát hành store.",
    "code": "flutter build apk --release\nflutter build appbundle --release\n# Trên macOS với Xcode và signing phù hợp:\nflutter build ipa --release",
    "explain": "APK phù hợp cài thử. AAB dùng để Google Play tạo APK theo thiết bị. IPA được export theo cấu hình phân phối iOS.",
    "result": "Artifact có version và build number dự kiến. iOS build chạy trên macOS.",
    "mistake": "Ký bằng key debug hoặc tái sử dụng build number cho store dẫn tới bị từ chối.",
    "task": "Build AAB với build name 1.3.0 và build number 42.",
    "expected": "Bundle có versionName 1.3.0 và versionCode 42.",
    "solution": "Chạy flutter build appbundle --build-name=1.3.0 --build-number=42 rồi kiểm tra metadata artifact.",
    "summary": "Chọn định dạng theo kênh, quản lý signing và định danh phiên bản.",
    "source": "https://docs.flutter.dev/deployment/android",
    "language": "bash",
    "file": "terminal",
    "rn": [
      "React Native dùng cùng định dạng native và quy tắc store.",
      "Flutter CLI gọi hệ build native, còn React Native có thể dùng Gradle/Xcode hoặc dịch vụ Expo EAS.",
      "// Android from the React Native android directory: ./gradlew bundleRelease\n// iOS: archive using Xcode, then export for the target distribution."
    ]
  },
  {
    "id": "deployment",
    "definition": "Deployment đưa artifact đã ký tới tester hoặc người dùng, theo dõi và điều chỉnh rollout theo tín hiệu chất lượng.",
    "theory": "Phát hành theo track hoặc group, kiểm tra crash và nghiệp vụ chính. Ghi version, commit và symbol phù hợp để điều tra. Chuẩn bị server tương thích cả bản cũ và mới trong thời gian rollout.",
    "use": "Phát hành luồng offline Todo qua nhóm nội bộ trước.",
    "code": "flutter build appbundle --build-name=1.3.0 --build-number=42\n# Tải AAB lên track Internal testing trong Play Console.\n# Sau smoke test, promote cùng artifact sang track mục tiêu.",
    "explain": "Bản đã thử và bản phát hành dùng cùng artifact để tránh khác biệt do rebuild.",
    "result": "Nhóm test cài được bản 42 và xác minh migration dữ liệu trước khi mở rộng.",
    "mistake": "Rollout toàn bộ ngay sau build làm lỗi migration ảnh hưởng nhiều người. Tăng phạm vi theo tín hiệu thật và kế hoạch xử lý.",
    "task": "Viết checklist rollout cho thay đổi schema Todo.",
    "expected": "Có tiêu chí dừng dựa trên lỗi migration và luồng tạo Todo.",
    "solution": "Test nâng từ bản cũ trên thiết bị, xem crash theo build, dừng rollout nếu có lỗi chặn và chuẩn bị bản sửa có build number cao hơn.",
    "summary": "Phát hành là quá trình quan sát chủ động, theo dõi đúng artifact và phiên bản.",
    "source": "https://docs.flutter.dev/deployment/ios",
    "language": "bash",
    "file": "release-checklist",
    "rn": [
      "Hai framework cùng tuân thủ quy trình native store và kiểm soát version.",
      "React Native có thể có cơ chế OTA tùy hạ tầng. Thay đổi native vẫn cần artifact mới, và Flutter mặc định phát hành bản binary.",
      "// Release record for a React Native app:\nconst release = { version: '1.3.0', build: 42, track: 'internal' };"
    ]
  }
] satisfies MaterialRow[];
