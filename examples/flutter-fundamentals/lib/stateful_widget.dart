import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(
  home: Scaffold(body: Center(child: ReadCounter(title: 'Bài hôm nay'))),
));

class ReadCounter extends StatefulWidget {
  const ReadCounter({required this.title, super.key});

  final String title;

  @override
  State<ReadCounter> createState() => _ReadCounterState();
}

class _ReadCounterState extends State<ReadCounter> {
  int readCount = 0;

  @override
  Widget build(BuildContext context) => Column(
    mainAxisSize: MainAxisSize.min,
    children: [
      Text(widget.title),
      Text('Đã đọc $readCount lần'),
      FilledButton(
        onPressed: () => setState(() => readCount++),
        child: const Text('Đánh dấu đã đọc'),
      ),
    ],
  );
}
