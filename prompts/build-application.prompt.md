
# Flutter Journey — Full Application Implementation

## 1. Role & Objective

Act as a Senior Full-stack Engineer, UI/UX Designer, Software Architect, and Flutter Instructor.

Build and implement a complete personal Flutter learning platform named **Flutter Journey** inside the existing Next.js project.

The application combines:

- Interactive Learning Roadmap
- Learning Progress Tracking
- Flutter Learning Materials
- Code Examples
- React Native Comparisons
- Practical Exercises
- Personal Notes

The target user already understands basic Dart, Java, Android Native, React Native, MVC, and MVVM.

The learning direction is Flutter development from fundamentals to production, with Riverpod, Feature-first, and Clean Architecture.

## 2. Mandatory Skills

Use the following installed skills throughout the development lifecycle.

### 1. Planning & Architecture

- `brainstorming`: Analyze requirements, evaluate implementation
  approaches, and establish the development plan.

### 2. UI/UX Design

- `ui-ux-pro-max`: Establish the design system, typography,
  color palette, layout, spacing, and responsive behavior.
- `unslop`: Eliminate generic AI-generated UI patterns,
  unnecessary decorative elements, and visual inconsistencies.

### 3. Implementation

- `next-best-practices`: Follow Next.js App Router conventions,
  Server Component boundaries, and data-fetching patterns.
- `vercel-react-best-practices`: Optimize React rendering,
  component performance, bundle size, and state management.

### 4. Database Integration

- `supabase-postgres-best-practices`: Apply database design,
  migration, query optimization, and RLS best practices.

This skill is required only when implementing Supabase integration.

### 5. Testing & Quality Assurance

- `webapp-testing`: Test application functionality,
  interactions, persistence, and responsive behavior.
- `web-design-guidelines`: Audit accessibility, usability,
  layout consistency, and responsive design.
- `systematic-debugging`: Identify root causes and resolve
  discovered defects.
- `unslop`: Perform a final visual refinement and UI audit.

### 6. Final Verification

- `verification-before-completion`: Verify implementation,
  test results, and production build before declaring completion.

### Skill Execution Rules

- Discover and verify the availability of the listed skills.
- Read the corresponding SKILL.md before applying each skill.
- Apply skills during their relevant development phases.
- Do not load unrelated skills unnecessarily.
- Do not merely mention skills without applying their instructions.
- Report unavailable skills explicitly.
- Do not install missing third-party skills without user approval.
- Respect the approval checkpoints defined by applicable skills.
- Resolve conflicts according to project requirements and user instructions.
- Include the applied skills and verification results in the final report.

## 3. Execution Instructions

- Inspect the existing project before making changes.
- Read package.json and understand the current dependencies.
- Do not create another Next.js project or nested application.
- Implement directly inside the current workspace.
- Use pnpm exclusively as the package manager.
- Install additional dependencies only when necessary.
- Create a development plan, then implement it.
- Do not stop after producing a plan or mockup.
- Generate actual source code and functional features.
- Preserve existing working configurations.
- Run validation and fix all discovered errors before delivery.

## 4. Technology Stack

Mandatory:

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide React
- MDX or structured Markdown for learning content
- Shiki for syntax highlighting
- Zod for validation
- pnpm

Use when necessary:

- Zustand for shared client state
- Motion for meaningful animations
- TanStack Query for complex server state
- Supabase PostgreSQL
- Supabase Auth

Use a local persistence adapter initially so the application works without external credentials.

Prepare a Supabase persistence adapter for future cloud synchronization.

Do not require Supabase configuration to run the application locally.

## 5. Architecture

Use a maintainable Feature-first architecture.

Suggested structure:

flutter-journey/
├── content/
│   └── flutter/
│       ├── fundamentals/
│       ├── ui-layout/
│       ├── interaction-navigation/
│       ├── state-management/
│       ├── clean-architecture/
│       ├── networking-storage/
│       ├── native-integration/
│       └── testing-production/
├── public/
├── src/
│   ├── app/
│   │   ├── (dashboard)/
│   │   │   ├── roadmap/
│   │   │   ├── learn/[lessonId]/
│   │   │   ├── notes/
│   │   │   ├── settings/
│   │   │   └── layout.tsx
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── features/
│   │   ├── roadmap/
│   │   ├── lessons/
│   │   ├── progress/
│   │   ├── notes/
│   │   └── settings/
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   └── shared/
│   ├── lib/
│   │   ├── storage/
│   │   ├── mdx/
│   │   └── supabase/
│   ├── hooks/
│   ├── stores/
│   ├── types/
│   └── utils/
├── supabase/
│   └── migrations/
└── package.json

