import type { MaterialRow } from '../material';

export const layout = [
  {
    "id": "material-cupertino",
    "definition": "Material và Cupertino là hai bộ widget với quy ước tương tác và trình bày riêng.",
    "theory": [
      "### Hai bộ widget trong cùng một ứng dụng",
      "Material và Cupertino cung cấp các thành phần giao diện với quy ước khác nhau. `MaterialApp` thiết lập các thành phần dùng chung như theme Material và điều hướng. `CupertinoApp` thiết lập môi trường tương ứng cho giao diện theo phong cách iOS. Khi dùng một widget của bộ kia, hãy xem nó cần gì từ cây cha, chẳng hạn theme, bản địa hóa hoặc bề mặt `Material`.",
      "### Switch.adaptive thay đổi phần nào?",
      "Trong ví dụ, `Switch.adaptive` đọc `ThemeData.platform`. Với iOS hoặc macOS, công tắc có giao diện gần với nền tảng. Với các nền tảng khác, nó dùng kiểu Material. `value` vẫn đến từ trạng thái bên ngoài và `onChanged` báo giá trị mới để màn hình cập nhật.",
      "### Chọn phạm vi thích ứng",
      "Một công tắc cài đặt có thể đổi kiểu mà vẫn nằm trong cùng màn hình. Với thay đổi lớn hơn, chẳng hạn cách điều hướng hoặc trình bày hộp thoại, hãy cân nhắc quy ước của nền tảng và trải nghiệm chung của app. Kiểm tra nhãn, trạng thái bật tắt và thao tác bàn phím ngoài hình dáng.",
      "**Đọc bản gốc**  \n[Switch.adaptive](https://api.flutter.dev/flutter/material/Switch/Switch.adaptive.html) · [Tài liệu giao diện thích ứng của Flutter](https://docs.flutter.dev/ui/adaptive-responsive)",
    ].join("\n\n"),
    "use": "Hiển thị công tắc cài đặt theo nền tảng.",
    "code": "Switch.adaptive(value: enabled, onChanged: onToggle);",
    "explain": "Constructor adaptive chọn cách hiển thị phù hợp theo nền tảng mà app vẫn đưa vào cùng value và callback.",
    "result": "Người dùng đổi cài đặt qua công tắc với cùng state model.",
    "mistake": "Đổi toàn bộ theme chỉ để có một nút kiểu iOS làm mất nhất quán thiết kế.",
    "task": "Thêm nhãn cho người đọc màn hình bên cạnh công tắc.",
    "expected": "Nhãn giải thích cài đặt và trạng thái bật/tắt.",
    "solution": "Dùng SwitchListTile.adaptive hoặc cung cấp semantics rõ nghĩa cho hàng.",
    "summary": "Tách state của điều khiển khỏi phong cách trình bày.",
    "source": "https://api.flutter.dev/flutter/material/Switch/Switch.adaptive.html",
    "rn": [
      "Switch của React Native cũng nhận value và callback.",
      "React Native dùng điều khiển nền tảng. Flutter vẽ điều khiển dựa trên widget đã chọn.",
      "<Switch value={enabled} onValueChange={onToggle} />;"
    ]
  },
  {
    "id": "row-column-stack",
    "definition": "Row và Column bố trí theo một trục. Stack xếp lớp các con trong cùng vùng.",
    "theory": [
      "### Trục chính và trục phụ",
      "`Row` sắp widget theo chiều ngang, còn `Column` sắp theo chiều dọc. Vì vậy, `mainAxisAlignment` của `Row` điều khiển khoảng cách ngang và `crossAxisAlignment` điều khiển căn dọc. Cùng hai thuộc tính đó trong `Column` sẽ áp vào hai chiều ngược lại.",
      "### Cách Flex cấp chỗ cho tiêu đề và giá",
      "Flex đo các con không có hệ số flex trước rồi chia phần chiều dài còn lại cho các con linh hoạt. Trong ví dụ, giá và khoảng cách 8 px được đo trước. `Expanded` buộc tên sản phẩm dùng phần còn lại để `Text` có chiều rộng hữu hạn và có thể hiện dấu ba chấm. `Flexible` mặc định cho phép con dùng ít hơn phần được cấp.",
      "### Khi cần xếp chồng hoặc xuống dòng",
      "Dùng `Stack` để phủ nhãn lên ảnh. Ảnh có thể xác định kích thước, còn `Positioned` gắn nhãn theo cạnh của `Stack`. Nếu các phần tử cần tự xuống hàng như danh sách thẻ lọc, dùng `Wrap`. Nếu trục chính không có giới hạn, chẳng hạn chiều dọc của một `Column` trong `ListView`, sẽ không có phần chiều cao hữu hạn để chia cho `Expanded`.",
      "**Đọc bản gốc**  \n[Thuật toán bố cục của Flex](https://api.flutter.dev/flutter/widgets/Flex-class.html) · [Stack](https://api.flutter.dev/flutter/widgets/Stack-class.html)",
    ].join("\n\n"),
    "use": "Bố trí tiêu đề sản phẩm cạnh giá và cho phép tên dài co lại.",
    "code": "Row(children: [\n  Expanded(child: Text(name, overflow: TextOverflow.ellipsis)),\n  const SizedBox(width: 8),\n  Text(priceLabel),\n]);",
    "explain": "Expanded lấy phần còn lại sau khi giá và khoảng cách được đo.",
    "result": "Tên dài có dấu ba chấm, giá vẫn đọc được.",
    "mistake": "Đặt Expanded trong Column có chiều cao vô hạn từ ListView làm Flex không tính được phần còn lại.",
    "task": "Đặt nhãn giảm giá chồng trên ảnh.",
    "expected": "Nhãn nằm ở góc trên bên phải ảnh.",
    "solution": "Dùng Stack với ảnh và Positioned(top: 8, right: 8, child: badge).",
    "summary": "Chọn Flex cho một trục và Stack khi cần chồng lớp.",
    "source": "https://docs.flutter.dev/ui/layout",
    "rn": [
      "React Native cũng có flexDirection và absolute positioning.",
      "Yoga mặc định trục column. Quy tắc đo con Flex của Flutter dựa trực tiếp trên BoxConstraints.",
      "<View style={{ flexDirection: 'row' }}><Text numberOfLines={1} style={{ flex: 1 }}>{name}</Text><Text>{price}</Text></View>;"
    ]
  },
  {
    "id": "layout-constraints",
    "definition": "BoxConstraints mô tả kích thước nhỏ nhất và lớn nhất mà parent cho phép child chọn.",
    "theory": [
      "### Widget nhận khoảng kích thước",
      "Cha truyền `BoxConstraints` gồm chiều rộng và chiều cao tối thiểu, tối đa. Con chọn một kích thước hợp lệ và báo về cha. Cha quyết định đặt con ở đâu. Khi giá trị tối thiểu bằng giá trị tối đa trên một trục, con buộc phải dùng đúng kích thước đó.",
      "### Vì sao form có thể rộng tối đa 440?",
      "Trong ví dụ, `Center` đặt form giữa màn hình và cho phần bên trong chọn chiều rộng nhỏ hơn vùng có sẵn. `ConstrainedBox(maxWidth: 440)` thu hẹp chiều rộng tối đa mà `LoginForm` nhận. Trên màn hình rộng, form có thể rộng đến 440 px. Trên màn hình hẹp, giới hạn của cha vẫn được áp dụng.",
      "### Lần ngược từ lỗi overflow",
      "Nếu `SizedBox(width: 600)` nằm trong vùng có chiều rộng cố định 320 px, nó vẫn phải theo giới hạn mà cha truyền. Nếu chiều tối đa là vô hạn, hãy tìm widget cuộn hoặc bố cục đã bỏ giới hạn ở chiều đó. Sau đó xác định phần tử nào nên cuộn và phần tử nào nên nhận một kích thước hữu hạn.",
      "**Đọc bản gốc**  \n[Understanding constraints](https://docs.flutter.dev/ui/layout/constraints)",
    ].join("\n\n"),
    "use": "Giới hạn form đăng nhập khi màn hình quá rộng.",
    "code": "Center(child: ConstrainedBox(\n  constraints: const BoxConstraints(maxWidth: 440),\n  child: const LoginForm(),\n));",
    "explain": "Center đưa constraint lỏng hơn cho con. ConstrainedBox thu hẹp maxWidth về 440 trong giới hạn parent.",
    "result": "Form co theo màn hình nhỏ và giới hạn chiều ngang trên màn rộng.",
    "mistake": "SizedBox không thể ép kích thước vượt constraint chặt parent đã cấp.",
    "task": "Đặt form vào vùng rộng 320 và 900 rồi quan sát.",
    "expected": "Form nằm trong cả hai vùng và không vượt 440.",
    "solution": "Dùng LayoutBuilder hoặc Flutter Inspector để kiểm tra maxWidth ở từng tầng.",
    "summary": "Sửa constraint tại parent đang giới hạn, không đoán từ kích thước màn hình.",
    "source": "https://docs.flutter.dev/ui/layout/constraints",
    "rn": [
      "maxWidth cũng giới hạn form trong React Native.",
      "Yoga giải hệ flex và measure qua các node, Flutter truyền BoxConstraints trong quá trình layout.",
      "<View style={{ alignItems: 'center' }}><View style={{ width: '100%', maxWidth: 440 }}><LoginForm /></View></View>;"
    ]
  },
  {
    "id": "responsive-adaptive",
    "definition": "Responsive UI thay bố cục theo không gian. Adaptive UI đổi lựa chọn tương tác khi loại thiết bị hoặc input thay đổi.",
    "theory": [
      "### Đo phần không gian mà thành phần được cấp",
      "`MediaQuery.sizeOf(context)` đọc kích thước cửa sổ ứng dụng. `LayoutBuilder` cho biết giới hạn bố cục từ cha ở vị trí đang dựng. Một màn hình rộng 1200 px vẫn có thể chỉ cấp 320 px cho vùng sản phẩm trong sidebar. Ví dụ chọn số cột theo `box.maxWidth` để xử lý trường hợp đó.",
      "### Chọn điểm chuyển theo nội dung",
      "Ví dụ dùng 720 px để chuyển từ một cột sang hai cột. Khi áp dụng vào app, hãy xem mỗi thẻ cần bao nhiêu chiều rộng để chứa ảnh, tên, giá và khoảng cách giữa các cột. Thử kéo cửa sổ qua ngưỡng và tăng cỡ chữ để xem mỗi chế độ còn đọc được hay không.",
      "### Giữ dữ liệu khi đổi bố cục",
      "Cùng một danh sách sản phẩm có thể dùng một cột ở vùng hẹp và hai cột ở vùng rộng. Bộ lọc và mục đang chọn nên thuộc màn hình hoặc lớp quản lý trạng thái dùng chung. Nhờ vậy, khi xoay màn hình hoặc thay đổi chiều rộng, người dùng vẫn giữ lựa chọn đang dùng.",
      "**Đọc bản gốc**  \n[Cách xây dựng ứng dụng thích ứng](https://docs.flutter.dev/ui/adaptive-responsive/general)",
    ].join("\n\n"),
    "use": "Chọn một hoặc hai cột cho danh sách sản phẩm.",
    "code": "LayoutBuilder(builder: (context, box) {\n  final columns = box.maxWidth >= 720 ? 2 : 1;\n  return GridView.count(crossAxisCount: columns, children: tiles);\n});",
    "explain": "Ngưỡng dựa trên vùng thực cấp cho component, nên splitter và tablet đều xử lý được.",
    "result": "Pane hẹp dùng một cột, pane rộng dùng hai.",
    "mistake": "Dùng chiều rộng thiết bị cho component bên trong một sidebar hẹp khiến component chọn sai layout.",
    "task": "Thử pane rộng 600 trong cửa sổ rộng 1200.",
    "expected": "Component vẫn chọn một cột.",
    "solution": "Đưa breakpoint vào LayoutBuilder của pane và kiểm tra ở đúng 719/720.",
    "summary": "Tách kích thước vùng hiển thị khỏi loại thiết bị.",
    "source": "https://docs.flutter.dev/ui/adaptive-responsive",
    "rn": [
      "useWindowDimensions cập nhật bố cục khi cửa sổ đổi kích thước.",
      "Để đo vùng con React Native thường dùng onLayout. LayoutBuilder đọc constraint trước khi chọn child.",
      "const columns = useWindowDimensions().width >= 720 ? 2 : 1;"
    ]
  },
  {
    "id": "theme-data",
    "definition": "ThemeData chia sẻ quy tắc màu, chữ và component cho ứng dụng Material.",
    "theory": [
      "### Tập trung quy tắc màu và kiểu chữ",
      "`ThemeData` chứa các lựa chọn giao diện như `ColorScheme`, `TextTheme` và kiểu của từng loại thành phần. Màn hình sản phẩm có thể lấy kiểu chữ qua `Theme.of(context).textTheme`. Khi theme thay đổi, các widget phụ thuộc vào theme đó sẽ dựng lại để nhận giá trị mới.",
      "### Dùng màu theo vai trò",
      "Dùng `surface` cho bề mặt và `onSurface` cho nội dung trên đó. Nếu tự tạo nút với nền `primary`, hãy lấy `onPrimary` cho chữ hoặc biểu tượng trên nút. Nhờ dùng đúng cặp, cùng một widget có thể đổi bảng màu giữa chế độ sáng và tối. Kiểm tra độ tương phản thực tế nếu tùy chỉnh các cặp màu.",
      "### Theme toàn app và theme cục bộ",
      "Trong ví dụ, `ThemeMode.system` chọn giữa `theme` và `darkTheme` theo thiết lập hệ thống. Nếu chỉ muốn đổi màu một khu vực, bọc khu vực đó trong `Theme` và dùng `copyWith()` để kế thừa các lựa chọn còn lại. Widget con sẽ đọc theme gần nhất trong cây.",
      "**Đọc bản gốc**  \n[Dùng theme để chia sẻ màu và kiểu chữ](https://docs.flutter.dev/cookbook/design/themes) · [ColorScheme](https://api.flutter.dev/flutter/material/ColorScheme-class.html)",
    ].join("\n\n"),
    "use": "Xây bộ màu quản lý sản phẩm có cả light và dark.",
    "code": "MaterialApp(\n  theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.indigo)),\n  darkTheme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.indigo, brightness: Brightness.dark)),\n  themeMode: ThemeMode.system,\n  home: const ProductScreen(),\n);",
    "explain": "Hai scheme cùng seed nhưng khác brightness. ThemeMode lấy lựa chọn hệ điều hành.",
    "result": "Các Material widget đổi màu theo theme.",
    "mistake": "Chữ màu trắng hard-code trên mọi nút sẽ mất tương phản khi nền đổi. Lấy cặp primary và onPrimary.",
    "task": "Thêm một màu cảnh báo nghiệp vụ dùng ở hai màn hình.",
    "expected": "Hai màn hình dùng cùng token và đọc được ở hai theme.",
    "solution": "Định nghĩa ThemeExtension riêng với copyWith và lerp, đăng ký vào ThemeData.",
    "summary": "Token theo vai trò dễ đổi theme hơn màu cố định trên từng widget.",
    "source": "https://docs.flutter.dev/cookbook/design/themes",
    "rn": [
      "Design tokens cũng có thể cung cấp qua React Context.",
      "React Native core không cung cấp ColorScheme theo vai trò Material của Flutter.",
      "const scheme = useColorScheme();\nreturn <ThemeContext.Provider value={scheme === 'dark' ? darkTokens : lightTokens}><App /></ThemeContext.Provider>;"
    ]
  },
  {
    "id": "lists-slivers",
    "definition": "ListView và GridView tổ chức nội dung cuộn. Sliver cho phép phối hợp nhiều vùng cuộn trong một viewport.",
    "theory": [
      "### Chọn danh sách theo cách xem nội dung",
      "`ListView` xếp các mục dọc hoặc ngang. `GridView` xếp chúng theo hàng và cột. Dùng dạng `.builder` và khai báo `itemCount` cho danh sách dài để Flutter tạo mục theo vùng đang hiển thị và vùng đệm cuộn, thay vì tạo trước widget cho toàn bộ danh sách.",
      "### Ghép đầu trang và danh sách trong một vùng cuộn",
      "`CustomScrollView` nhận một chuỗi sliver. Trong ví dụ, `SliverAppBar(pinned: true)` ghim thanh tiêu đề, còn `SliverList.builder` dựng các sản phẩm theo nhu cầu. Cả hai cùng phản hồi vị trí cuộn của một viewport, nên phần tiêu đề và nội dung có thể chuyển động phối hợp.",
      "### Sliver báo gì cho vùng cuộn?",
      "Viewport truyền thông tin như độ lệch cuộn và phần không gian còn cần vẽ. Sliver báo lại độ dài đóng góp vào vùng cuộn và phần cần hiển thị. Khi thêm lưới xen giữa hai danh sách, có thể dùng `SliverGrid` trong cùng `CustomScrollView` để người dùng tiếp tục cuộn trên một trục.",
      "**Đọc bản gốc**  \n[Sử dụng sliver trong Flutter](https://docs.flutter.dev/ui/layout/scrolling/slivers) · [ListView.builder](https://api.flutter.dev/flutter/widgets/ListView/ListView.builder.html)",
    ].join("\n\n"),
    "use": "Danh sách sản phẩm dài với tiêu đề ghim.",
    "code": "CustomScrollView(slivers: [\n  const SliverAppBar(pinned: true, title: Text('Sản phẩm')),\n  SliverList.builder(itemCount: products.length, itemBuilder: (context, i) => ProductTile(product: products[i])),\n]);",
    "explain": "Viewport chia quyền cuộn giữa app bar và danh sách. Builder tạo hàng khi cần.",
    "result": "Tiêu đề ghim trên cùng trong khi các hàng tiếp tục cuộn.",
    "mistake": "Lồng nhiều danh sách shrinkWrap lớn có thể gây đo và dựng quá nhiều hàng.",
    "task": "Chèn lưới sản phẩm nổi bật trước danh sách.",
    "expected": "Hai phần cuộn liên tục cùng tiêu đề ghim.",
    "solution": "Thêm SliverGrid với SliverChildBuilderDelegate trong cùng CustomScrollView.",
    "summary": "Một viewport với nhiều sliver phù hợp nội dung khác kiểu nhưng cuộn chung.",
    "source": "https://docs.flutter.dev/ui/layout/scrolling/slivers",
    "rn": [
      "FlatList virtualize danh sách và hỗ trợ sticky header.",
      "Sliver là giao thức layout của viewport Flutter. FlatList cung cấp abstraction danh sách của React Native.",
      "<FlatList data={products} keyExtractor={p => p.id} renderItem={({ item }) => <ProductTile product={item} />} />;"
    ]
  },
  {
    "id": "basic-animation",
    "definition": "Implicit animation nội suy từ giá trị hiện tại sang giá trị mục tiêu mỗi khi widget nhận cấu hình mới.",
    "theory": [
      "### Từ giá trị đang hiển thị đến giá trị mới",
      "Khi `expanded` đổi, `AnimatedContainer` nhận chiều cao đích mới. Với `duration` 220 ms, widget tự chuyển từ chiều cao đang hiển thị đến đích. `curve` quyết định tốc độ ở từng đoạn thời gian. `Curves.easeOut` cho chuyển động nhanh ở đầu và chậm dần khi đến đích.",
      "### Khi nào cần điều khiển tiến trình",
      "Hoạt ảnh ngầm định hợp với tình huống chỉ cần truyền giá trị đích, như mở và thu gọn tóm tắt đơn hàng. Dùng `AnimationController` khi cần tạm dừng, chạy ngược hoặc phối hợp các hiệu ứng theo cùng tiến trình. Nếu `State` tạo controller thì cũng chịu trách nhiệm gọi `dispose()`.",
      "### Chọn thuộc tính theo hiệu ứng cần thấy",
      "Khi chiều cao card thay đổi, phần nội dung bên dưới cần dịch theo, nên việc Flutter tính lại bố cục là phù hợp. Nếu chỉ muốn một biểu tượng trượt trong khu vực đã có kích thước cố định, `SlideTransition` có thể biểu diễn chuyển động đó. Khi thử trên vùng hẹp, hãy kiểm tra nội dung bên trong card ở cả giữa và cuối chuyển động.",
      "**Đọc bản gốc**  \n[AnimatedContainer](https://api.flutter.dev/flutter/widgets/AnimatedContainer-class.html) · [Tổng quan hoạt ảnh Flutter](https://docs.flutter.dev/ui/animations)",
    ].join("\n\n"),
    "use": "Mở rộng phần tóm tắt đơn hàng khi người dùng nhấn.",
    "code": "AnimatedContainer(\n  duration: const Duration(milliseconds: 220),\n  curve: Curves.easeOut,\n  height: expanded ? 160 : 72,\n  child: const OrderSummary(),\n);",
    "explain": "Đổi expanded làm height mục tiêu đổi, Flutter nội suy các kích thước trung gian.",
    "result": "Thẻ chuyển giữa 72 và 160 theo đường cong easeOut.",
    "mistake": "Hoạt ảnh height có thể kích hoạt layout mỗi frame. Với hiệu ứng trượt thuần túy, cân nhắc SlideTransition.",
    "task": "Tắt hoạt ảnh khi người dùng yêu cầu giảm chuyển động.",
    "expected": "Thẻ đổi trạng thái tức thì nếu tùy chọn được bật.",
    "solution": "Dùng MediaQuery.disableAnimationsOf(context) để chọn Duration.zero.",
    "summary": "Dùng implicit animation khi chỉ cần biểu diễn điểm đầu và cuối.",
    "source": "https://docs.flutter.dev/ui/animations/implicit-animations",
    "rn": [
      "Animated.timing cũng nội suy giá trị theo thời gian.",
      "AnimatedContainer tự theo dõi thay đổi target. Animated.timing cần start và native driver không hỗ trợ height.",
      "Animated.timing(height, { toValue: expanded ? 160 : 72, duration: 220, useNativeDriver: false }).start();"
    ]
  }
] satisfies MaterialRow[];
