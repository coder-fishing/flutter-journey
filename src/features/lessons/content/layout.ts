import type { MaterialRow } from '../material';

export const layout = [
  {
    "id": "material-cupertino",
    "definition": "Material và Cupertino là hai bộ widget với quy ước tương tác và trình bày riêng.",
    "theory": "MaterialApp cung cấp Material theme và routing. CupertinoApp cung cấp CupertinoTheme. Có thể kết hợp widget, nhưng widget cần đúng ancestor và semantics để hoạt động.",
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
    "theory": "Flex đo con không linh hoạt trước rồi chia phần còn lại giữa Flexible và Expanded. Stack đo con không định vị trước, rồi đặt Positioned theo các cạnh của Stack.",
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
    "theory": "Constraint đi xuống, size đi lên, parent chọn vị trí. Một chiều unbounded có max vô hạn nhưng child vẫn cần size hữu hạn để render.",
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
    "theory": "LayoutBuilder đọc constraint tại vị trí bố trí. MediaQuery hữu ích cho viewport, inset và text scale. Giữ state nghiệp vụ bên ngoài nhánh thay bố cục.",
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
    "theory": "MaterialApp đưa theme xuống cây. Theme.of đăng ký dependency với Theme gần nhất. ColorScheme cung cấp vai trò màu như surface, primary và onPrimary.",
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
    "theory": "Builder tạo child theo nhu cầu viewport và vùng cache. Sliver nhận SliverConstraints và báo SliverGeometry để viewport tính phần cuộn và hiển thị.",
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
    "theory": "AnimatedContainer tự quản lý controller và tween. Explicit animation dùng AnimationController khi cần điều phối tiến độ, đảo chiều hoặc phối hợp nhiều hiệu ứng.",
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
