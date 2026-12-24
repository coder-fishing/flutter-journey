import 'package:flutter/material.dart';

void main() => runApp(MaterialApp(
  theme: ThemeData(colorSchemeSeed: Colors.indigo),
  home: const Scaffold(
    body: Center(
      child: SizedBox(
        width: 220,
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            ProductName(name: 'Tai nghe Bluetooth chống ồn chủ động'),
            Divider(),
            ProductName(
              name: 'Tai nghe Bluetooth chống ồn chủ động',
              maxLines: 2,
            ),
          ],
        ),
      ),
    ),
  ),
));

class ProductName extends StatelessWidget {
  const ProductName({required this.name, this.maxLines = 1, super.key});

  final String name;
  final int maxLines;

  @override
  Widget build(BuildContext context) => Text(
    name,
    maxLines: maxLines,
    overflow: TextOverflow.ellipsis,
    style: Theme.of(context).textTheme.titleMedium,
  );
}
