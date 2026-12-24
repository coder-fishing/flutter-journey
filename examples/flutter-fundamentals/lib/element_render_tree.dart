import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(
  home: Scaffold(body: Center(child: ConstraintDemo())),
));

class ConstraintDemo extends StatelessWidget {
  const ConstraintDemo({super.key});

  @override
  Widget build(BuildContext context) => ConstrainedBox(
    constraints: const BoxConstraints(maxWidth: 150),
    child: SizedBox(
      width: 200,
      height: 90,
      child: LayoutBuilder(
        builder: (context, constraints) => ColoredBox(
          color: Colors.indigo,
          child: Center(
            child: Text('${constraints.maxWidth.toInt()} px', style: const TextStyle(color: Colors.white)),
          ),
        ),
      ),
    ),
  );
}
