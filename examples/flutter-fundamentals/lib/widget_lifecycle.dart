import 'package:flutter/material.dart';

import 'dart:async';

void main() => runApp(const MaterialApp(home: ScannerPage()));

class ScannerPage extends StatefulWidget {
  const ScannerPage({super.key});

  @override
  State<ScannerPage> createState() => _ScannerPageState();
}

class _ScannerPageState extends State<ScannerPage> {
  bool scanning = false;

  @override
  Widget build(BuildContext context) => Scaffold(
    body: Center(
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          FilledButton(
            onPressed: () => setState(() => scanning = !scanning),
            child: Text(scanning ? 'Tháo widget quét' : 'Gắn widget quét'),
          ),
          if (scanning) const Scanner(),
        ],
      ),
    ),
  );
}

class Scanner extends StatefulWidget {
  const Scanner({super.key});

  @override
  State<Scanner> createState() => _ScannerState();
}

class _ScannerState extends State<Scanner> {
  late final StreamSubscription<int> subscription;
  int? lastCode;

  @override
  void initState() {
    super.initState();
    debugPrint('initState: bắt đầu quét');
    subscription = Stream.periodic(
      const Duration(seconds: 1),
      (index) => 1000 + index,
    ).listen((code) => setState(() => lastCode = code));
  }

  @override
  void dispose() {
    subscription.cancel();
    debugPrint('dispose: dừng quét');
    super.dispose();
  }

  @override
  Widget build(BuildContext context) =>
      Text(lastCode == null ? 'Chờ dữ liệu…' : 'Mã: $lastCode');
}
