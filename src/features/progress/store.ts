'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { lessons } from '@/features/lessons/curriculum';
import { initialData, localPersistence, storageKey, type LessonStatus, type PersonalNote, type UserData, type UserPreferences } from '@/lib/storage/model';

type SaveState = 'loading' | 'saved' | 'error';
const serverSnapshot = { data: initialData(), save: 'loading' as SaveState };
let snapshot = serverSnapshot;
let initialized = false;
let unreadable = false;
const listeners = new Set<() => void>();

function emit(data: UserData, save: SaveState) {
  snapshot = { data, save };
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

function persist(data: UserData, replace = false) {
  if (unreadable && !replace) return emit(data, 'error');
  try {
    localPersistence.write(data);
    unreadable = false;
    emit(data, 'saved');
  } catch {
    emit(data, 'error');
  }
}

function initialize() {
  if (initialized) return;
  initialized = true;
  try {
    const stored = localPersistence.read();
    if (stored) emit(stored, 'saved');
    else persist(initialData());
  } catch {
    unreadable = true;
    emit(initialData(false), 'error');
  }
  window.addEventListener('storage', (event) => {
    if (event.key !== storageKey && event.key !== null) return;
    try {
      const stored = localPersistence.read();
      unreadable = false;
      emit(stored ?? initialData(false), 'saved');
    } catch {
      unreadable = true;
      emit(snapshot.data, 'error');
    }
  });
}

function update(transform: (data: UserData) => UserData) {
  initialize();
  persist(transform(snapshot.data));
}

export function useJourney() {
  const value = useSyncExternalStore(subscribe, () => snapshot, () => serverSnapshot);
  useEffect(initialize, []);
  return value;
}

export function statusOf(data: UserData, id: string): LessonStatus {
  return data.progress[id]?.status ?? 'not_started';
}

export function nextLesson(data: UserData) {
  return lessons.find((lesson) => statusOf(data, lesson.id) !== 'completed');
}

export function continueId(data: UserData) {
  const last = data.preferences.lastLessonId;
  return (last && statusOf(data, last) !== 'completed' ? last : nextLesson(data)?.id) ?? lessons[0].id;
}

export function setProgress(id: string, status: LessonStatus) {
  update((data) => ({
    ...data,
    progress: { ...data.progress, [id]: {
      lessonId: id, status,
      completedAt: status === 'completed' ? data.progress[id]?.completedAt ?? new Date().toISOString() : null,
      lastVisitedAt: data.progress[id]?.lastVisitedAt ?? null,
    } },
  }));
}

export function visitLesson(id: string) {
  update((data) => ({
    ...data,
    preferences: { ...data.preferences, lastLessonId: id },
    progress: { ...data.progress, [id]: {
      lessonId: id, status: statusOf(data, id),
      completedAt: data.progress[id]?.completedAt ?? null,
      lastVisitedAt: new Date().toISOString(),
    } },
  }));
}

export function setPreferences(changes: Partial<UserPreferences>) {
  update((data) => ({ ...data, preferences: { ...data.preferences, ...changes } }));
}

export function toggleStage(id: string) {
  update((data) => {
    const ids = data.preferences.expandedStages;
    const expandedStages = ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
    return { ...data, preferences: { ...data.preferences, expandedStages } };
  });
}

export function openStage(id: string) {
  initialize();
  const ids = snapshot.data.preferences.expandedStages;
  if (!ids.includes(id)) setPreferences({ expandedStages: [...ids, id] });
}

export function addNote(lessonId: string) {
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  update((data) => ({ ...data, notes: [...data.notes, { id, lessonId, title: '', content: '', createdAt: now, updatedAt: now }] }));
  return id;
}

export function editNote(id: string, changes: Partial<Pick<PersonalNote, 'title' | 'content'>>) {
  update((data) => ({ ...data, notes: data.notes.map((note) => note.id === id
    ? { ...note, ...changes, updatedAt: new Date().toISOString() } : note) }));
}

export function deleteNote(id: string) {
  update((data) => ({ ...data, notes: data.notes.filter((note) => note.id !== id) }));
}

export function restoreData(data: UserData) {
  initialize();
  persist(data, true);
}