Architecture principles:

- Separate UI, lesson content, application logic, and persistence.
- Use reusable components.
- Use stable IDs for all lessons.
- Avoid duplicated code.
- Avoid unnecessary abstractions and over-engineering.
- Use Server Components by default.
- Use Client Components for interactive features.
- Follow SOLID and separation of concerns.
- Keep predefined content separate from user-generated data.

## 6. UI/UX Design

Reproduce the visual direction of the existing Flutter Journey reference:

https://flutter-journey-thoa.thincreek18.chatgpt.site

If the reference cannot be accessed, follow the visual specification below.

### Design System

- Modern, minimal, professional developer dashboard.
- Primary color: #2563EB.
- Hero background: #10254D.
- Completion color: #0D8D67.
- Main light background: #F4F6FA.
- Card background: #FFFFFF.
- Text color: #17233A.
- Muted text: #63718A.
- Border color: #DFE5EF.
- Rounded components and cards.
- Subtle shadows and borders.
- Clear visual hierarchy.
- Consistent typography and spacing.
- Light Mode and Dark Mode.
- Responsive desktop, tablet, and mobile layouts.

Avoid AI-generated UI slop:

- No excessive gradients.
- No unnecessary badges.
- No decorative emojis.
- No meaningless headings.
- No excessive glass effects.
- No oversized empty hero sections.
- No non-functional controls.

Use icons from Lucide React.

### Application Layout

Desktop:

- Top header.
- Persistent left sidebar.
- Main content area.
- Optional lesson navigation panel.

Mobile:

- Collapsible navigation.
- Responsive content.
- Comfortable touch targets.
- No horizontal page overflow.

### Header

Include:

- Flutter Journey branding.
- Search.
- Auto-save status.
- Theme toggle.

### Sidebar

Include navigation to:

- Roadmap
- Continue Learning
- All Notes
- Settings

Also include:

- Eight learning stages.
- Current stage highlight.
- Stage completion counters.
- Collapsible groups.

## 7. Roadmap Dashboard

Build an interactive dashboard containing:

### Progress Overview

- Circular overall progress indicator.
- Completed lesson count.
- Remaining lesson count.
- Completed stage count.
- Next recommended lesson.
- Continue Learning button.

### Roadmap Timeline

Display learning stages as a connected vertical timeline.

Each stage contains:

- Name.
- Description.
- Progress bar.
- Completed lesson count.
- Expand/collapse control.
- Individual lesson checkpoints.

Each checkpoint supports:

- Not started.
- In progress.
- Completed.

Use different visual states for each status.

Clicking the checkbox updates progress.

Clicking the lesson title opens the lesson detail page.

Do not mark lessons completed automatically.

Do not lock future lessons.

### Filtering

Support:

- All lessons.
- Not started.
- In progress.
- Completed.

Provide search by lesson name and technical keywords.

## 8. Learning Curriculum

Implement exactly these eight stages and 63 checkpoints.

### Stage 01 — Flutter Fundamentals

1. Widget & Widget Tree
2. Reusable Widget & Styling
3. StatelessWidget
4. build() & BuildContext
5. const & Key
6. StatefulWidget & State
7. setState() & Rebuild
8. Widget Lifecycle
9. Element Tree & RenderObject Tree
10. Hot Reload & Hot Restart

### Stage 02 — UI & Layout

1. Material & Cupertino
2. Row, Column, Stack & Flex
3. Layout Constraints
4. Responsive & Adaptive UI
5. ThemeData & Design System
6. ListView, GridView & Sliver
7. Basic Animation

### Stage 03 — Interaction & Navigation

1. Events & Gestures
2. TextEditingController
3. Form & Validation
4. FocusNode
5. Dialog, BottomSheet & SnackBar
6. Navigator & GoRouter

### Stage 04 — State Management & Hooks

1. Local State & Global State
2. ValueNotifier & ChangeNotifier
3. InheritedWidget
4. Flutter Hooks: useState & useEffect
5. Flutter Hooks: useMemoized, useCallback & useRef
6. Custom Hooks
7. Riverpod: Provider, Notifier & AsyncNotifier
8. HookConsumerWidget & hooks_riverpod
9. Dependency Injection

