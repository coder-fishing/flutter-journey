import 'dart:convert';

import 'package:flutter/cupertino.dart';
import 'package:flutter/material.dart';

void runDemo(String id) => runApp(MaterialApp(
      debugShowCheckedModeBanner: false,
      theme: ThemeData(colorSchemeSeed: Colors.indigo, useMaterial3: true),
      home: demos[id]!(),
    ));

final Map<String, Widget Function()> demos = {
  'material-cupertino': () => const MaterialCupertinoDemo(),
  'row-column-stack': () => const RowColumnStackDemo(),
  'layout-constraints': () => const ConstraintsDemo(),
  'responsive-adaptive': () => const ResponsiveDemo(),
  'theme-data': () => const ThemeDemo(),
  'lists-slivers': () => const ListGridDemo(),
  'basic-animation': () => const AnimationDemo(),
  'events-gestures': () => const GesturesDemo(),
  'text-controller': () => const ControllerDemo(),
  'form-validation': () => const ValidationDemo(),
  'focus-node': () => const FocusDemo(),
  'overlays': () => const OverlayDemo(),
  'navigation': () => const NavigationDemo(),
  'local-global-state': () => const LocalGlobalDemo(),
  'notifiers': () => const NotifierDemo(),
  'inherited-widget': () => const CurrencyDemo(),
  'json': () => const JsonDemo(),
  'future-stream-builder': () => const AsyncDemo(),
  'solid': () => const ArchitectureDemo(lessonId: 'solid'),
  'presentation': () => const ArchitectureDemo(lessonId: 'presentation'),
  'domain': () => const ArchitectureDemo(lessonId: 'domain'),
  'data-layer': () => const ArchitectureDemo(lessonId: 'data-layer'),
  'entity-dto': () => const ArchitectureDemo(lessonId: 'entity-dto'),
  'use-case': () => const ArchitectureDemo(lessonId: 'use-case'),
  'repository': () => const ArchitectureDemo(lessonId: 'repository'),
  'dependency-inversion': () =>
      const ArchitectureDemo(lessonId: 'dependency-inversion'),
};

class DemoPage extends StatelessWidget {
  const DemoPage({required this.title, required this.child, super.key});
  final String title;
  final Widget child;
  @override
  Widget build(BuildContext context) => Scaffold(
        appBar: AppBar(title: Text(title)),
        body: SafeArea(
            child: Center(
                child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 620),
          child: SingleChildScrollView(
              padding: const EdgeInsets.all(20), child: child),
        ))),
      );
}

class MaterialCupertinoDemo extends StatefulWidget {
  const MaterialCupertinoDemo({super.key});
  @override
  State<MaterialCupertinoDemo> createState() => _MaterialCupertinoDemoState();
}

class _MaterialCupertinoDemoState extends State<MaterialCupertinoDemo> {
  bool useCupertino = false;
  @override
  Widget build(BuildContext context) => DemoPage(
      title: 'Material & Cupertino',
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Text('Cùng một lựa chọn, hai phong cách nền tảng',
              style: Theme.of(context).textTheme.titleMedium),
          const SizedBox(height: 20),
          if (useCupertino)
            CupertinoButton.filled(
                onPressed: () => setState(() => useCupertino = false),
                child: const Text('Cupertino · chạm để đổi'))
          else
            FilledButton(
                onPressed: () => setState(() => useCupertino = true),
                child: const Text('Material · chạm để đổi')),
          const SizedBox(height: 10),
          SwitchListTile(
              title: const Text('Xem giao diện Cupertino'),
              value: useCupertino,
              onChanged: (value) => setState(() => useCupertino = value)),
        ],
      ));
}

class RowColumnStackDemo extends StatefulWidget {
  const RowColumnStackDemo({super.key});
  @override
  State<RowColumnStackDemo> createState() => _RowColumnStackDemoState();
}

