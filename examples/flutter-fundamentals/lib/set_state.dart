import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(home: SaveTodo()));

class SaveTodo extends StatefulWidget {
  const SaveTodo({super.key});

  @override
  State<SaveTodo> createState() => _SaveTodoState();
}

class _SaveTodoState extends State<SaveTodo> {
  bool done = false;
  bool saving = false;

  Future<void> markDone() async {
    setState(() => saving = true);
    // Mô phỏng thời gian chờ repository lưu.
    await Future<void>.delayed(const Duration(seconds: 1));
    if (!mounted) return;
    setState(() {
      done = true;
      saving = false;
    });
  }

  @override
  Widget build(BuildContext context) => Scaffold(
    body: Center(
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Text(done ? 'Đã hoàn thành' : 'Chưa hoàn thành'),
          FilledButton(
            onPressed: saving || done ? null : markDone,
            child: Text(saving ? 'Đang lưu…' : 'Hoàn thành'),
          ),
        ],
      ),
    ),
  );
}
