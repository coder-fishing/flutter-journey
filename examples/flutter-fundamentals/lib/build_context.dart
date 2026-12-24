import 'package:flutter/material.dart';

void main() => runApp(MaterialApp(
  theme: ThemeData(colorSchemeSeed: Colors.orange),
  home: const Scaffold(body: Center(child: ThemeExample())),
));

class ThemeExample extends StatelessWidget {
  const ThemeExample({super.key});

  @override
  Widget build(BuildContext context) {
    final outerColor = Theme.of(context).colorScheme.primary;
    return Theme(
      data: ThemeData(colorSchemeSeed: Colors.indigo),
      child: Builder(
        builder: (innerContext) {
          final innerColor = Theme.of(innerContext).colorScheme.primary;
          return Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text('Theme bên ngoài', style: TextStyle(color: outerColor)),
              Text('Theme gần Builder', style: TextStyle(color: innerColor)),
            ],
          );
        },
      ),
    );
  }
}