class _RowColumnStackDemoState extends State<RowColumnStackDemo> {
  int count = 1;
  @override
  Widget build(BuildContext context) => DemoPage(
      title: 'Row, Column, Stack & Flex',
      child: Column(children: [
        Row(mainAxisAlignment: MainAxisAlignment.center, children: [
          IconButton(
              onPressed: count > 0 ? () => setState(() => count--) : null,
              icon: const Icon(Icons.remove)),
          Text('$count sản phẩm',
              style: Theme.of(context).textTheme.titleLarge),
          IconButton(
              onPressed: () => setState(() => count++),
              icon: const Icon(Icons.add)),
        ]),
        const SizedBox(height: 24),
        Stack(alignment: Alignment.center, children: [
          Container(
              width: 220,
              height: 120,
              decoration: BoxDecoration(
                  color: Colors.indigo.shade100,
                  borderRadius: BorderRadius.circular(16))),
          const Column(mainAxisSize: MainAxisSize.min, children: [
            Icon(Icons.shopping_bag, size: 38),
            Text('Card bên trong Stack')
          ]),
          Positioned(
              right: 18,
              top: 12,
              child: CircleAvatar(radius: 14, child: Text('$count'))),
        ]),
      ]));
}

class ConstraintsDemo extends StatelessWidget {
  const ConstraintsDemo({super.key});
  @override
  Widget build(BuildContext context) => DemoPage(
      title: 'Layout Constraints',
      child: Column(mainAxisSize: MainAxisSize.min, children: [
        const Text('Kéo rộng cửa sổ để xem giới hạn thay đổi'),
        const SizedBox(height: 18),
        LayoutBuilder(builder: (context, constraints) {
          final width = constraints.maxWidth.clamp(0, 420).toDouble();
          return Container(
              width: width,
              height: 94,
              alignment: Alignment.center,
              decoration: BoxDecoration(
                  color: Colors.indigo,
                  borderRadius: BorderRadius.circular(14)),
              child: Text('maxWidth = ${constraints.maxWidth.toInt()} px',
                  style: const TextStyle(color: Colors.white, fontSize: 18)));
        }),
      ]));
}

class ResponsiveDemo extends StatelessWidget {
  const ResponsiveDemo({super.key});
  @override
  Widget build(BuildContext context) => DemoPage(
      title: 'Responsive & Adaptive UI',
      child: LayoutBuilder(builder: (context, constraints) {
        final compact = constraints.maxWidth < 420;
        final items = [
          for (final item in ['Tổng quan', 'Bài học', 'Ghi chú'])
            Chip(
                avatar: const Icon(Icons.check_circle_outline, size: 17),
                label: Text(item))
        ];
        return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text(compact ? 'Bố cục hẹp · xếp dọc' : 'Bố cục rộng · xếp hàng',
              style: Theme.of(context).textTheme.titleMedium),
          const SizedBox(height: 12),
          compact
              ? Column(
                  crossAxisAlignment: CrossAxisAlignment.start, children: items)
              : Wrap(spacing: 10, runSpacing: 8, children: items),
        ]);
      }));
}

class ThemeDemo extends StatefulWidget {
  const ThemeDemo({super.key});
  @override
  State<ThemeDemo> createState() => _ThemeDemoState();
}

class _ThemeDemoState extends State<ThemeDemo> {
  Color color = Colors.indigo;
  @override
  Widget build(BuildContext context) => DemoPage(
      title: 'ThemeData & Design System',
      child: Column(mainAxisSize: MainAxisSize.min, children: [
        Text('Chọn màu chủ đạo', style: Theme.of(context).textTheme.titleLarge),
        const SizedBox(height: 14),
        Wrap(
            spacing: 12,
            children: [
              Colors.indigo,
              Colors.teal,
              Colors.deepOrange,
              Colors.purple
            ]
                .map((item) => IconButton.filled(
                    style: IconButton.styleFrom(backgroundColor: item),
                    onPressed: () => setState(() => color = item),
                    icon: Icon(color == item ? Icons.check : Icons.circle,
                        color: Colors.white)))
                .toList()),
        const SizedBox(height: 16),
        FilledButton(
            onPressed: () {},
            style: FilledButton.styleFrom(backgroundColor: color),
            child: const Text('Nút dùng token màu')),
      ]));
}