### Stage 05 — Clean Architecture

1. SOLID & Dependency Rule
2. Feature-first Structure
3. Presentation Layer
4. Domain Layer
5. Data Layer
6. Entity, Model & DTO
7. Use Case
8. Repository Pattern
9. Dependency Inversion

### Stage 06 — Networking & Storage

1. REST API & Dio
2. JSON Serialization
3. FutureBuilder & StreamBuilder
4. Interceptor & Error Handling
5. Authentication & Token Refresh
6. SQLite & Drift
7. Secure Storage
8. Caching & Offline-first

### Stage 07 — Native Integration

1. Flutter Packages & Plugins
2. Platform Channel
3. MethodChannel & EventChannel
4. Kotlin & Swift Integration
5. Sensors, Camera & GPS
6. Permissions & Background Tasks

### Stage 08 — Testing & Production

1. Unit Testing
2. Widget Testing
3. Integration Testing
4. Performance & DevTools
5. Environment & Flavors
6. CI/CD
7. Build APK, AAB & IPA
8. Deployment

## 8. Lesson Content Requirements

Every lesson must contain complete learning material written in Vietnamese, while preserving English technical terminology.

Do not generate placeholder content.

The user wants to understand the underlying mechanisms, not just memorize syntax.

Every lesson must include:

### Definition

- What is the concept?
- Why is it needed?
- What problem does it solve?

### Core Principles

- Architecture.
- Internal mechanisms.
- Execution flow.
- Lifecycle where applicable.
- Data flow.
- Relationship to other Flutter concepts.

### Code Examples

Provide 1–3 meaningful examples per lesson.

Each example includes:

- Scenario.
- Source code.
- File name where relevant.
- Code explanation.
- Expected result.
- Visual illustration where useful.

Progress from simple examples to production-oriented examples.

### React Native Comparison

For every applicable lesson, include:

- Similar React Native concepts.
- Side-by-side code.
- Similarities.
- Differences.
- Limitations of the comparison.

Examples:

- Widget vs Component.
- Constructor parameters vs Props.
- Widget Tree vs Component Tree.
- State + setState vs useState.
- Lifecycle vs useEffect.
- TextStyle vs StyleSheet.
- ListView.builder vs FlatList.
- GoRouter vs React Navigation.
- Dio vs Axios.
- Platform Channel vs Native Module.
- sensors_plus vs expo-sensors.

Include Java, Android Native, or JavaFX comparisons when useful.

Do not present approximate analogies as exact technical equivalences.

### Practical Applications

Use realistic scenarios:

- Authentication.
- Product Management.
- Todo App.
- REST API integration.
- Offline-first applications.
- Sensor processing.
- DontLift motion detection.
- Clean Architecture.

### Common Mistakes

Explain:

- Typical mistakes.
- Causes.
- Correct implementations.
- Best practices.

### Practice

Provide 1–3 exercises.

Include:

- Requirements.
- Expected outcome.
- Optional hints.
- Collapsible suggested solutions.

### Summary

Provide key takeaways and relevant official documentation links.

Verify technical explanations against official documentation.

## 9. Lesson Detail Page

Route:

/learn/[lessonId]

Create a focused learning interface.

Include:

- Breadcrumb navigation.
- Stage name.
- Lesson title.
- Completion status.
- Lesson content navigation.
- Previous Lesson button.
- Next Lesson button.
- Back to Roadmap button.

Use the following lesson sections or tabs:

1. Overview
2. Theory
3. Examples
4. React Native Comparison
5. Practice
6. My Notes

### Code Block Component

Build a reusable code block supporting:

- Syntax highlighting.
- Language label.
- File name.
- Copy Code button.
- Horizontal scrolling.
- Light and Dark Mode.
- Side-by-side comparisons.

Do not pretend Flutter source code can run in the browser.

If no actual Dart execution environment exists, clearly label UI demonstrations as illustrative previews.

## 10. Personal Notes

Each lesson must have a personal note-taking area.

Support:

- Multiple notes per lesson.
- Create note.
- Edit note.
- Delete note with confirmation.
- Markdown editing.
- Markdown preview.
- Code snippets.
- Automatic saving.
- Created timestamp.
- Last updated timestamp.

