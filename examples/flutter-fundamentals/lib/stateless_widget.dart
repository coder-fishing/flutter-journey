import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(home: StockPage()));

class StockPage extends StatefulWidget {
  const StockPage({super.key});

  @override
  State<StockPage> createState() => _StockPageState();
}

class _StockPageState extends State<StockPage> {
  int count = 3;

  @override
  Widget build(BuildContext context) => Scaffold(
    body: Center(
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          StockLabel(count: count),
          FilledButton(
            onPressed: count == 0 ? null : () => setState(() => count--),
            child: const Text('Giảm tồn kho'),
          ),
        ],
      ),
    ),
  );
}

class StockLabel extends StatelessWidget {
  const StockLabel({required this.count, super.key});

  final int count;

  @override
  Widget build(BuildContext context) =>
      Text(count == 0 ? 'Hết hàng' : '$count sản phẩm');
}
