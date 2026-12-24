import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(
  home: Scaffold(body: Center(child: ProductCard())),
));

class ProductCard extends StatelessWidget {
  const ProductCard({super.key});

  @override
  Widget build(BuildContext context) {
    const stock = 0;
    return const Card(
      child: Padding(
        padding: EdgeInsets.all(16),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text('Tai nghe'),
            Text('350.000 đ'),
            if (stock == 0) Text('Hết hàng'),
          ],
        ),
      ),
    );
  }
}
