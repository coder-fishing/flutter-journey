import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(home: TodoPage()));

class TodoPage extends StatefulWidget {
  const TodoPage({super.key});

  @override
  State<TodoPage> createState() => _TodoPageState();
}

class _TodoPageState extends State<TodoPage> {
  List<String> todos = ['Đọc lý thuyết', 'Chạy ví dụ', 'Ghi chú'];
  int nextId = 1;

  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(title: const Text('Việc cần làm')),
    body: ListView(
      children: [
        Wrap(
          alignment: WrapAlignment.center,
          children: [
            TextButton(
              onPressed: () => setState(() => todos = todos.reversed.toList()),
              child: const Text('Đảo thứ tự'),
            ),
            TextButton(
              onPressed: () => setState(() => todos.insert(0, 'Việc mới ${nextId++}')),
              child: const Text('Thêm lên đầu'),
            ),
          ],
        ),
        for (final todo in todos) TodoRow(key: ValueKey(todo), title: todo),
      ],
    ),
  );
}

class TodoRow extends StatefulWidget {
  const TodoRow({required this.title, super.key});

  final String title;

  @override
  State<TodoRow> createState() => _TodoRowState();
}

class _TodoRowState extends State<TodoRow> {
  bool done = false;

  @override
  Widget build(BuildContext context) => CheckboxListTile(
    title: Text(widget.title),
    value: done,
    onChanged: (value) => setState(() => done = value ?? false),
  );
}