class ListGridDemo extends StatefulWidget {
  const ListGridDemo({super.key});
  @override
  State<ListGridDemo> createState() => _ListGridDemoState();
}

class _ListGridDemoState extends State<ListGridDemo> {
  bool grid = false;
  final lessons = [
    'Widget tree',
    'BuildContext',
    'State',
    'Navigation',
    'ThemeData',
    'Animation'
  ];
  @override
  Widget build(BuildContext context) => DemoPage(
      title: 'ListView, GridView & Sliver',
      child: Column(children: [
        SwitchListTile(
            title: Text(grid ? 'GridView.builder' : 'ListView.builder'),
            value: grid,
            onChanged: (value) => setState(() => grid = value)),
        SizedBox(
            height: 290,
            child: grid
                ? GridView.builder(
                    itemCount: lessons.length,
                    gridDelegate:
                        const SliverGridDelegateWithFixedCrossAxisCount(
                            crossAxisCount: 2, childAspectRatio: 2.5),
                    itemBuilder: (context, index) =>
                        Card(child: Center(child: Text(lessons[index]))))
                : ListView.builder(
                    itemCount: lessons.length,
                    itemBuilder: (context, index) => ListTile(
                        leading: CircleAvatar(child: Text('${index + 1}')),
                        title: Text(lessons[index])))),
      ]));
}

class AnimationDemo extends StatefulWidget {
  const AnimationDemo({super.key});
  @override
  State<AnimationDemo> createState() => _AnimationDemoState();
}

class _AnimationDemoState extends State<AnimationDemo> {
  bool expanded = false;
  @override
  Widget build(BuildContext context) => DemoPage(
      title: 'Basic Animation',
      child: Column(mainAxisSize: MainAxisSize.min, children: [
        AnimatedContainer(
            duration: const Duration(milliseconds: 350),
            curve: Curves.easeInOut,
            width: expanded ? 240 : 120,
            height: expanded ? 150 : 90,
            decoration: BoxDecoration(
                color: expanded ? Colors.teal : Colors.indigo,
                borderRadius: BorderRadius.circular(expanded ? 28 : 12)),
            child: const Center(
                child:
                    Icon(Icons.flutter_dash, color: Colors.white, size: 42))),
        const SizedBox(height: 16),
        FilledButton(
            onPressed: () => setState(() => expanded = !expanded),
            child: Text(expanded ? 'Thu nhỏ' : 'Phóng to')),
      ]));
}

class GesturesDemo extends StatefulWidget {
  const GesturesDemo({super.key});
  @override
  State<GesturesDemo> createState() => _GesturesDemoState();
}

class _GesturesDemoState extends State<GesturesDemo> {
  String action = 'Chạm hoặc nhấn giữ thẻ';
  @override
  Widget build(BuildContext context) => DemoPage(
      title: 'Events & Gestures',
      child: Column(mainAxisSize: MainAxisSize.min, children: [
        GestureDetector(
            onTap: () => setState(() => action = 'onTap: mở chi tiết'),
            onLongPress: () =>
                setState(() => action = 'onLongPress: thêm vào mục yêu thích'),
            child: Card(
                color: Theme.of(context).colorScheme.primaryContainer,
                child: const SizedBox(
                    width: 240,
                    height: 120,
                    child: Center(child: Icon(Icons.touch_app, size: 44))))),
        const SizedBox(height: 14),
        Text(action),
      ]));
}

class ControllerDemo extends StatefulWidget {
  const ControllerDemo({super.key});
  @override
  State<ControllerDemo> createState() => _ControllerDemoState();
}

class _ControllerDemoState extends State<ControllerDemo> {
  final controller = TextEditingController();
  @override
  void initState() {
    super.initState();
    controller.addListener(_refreshValue);
  }

