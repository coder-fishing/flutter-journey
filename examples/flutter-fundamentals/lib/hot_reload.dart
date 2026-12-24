import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(home: ReloadCounter()));

class ReloadCounter extends StatefulWidget {
  const ReloadCounter({super.key});

  @override
  State<ReloadCounter> createState() => _ReloadCounterState();
}

class _ReloadCounterState extends State<ReloadCounter> {
  int count = 3;

  @override
  Widget build(BuildContext context) => Scaffold(
    body: Center(
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Text('Số đếm: $count'),
          FilledButton(
            onPressed: () => setState(() => count++),
            child: const Text('Tăng'),
          ),
        ],
      ),
    ),
  );
}
