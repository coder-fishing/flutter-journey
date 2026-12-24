export const fundamentalsEntrypoints: Record<string, string> = {
  'widget-tree': 'lib/widget_tree.dart',
  'reusable-widget': 'lib/reusable_widget.dart',
  'stateless-widget': 'lib/stateless_widget.dart',
  'build-context': 'lib/build_context.dart',
  'const-key': 'lib/const_key.dart',
  'stateful-widget': 'lib/stateful_widget.dart',
  'set-state': 'lib/set_state.dart',
  'widget-lifecycle': 'lib/widget_lifecycle.dart',
  'element-render-tree': 'lib/element_render_tree.dart',
  'hot-reload': 'lib/hot_reload.dart',
};

const runnableLessons = [
  'material-cupertino', 'row-column-stack', 'layout-constraints', 'responsive-adaptive',
  'theme-data', 'lists-slivers', 'basic-animation', 'events-gestures', 'text-controller',
  'form-validation', 'focus-node', 'overlays', 'navigation', 'local-global-state',
  'notifiers', 'inherited-widget', 'json', 'future-stream-builder', 'solid',
  'presentation', 'domain', 'data-layer', 'entity-dto', 'use-case', 'repository',
  'dependency-inversion',
];

export function hasDartPadExample(lessonId: string) {
  return Object.hasOwn(fundamentalsEntrypoints, lessonId) || runnableLessons.includes(lessonId);
}