  void _refreshValue() => setState(() {});
  @override
  void dispose() {
    controller.removeListener(_refreshValue);
    controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => DemoPage(
      title: 'TextEditingController',
      child: Column(mainAxisSize: MainAxisSize.min, children: [
        TextField(
            controller: controller,
            onChanged: (_) => setState(() {}),
            decoration: InputDecoration(
                labelText: 'Tên bài học',
                suffixIcon: IconButton(
                    onPressed: controller.clear,
                    icon: const Icon(Icons.clear)))),
        const SizedBox(height: 12),
        Text(
            'Giá trị hiện tại: ${controller.text.isEmpty ? '(trống)' : controller.text}'),
      ]));
}

class ValidationDemo extends StatefulWidget {
  const ValidationDemo({super.key});
  @override
  State<ValidationDemo> createState() => _ValidationDemoState();
}

class _ValidationDemoState extends State<ValidationDemo> {
  final key = GlobalKey<FormState>();
  @override
  Widget build(BuildContext context) => DemoPage(
      title: 'Form & Validation',
      child: Form(
          key: key,
          child: Column(mainAxisSize: MainAxisSize.min, children: [
            TextFormField(
                decoration: const InputDecoration(
                    labelText: 'Giá sản phẩm', prefixText: '₫ '),
                keyboardType: TextInputType.number,
                validator: (value) {
                  final price = int.tryParse(value?.trim() ?? '');
                  return price != null && price > 0
                      ? null
                      : 'Nhập số nguyên lớn hơn 0';
                }),
            const SizedBox(height: 12),
            FilledButton(
                onPressed: () {
                  if (key.currentState!.validate())
                    ScaffoldMessenger.of(context).showSnackBar(const SnackBar(
                        content: Text('Dữ liệu hợp lệ, đã lưu!')));
                },
                child: const Text('Kiểm tra và lưu')),
          ])));
}

class FocusDemo extends StatefulWidget {
  const FocusDemo({super.key});
  @override
  State<FocusDemo> createState() => _FocusDemoState();
}

class _FocusDemoState extends State<FocusDemo> {
  final first = FocusNode();
  final second = FocusNode();
  @override
  void dispose() {
    first.dispose();
    second.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => DemoPage(
      title: 'FocusNode',
      child: Column(mainAxisSize: MainAxisSize.min, children: [
        TextField(
            focusNode: first,
            textInputAction: TextInputAction.next,
            onSubmitted: (_) => second.requestFocus(),
            decoration: const InputDecoration(
                labelText: 'Tên đăng nhập',
                helperText: 'Nhấn Next để chuyển focus')),
        TextField(
            focusNode: second,
            obscureText: true,
            decoration: const InputDecoration(labelText: 'Mật khẩu')),
        const SizedBox(height: 10),
        OutlinedButton(
            onPressed: first.requestFocus,
            child: const Text('Đưa focus về ô đầu')),
      ]));
}

class OverlayDemo extends StatelessWidget {
  const OverlayDemo({super.key});
  @override
  Widget build(BuildContext context) => DemoPage(
      title: 'Dialog, BottomSheet & SnackBar',
      child: Wrap(
          alignment: WrapAlignment.center,
          spacing: 10,
          runSpacing: 10,
          children: [
            OutlinedButton(
                onPressed: () => showDialog<void>(
                    context: context,
                    builder: (context) => AlertDialog(
                            title: const Text('Xác nhận'),
                            content: const Text('Bạn muốn lưu thay đổi?'),
                            actions: [
                              TextButton(
                                  onPressed: () => Navigator.pop(context),
                                  child: const Text('Đóng'))
                            ])),
                child: const Text('Mở dialog')),
            OutlinedButton(
                onPressed: () => showModalBottomSheet<void>(
                    context: context,
                    builder: (context) => const SafeArea(
                        child: Padding(
                            padding: EdgeInsets.all(28),
                            child:
                                Text('Bottom sheet: thêm lựa chọn ngữ cảnh')))),
                child: const Text('Mở bottom sheet')),
            FilledButton(
                onPressed: () => ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(content: Text('Đã lưu ghi chú'))),
                child: const Text('Hiện SnackBar')),
          ]));
}

class NavigationDemo extends StatelessWidget {
  const NavigationDemo({super.key});
  @override
  Widget build(BuildContext context) => DemoPage(
      title: 'Navigator',
      child: Center(
          child: FilledButton.icon(
              onPressed: () => Navigator.of(context).push(
                  MaterialPageRoute<void>(builder: (_) => const DetailsPage())),
              icon: const Icon(Icons.open_in_new),
              label: const Text('Đi đến trang chi tiết'))));
}

class DetailsPage extends StatelessWidget {
  const DetailsPage({super.key});
  @override
  Widget build(BuildContext context) => DemoPage(
      title: 'Trang chi tiết',
      child: Column(mainAxisSize: MainAxisSize.min, children: [
        const Icon(Icons.menu_book, size: 44),
        const SizedBox(height: 12),
        const Text('Navigator.push mở route mới.'),
        const SizedBox(height: 12),
        OutlinedButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('Navigator.pop quay lại')),
      ]));
}