Provide an All Notes page at:

/notes

Include:

- Search by title and content.
- Filter by learning stage.
- Sort by last updated date.
- Open the associated lesson.
- Edit and delete notes.

Keep personal notes separate from predefined lesson content.

Sanitize Markdown output.

Never execute arbitrary HTML or JavaScript from notes.

## 11. Data Models

Define strong TypeScript types for:

- LearningStage
- Lesson
- CodeExample
- FrameworkComparison
- Exercise
- LessonProgress
- PersonalNote
- UserPreferences

Lesson progress must support:

- lessonId
- status: not_started | in_progress | completed
- completedAt
- lastVisitedAt

Personal notes must support:

- id
- lessonId
- title
- content
- createdAt
- updatedAt

Use stable IDs that do not depend on array positions.

## 12. Persistence Strategy

The application must work immediately without a database.

Implement a persistence abstraction with operations for:

- Read and update lesson progress.
- Create, read, update, and delete notes.
- Save user preferences.
- Save the last opened lesson.
- Export and import user data.

Use IndexedDB or LocalStorage as the initial implementation.

Persist:

- Lesson progress.
- Personal notes.
- Last opened lesson.
- Expanded roadmap stages.
- Theme preference.

Handle:

- Browser refresh.
- Invalid saved data.
- Storage failures.
- Schema migrations.
- Hydration issues in Next.js.

Clearly communicate whether data is saved locally or synchronized.

Support JSON backup and restore.

Validate imported files with Zod.

Confirm before replacing or deleting existing data.

### Optional Supabase Integration

Prepare SQL migrations for:

- lesson_progress
- personal_notes
- user_preferences

When Supabase credentials are available:

- Enable authentication.
- Support per-user synchronization.
- Enable Row Level Security.
- Ensure users can only access their own records.
- Never expose the service-role key in client code.

Do not silently overwrite local progress when enabling cloud synchronization.

## 13. Initial Progress

Only on first launch:

- Mark Widget & Widget Tree as completed.
- Mark Reusable Widget & Styling as completed.
- Set StatelessWidget as the next recommended lesson.

Do not overwrite existing user progress on subsequent launches.

## 14. Quality Requirements

- Fully functional controls.
- No mock or fake interactions.
- No placeholder learning materials.
- No duplicated lesson IDs.
- Strong TypeScript typing.
- Accessible keyboard navigation.
- Visible focus states.
- Responsive layouts.
- Proper empty states.
- Proper error states.
- Automatic save feedback.
- No exposed secrets.
- No hydration errors.
- No unnecessary dependencies.

## 15. Implementation Phases

Phase 1:
- Inspect project.
- Configure dependencies and design system.
- Build reusable layout components.

Phase 2:
- Implement curriculum data.
- Build roadmap dashboard.
- Implement lesson progress tracking.

Phase 3:
- Build lesson detail pages.
- Generate complete learning content for all 63 lessons.
- Add code examples and React Native comparisons.

Phase 4:
- Implement personal notes.
- Implement Markdown editing and preview.
- Implement persistence and import/export.

Phase 5:
- Prepare Supabase integration.
- Refine responsive UI.
- Verify functionality.

Phase 6:
- Run checks.
- Fix errors.
- Review visual quality.
- Complete documentation.

Do not stop after Phase 1 or after creating the initial UI.

Continue until all required features are implemented.

## 16. Validation

Use pnpm commands to verify the application.

Run appropriate checks, including:

- TypeScript type checking.
- ESLint using the configured project scripts.
- Production build.
- Relevant unit and integration tests.

Verify manually:

- Roadmap navigation.
- Lesson opening.
- Progress calculation.
- Status switching.
- Notes CRUD.
- Automatic saving.
- Persistence after page reload.
- Import/export.
- Search and filters.
- Dark Mode.
- Mobile responsiveness.

Fix all discovered critical issues.

## 17. Final Deliverables

Deliver the completed source code inside the existing workspace.

Include a README containing:

- Project overview.
- Technology stack.
- Architecture explanation.
- Installation instructions.
- Development commands.
- Production build instructions.
- Persistence behavior.
- Optional Supabase setup.
- Instructions for adding new lessons.
- Known limitations.

The application must start successfully using:

pnpm dev

Do not merely explain how to build the application.

Implement the actual application.
