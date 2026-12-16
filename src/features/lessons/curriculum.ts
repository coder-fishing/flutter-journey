export interface Lesson { id: string; title: string; stageId: string; keywords: string }
export interface LearningStage { id: string; title: string; description: string; lessons: Lesson[] }

const outline = [
  ['fundamentals', 'Flutter Fundamentals', 'Hiểu cách Flutter xây dựng, cập nhật và hiển thị giao diện.', [
    'widget-tree|Widget & Widget Tree|composition declarative',
    'reusable-widget|Reusable Widget & Styling|constructor TextStyle',
    'stateless-widget|StatelessWidget|immutable props',
    'build-context|build() & BuildContext|ancestor scope',
    'const-key|const & Key|identity ValueKey',
    'stateful-widget|StatefulWidget & State|initState mounted',
    'set-state|setState() & Rebuild|dirty element frame',
    'widget-lifecycle|Widget Lifecycle|dispose didUpdateWidget',
    'element-render-tree|Element Tree & RenderObject Tree|layout paint',
    'hot-reload|Hot Reload & Hot Restart|development VM',
  ]],
  ['ui-layout', 'UI & Layout', 'Xây bố cục linh hoạt và giao diện nhất quán trên nhiều thiết bị.', [
    'material-cupertino|Material & Cupertino|platform design',
    'row-column-stack|Row, Column, Stack & Flex|Expanded alignment',
    'layout-constraints|Layout Constraints|bounded BoxConstraints',
    'responsive-adaptive|Responsive & Adaptive UI|LayoutBuilder breakpoints',
    'theme-data|ThemeData & Design System|ColorScheme tokens',
    'lists-slivers|ListView, GridView & Sliver|lazy scroll',
    'basic-animation|Basic Animation|implicit tween',
  ]],
  ['interaction-navigation', 'Interaction & Navigation', 'Xử lý thao tác, biểu mẫu và chuyển màn hình.', [
    'events-gestures|Events & Gestures|tap gesture arena',
    'text-controller|TextEditingController|selection input',
    'form-validation|Form & Validation|FormField errors',
    'focus-node|FocusNode|keyboard focus traversal',
    'overlays|Dialog, BottomSheet & SnackBar|modal ScaffoldMessenger',
    'navigation|Navigator & GoRouter|deep links route',
  ]],
  ['state-management', 'State Management & Hooks', 'Quản lý vòng đời của state và dependency bằng Hooks và Riverpod.', [
    'local-global-state|Local State & Global State|ownership scope',
    'notifiers|ValueNotifier & ChangeNotifier|Listenable lifecycle',
    'inherited-widget|InheritedWidget|dependOnInheritedWidgetOfExactType',
    'hooks-state-effect|Flutter Hooks: useState & useEffect|cleanup',
    'hooks-memo|Flutter Hooks: useMemoized, useCallback & useRef|cache identity',
    'custom-hooks|Custom Hooks|composition lifecycle',
    'riverpod|Riverpod: Provider, Notifier & AsyncNotifier|AsyncValue',
    'hook-consumer|HookConsumerWidget & hooks_riverpod|WidgetRef',
    'dependency-injection|Dependency Injection|override test',
  ]],
  ['clean-architecture', 'Clean Architecture', 'Tách quy tắc nghiệp vụ khỏi UI, mạng và cơ sở dữ liệu.', [
    'solid|SOLID & Dependency Rule|abstraction',
    'feature-first|Feature-first Structure|module boundaries',
    'presentation|Presentation Layer|view model',
    'domain|Domain Layer|business invariants',
    'data-layer|Data Layer|data source mapping',
    'entity-dto|Entity, Model & DTO|serialization',
    'use-case|Use Case|orchestration',
    'repository|Repository Pattern|source of truth',
    'dependency-inversion|Dependency Inversion|interface composition root',
  ]],
  ['networking-storage', 'Networking & Storage', 'Kết nối API và giữ dữ liệu sẵn dùng khi mạng gián đoạn.', [
    'dio|REST API & Dio|HTTP timeout',
    'json|JSON Serialization|jsonDecode',
    'future-stream-builder|FutureBuilder & StreamBuilder|snapshot async',
    'interceptors|Interceptor & Error Handling|DioException',
    'token-refresh|Authentication & Token Refresh|session refresh',
    'drift|SQLite & Drift|transaction migration',
    'secure-storage|Secure Storage|keychain keystore',
    'offline-first|Caching & Offline-first|outbox synchronization',
  ]],
  ['native-integration', 'Native Integration', 'Kết nối Flutter với Android, iOS và phần cứng thiết bị.', [
    'packages-plugins|Flutter Packages & Plugins|pubspec platform interface',
    'platform-channel|Platform Channel|codec bridge',
    'method-event-channel|MethodChannel & EventChannel|stream subscribe',
    'kotlin-swift|Kotlin & Swift Integration|native handler',
    'sensors-camera-gps|Sensors, Camera & GPS|motion DontLift location',
    'permissions-background|Permissions & Background Tasks|WorkManager iOS',
  ]],
  ['testing-production', 'Testing & Production', 'Kiểm thử, đo hiệu năng và phát hành ứng dụng.', [
    'unit-testing|Unit Testing|mock fake test',
    'widget-testing|Widget Testing|pump finder',
    'integration-testing|Integration Testing|device smoke',
    'devtools|Performance & DevTools|profile frame timeline',
    'flavors|Environment & Flavors|dart-define scheme',
    'ci-cd|CI/CD|pipeline artifacts',
    'build-artifacts|Build APK, AAB & IPA|signing',
    'deployment|Deployment|release rollout store',
  ]],
] as const;

export const stages: LearningStage[] = outline.map(([id, title, description, rows]) => ({
  id, title, description,
  lessons: rows.map((row) => {
    const [lessonId, lessonTitle, keywords] = row.split('|');
    return { id: lessonId, title: lessonTitle, stageId: id, keywords };
  }),
}));
export const lessons = stages.flatMap((stage) => stage.lessons);
export const lessonById = new Map(lessons.map((lesson) => [lesson.id, lesson]));
export const stageById = new Map(stages.map((stage) => [stage.id, stage]));

export function searchLessons(query: string) {
  const normalize = (value: string) => value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replaceAll('đ', 'd');
  const terms = normalize(query).trim().split(/\s+/);
  return lessons.filter((lesson) => {
    const text = normalize(`${lesson.title} ${lesson.keywords} ${stageById.get(lesson.stageId)?.title}`);
    return terms.every((term) => text.includes(term));
  });
}