class LocalGlobalDemo extends StatefulWidget {
  const LocalGlobalDemo({super.key});
  @override
  State<LocalGlobalDemo> createState() => _LocalGlobalDemoState();
}

class _LocalGlobalDemoState extends State<LocalGlobalDemo> {
  int cart = 0;
  bool expanded = false;
  @override
  Widget build(BuildContext context) => DemoPage(
      title: 'Local State & Global State',
      child: Column(mainAxisSize: MainAxisSize.min, children: [
        Text('Giỏ hàng dùng chung: $cart',
            style: Theme.of(context).textTheme.titleLarge),
        SwitchListTile(
            title: const Text('Bảng chi tiết · state cục bộ'),
            value: expanded,
            onChanged: (value) => setState(() => expanded = value)),
        if (expanded)
          const Text('Mở / đóng phần này chỉ ảnh hưởng component hiện tại.'),
        const SizedBox(height: 12),
        FilledButton(
            onPressed: () => setState(() => cart++),
            child: const Text('Thêm sản phẩm vào giỏ')),
      ]));
}

class NotifierDemo extends StatefulWidget {
  const NotifierDemo({super.key});
  @override
  State<NotifierDemo> createState() => _NotifierDemoState();
}

class _NotifierDemoState extends State<NotifierDemo> {
  final selected = ValueNotifier<int>(0);
  @override
  void dispose() {
    selected.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => DemoPage(
      title: 'ValueNotifier & ChangeNotifier',
      child: Column(mainAxisSize: MainAxisSize.min, children: [
        ValueListenableBuilder<int>(
            valueListenable: selected,
            builder: (context, count, _) => Text('$count mục đã chọn',
                style: Theme.of(context).textTheme.titleLarge)),
        const SizedBox(height: 12),
        Wrap(spacing: 8, children: [
          for (var i = 1; i <= 3; i++)
            OutlinedButton(
                onPressed: () => selected.value = i, child: Text('Chọn $i'))
        ]),
      ]));
}

class CurrencyScope extends InheritedWidget {
  const CurrencyScope(
      {required this.currency, required super.child, super.key});
  final String currency;
  static CurrencyScope of(BuildContext context) =>
      context.dependOnInheritedWidgetOfExactType<CurrencyScope>()!;
  @override
  bool updateShouldNotify(CurrencyScope oldWidget) =>
      currency != oldWidget.currency;
}

class CurrencyDemo extends StatefulWidget {
  const CurrencyDemo({super.key});
  @override
  State<CurrencyDemo> createState() => _CurrencyDemoState();
}

class _CurrencyDemoState extends State<CurrencyDemo> {
  String currency = '₫';
  @override
  Widget build(BuildContext context) => DemoPage(
      title: 'InheritedWidget',
      child: CurrencyScope(
          currency: currency,
          child: Builder(
              builder: (context) =>
                  Column(mainAxisSize: MainAxisSize.min, children: [
                    Text(
                        'Giá từ widget con: ${CurrencyScope.of(context).currency} 120.000',
                        style: Theme.of(context).textTheme.titleLarge),
                    const SizedBox(height: 12),
                    SegmentedButton<String>(
                        segments: const [
                          ButtonSegment(value: '₫', label: Text('VND')),
                          ButtonSegment(value: r'$', label: Text('USD'))
                        ],
                        selected: {
                          currency
                        },
                        onSelectionChanged: (value) =>
                            setState(() => currency = value.first)),
                  ]))));
}

class JsonDemo extends StatelessWidget {
  const JsonDemo({super.key});
  @override
  Widget build(BuildContext context) {
    const source =
        '[{"name":"Tai nghe","price":350000},{"name":"Bàn phím","price":890000}]';
    final products = (jsonDecode(source) as List).cast<Map<String, dynamic>>();
    return DemoPage(
        title: 'JSON Serialization',
        child: Column(children: [
          const Text('jsonDecode chuyển chuỗi JSON thành danh sách Dart.'),
          for (final product in products)
            Card(
                child: ListTile(
                    title: Text(product['name'] as String),
                    trailing: Text('${product['price']} đ'))),
        ]));
  }
}

class AsyncDemo extends StatelessWidget {
  const AsyncDemo({super.key});
  Future<String> loadLesson() async {
    await Future<void>.delayed(const Duration(seconds: 1));
    return 'Nội dung đã tải xong';
  }

