import { z } from 'zod';
import { lessonById, stageById } from '@/features/lessons/curriculum';

const lessonId = z.string().refine((id) => lessonById.has(id), 'Bài học không tồn tại');
const date = z.iso.datetime({ offset: true }).transform((value) => new Date(value).toISOString());
export const statusSchema = z.enum(['not_started', 'in_progress', 'completed']);
export type LessonStatus = z.infer<typeof statusSchema>;
export const statusLabels: Record<LessonStatus, string> = {
  not_started: 'Chưa bắt đầu', in_progress: 'Đang học', completed: 'Hoàn thành',
};

export const progressSchema = z.object({
  lessonId, status: statusSchema, completedAt: date.nullable(), lastVisitedAt: date.nullable(),
}).refine((value) => (value.status === 'completed') === (value.completedAt !== null));
const noteSchema = z.object({
  id: z.uuid(), lessonId, title: z.string().max(200), content: z.string().max(100000),
  createdAt: date, updatedAt: date,
});
const preferencesSchema = z.object({
  theme: z.enum(['light', 'dark', 'system']),
  expandedStages: z.array(z.string().refine((id) => stageById.has(id))),
  lastLessonId: lessonId.nullable(),
});
export const backupSchema = z.object({
  version: z.literal(1),
  progress: z.record(lessonId, progressSchema),
  notes: z.array(noteSchema),
  preferences: preferencesSchema,
}).refine((value) =>
  Object.entries(value.progress).every(([id, progress]) => id === progress.lessonId) &&
  new Set(value.notes.map((note) => note.id)).size === value.notes.length,
);
export type LessonProgress = z.infer<typeof progressSchema>;
export type PersonalNote = z.infer<typeof noteSchema>;
export type UserPreferences = z.infer<typeof preferencesSchema>;
export type UserData = z.infer<typeof backupSchema>;

export function initialData(seed = true): UserData {
  const time = new Date().toISOString();
  const progress: UserData['progress'] = {};
  if (seed) {
    for (const id of ['widget-tree', 'reusable-widget']) {
      progress[id] = { lessonId: id, status: 'completed', completedAt: time, lastVisitedAt: null };
    }
  }
  return { version: 1, progress, notes: [], preferences: { theme: 'system', expandedStages: ['fundamentals'], lastLessonId: null } };
}

export function parseBackup(input: string): UserData {
  const data = JSON.parse(input);
  if (data?.version === 0) {
    return backupSchema.parse({ ...data, version: 1, preferences: { lastLessonId: null, ...data.preferences } });
  }
  return backupSchema.parse(data);
}

export interface PersistenceAdapter {
  read(): UserData | null | Promise<UserData | null>;
  write(data: UserData): void | Promise<void>;
}

export const storageKey = 'flutter-journey:v1';
export const localPersistence = {
  read() {
    const value = localStorage.getItem(storageKey);
    return value === null ? null : parseBackup(value);
  },
  write(data: UserData) {
    localStorage.setItem(storageKey, JSON.stringify(data));
  },
} satisfies PersistenceAdapter;