  @override
  Widget build(BuildContext context) => DemoPage(
      title: 'FutureBuilder & StreamBuilder',
      child: Column(mainAxisSize: MainAxisSize.min, children: [
        FutureBuilder<String>(
            future: loadLesson(),
            builder: (context, snapshot) {
              if (snapshot.connectionState != ConnectionState.done)
                return const CircularProgressIndicator();
              if (snapshot.hasError) return Text('Lỗi: ${snapshot.error}');
              return Card(
                  child: Padding(
                      padding: const EdgeInsets.all(18),
                      child: Text(snapshot.data!)));
            }),
        const SizedBox(height: 12),
        const Text(
            'snapshot.connectionState quyết định trạng thái loading, data hoặc error.'),
      ]));
}

class ArchitectureDemo extends StatefulWidget {
  const ArchitectureDemo({required this.lessonId, super.key});
  final String lessonId;
  @override
  State<ArchitectureDemo> createState() => _ArchitectureDemoState();
}

class _ArchitectureDemoState extends State<ArchitectureDemo> {
  String? result;

  String runExample() {
    switch (widget.lessonId) {
      case 'solid':
        return 'Giá sau giảm học viên: ${Checkout(StudentDiscount()).total(100000)} đ';
      case 'presentation':
        final model = CatalogViewModel()..search('Flutter');
        return 'ViewModel lọc được ${model.visible.length} bài: ${model.visible.join(', ')}';
      case 'domain':
        try {
          Product(name: 'Tai nghe', price: 0);
        } on ArgumentError catch (error) {
          return 'Domain từ chối dữ liệu: ${error.message}';
        }
        return 'Giá hợp lệ.';
      case 'data-layer':
        final product = ProductMapper.fromMap(ProductDataSource().fetch());
        return 'Data layer ánh xạ: ${product.name}, ${product.price} đ';
      case 'entity-dto':
        final product =
            ProductDto.fromMap({'name': 'Bàn phím', 'price': '890000'})
                .toEntity();
        return 'DTO chuyển thành entity: ${product.name}, ${product.price} đ';
      case 'use-case':
        return 'Use case tạo việc hợp lệ: ${CreateTodo().call('Ôn tập Clean Architecture').title}';
      case 'repository':
        final repository = MemoryTodoRepository()
          ..add('Đọc bài học')
          ..add('Chạy ví dụ');
        final todos = repository.list();
        return 'Repository trả về ${todos.length} việc: ${todos.map((todo) => todo.title).join(', ')}';
      case 'dependency-inversion':
        final useCase = CreateTodoUseCase(MemoryTodoRepository());
        return 'Use case nhận repository qua constructor: ${useCase.create('Tách phụ thuộc').title}';
    }
    return 'Không có ví dụ cho bài này.';
  }

  @override
  Widget build(BuildContext context) {
    const titles = {
      'solid': 'SOLID & Dependency Rule',
      'presentation': 'Presentation Layer',
      'domain': 'Domain Layer',
      'data-layer': 'Data Layer',
      'entity-dto': 'Entity, Model & DTO',
      'use-case': 'Use Case',
      'repository': 'Repository Pattern',
      'dependency-inversion': 'Dependency Inversion',
    };
    const notes = {
      'solid':
          'Checkout phụ thuộc vào hợp đồng DiscountPolicy, nên có thể thay chính sách mà không sửa logic tính tiền.',
      'presentation':
          'ViewModel giữ trạng thái trình bày và biến đổi dữ liệu cho giao diện.',
      'domain': 'Entity giữ quy tắc nghiệp vụ và chặn trạng thái không hợp lệ.',
      'data-layer':
          'Data source trả dữ liệu thô. Mapper chuyển dữ liệu thành kiểu domain.',
      'entity-dto':
          'DTO nhận định dạng từ API rồi chuyển sang entity mà nghiệp vụ sử dụng.',
      'use-case':
          'Use case kiểm tra đầu vào và thực hiện một hành động nghiệp vụ.',
      'repository':
          'Repository cung cấp giao diện đọc ghi thống nhất trước nguồn dữ liệu.',
      'dependency-inversion':
          'Use case nhận abstraction qua constructor để test có thể thay bằng fake.',
    };
    return DemoPage(
        title: titles[widget.lessonId]!,
        child: Column(mainAxisSize: MainAxisSize.min, children: [
          Text(notes[widget.lessonId]!),
          const SizedBox(height: 14),
          FilledButton.icon(
              onPressed: () => setState(() => result = runExample()),
              icon: const Icon(Icons.play_arrow),
              label: const Text('Chạy ví dụ')),
          if (result != null) ...[
            const SizedBox(height: 12),
            Card(
                child: Padding(
                    padding: const EdgeInsets.all(16),
                    child: Text(result!,
                        style: Theme.of(context).textTheme.bodyLarge))),
          ],
        ]));
  }
}

abstract interface class DiscountPolicy {
  int apply(int price);
}

class StudentDiscount implements DiscountPolicy {
  @override
  int apply(int price) => (price * 0.9).round();
}

class Checkout {
  Checkout(this.policy);
  final DiscountPolicy policy;
  int total(int price) => policy.apply(price);
}

class CatalogViewModel {
  final List<String> _lessons = [
    'Flutter cơ bản',
    'Flutter nâng cao',
    'Dart cơ bản'
  ];
  List<String> visible = [];
  void search(String query) => visible = _lessons
      .where((lesson) => lesson.toLowerCase().contains(query.toLowerCase()))
      .toList();
}

class Product {
  Product({required this.name, required this.price}) {
    if (name.trim().isEmpty)
      throw ArgumentError('Tên sản phẩm không được để trống');
    if (price <= 0) throw ArgumentError('Giá phải lớn hơn 0');
  }
  final String name;
  final int price;
}

class ProductDataSource {
  Map<String, Object> fetch() => {'name': 'Tai nghe', 'price': 350000};
}

class ProductMapper {
  static Product fromMap(Map<String, Object> data) =>
      Product(name: data['name']! as String, price: data['price']! as int);
}

class ProductDto {
  ProductDto({required this.name, required this.price});
  final String name;
  final String price;
  factory ProductDto.fromMap(Map<String, Object> map) =>
      ProductDto(name: map['name']! as String, price: map['price']! as String);
  Product toEntity() => Product(name: name, price: int.parse(price));
}

class Todo {
  const Todo(this.title);
  final String title;
}

class CreateTodo {
  Todo call(String title) {
    if (title.trim().isEmpty)
      throw ArgumentError('Tiêu đề không được để trống');
    return Todo(title.trim());
  }
}

class MemoryTodoRepository implements TodoRepository {
  final List<Todo> _todos = [];
  void add(String title) => _todos.add(Todo(title));
  List<Todo> list() => List.unmodifiable(_todos);
  @override
  Todo save(Todo todo) {
    _todos.add(todo);
    return todo;
  }
}

abstract interface class TodoRepository {
  Todo save(Todo todo);
}

class CreateTodoUseCase {
  CreateTodoUseCase(this.repository);
  final TodoRepository repository;
  Todo create(String title) => repository.save(CreateTodo().call(title));
}
