'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { lessonById } from '@/features/lessons/curriculum';
import { currentAccountId } from '@/features/auth/session';
import { progressSchema, type LessonProgress, type LessonStatus, type UserData } from '@/lib/storage/model';

type Progress = UserData['progress'];
type CloudSave = 'loading' | 'saved' | 'saving' | 'error';

const emptyProgress: Progress = {};
const initial = { userId: null as string | null, progress: emptyProgress, save: 'loading' as CloudSave, loaded: false };
let state = initial;
let request: AbortController | undefined;
const listeners = new Set<() => void>();

function publish(next: typeof initial) {
  state = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

async function table() {
  const { getSupabaseBrowserClient } = await import('@/lib/supabase/browser');
  return getSupabaseBrowserClient().from('lesson_progress');
}

async function read(userId: string, signal: AbortSignal) {
  const query = await table();
  const { data, error } = await query.select('lesson_id,status,completed_at,last_visited_at')
    .eq('user_id', userId).abortSignal(signal);
  if (error) throw error;

  const progress: Progress = {};
  for (const row of data) {
    if (!lessonById.has(row.lesson_id)) continue;
    const entry = progressSchema.parse({
      lessonId: row.lesson_id, status: row.status, completedAt: row.completed_at, lastVisitedAt: row.last_visited_at,
    });
    progress[entry.lessonId] = entry;
  }
  return progress;
}

function row(userId: string, entry: LessonProgress) {
  return {
    user_id: userId, lesson_id: entry.lessonId, status: entry.status,
    completed_at: entry.completedAt, last_visited_at: entry.lastVisitedAt,
  };
}

function isCurrent(userId: string, signal: AbortSignal) {
  return !signal.aborted && currentAccountId() === userId && state.userId === userId;
}

async function load(userId: string) {
  request?.abort();
  request = new AbortController();
  const { signal } = request;
  const previous = state.userId === userId ? state.progress : emptyProgress;
  publish({ userId, progress: previous, save: 'loading', loaded: false });
  try {
    const progress = await read(userId, signal);
    if (isCurrent(userId, signal)) publish({ userId, progress, save: 'saved', loaded: true });
  } catch {
    if (isCurrent(userId, signal)) publish({ userId, progress: previous, save: 'error', loaded: false });
  }
}

export function retryCloudProgress() {
  const userId = currentAccountId();
  if (userId && state.save !== 'saving') void load(userId);
}

export function useCloudProgress(userId: string | null) {
  const snapshot = useSyncExternalStore(subscribe, () => state, () => initial);
  useEffect(() => {
    if (state.userId === userId) return;
    if (userId) void load(userId);
    else {
      request?.abort();
      publish(initial);
    }
  }, [userId]);
  return snapshot.userId === userId ? snapshot : initial;
}

async function write(
  userId: string,
  operation: (signal: AbortSignal) => Promise<Progress>,
) {
  if (state.userId !== userId || !state.loaded || state.save === 'saving' || !request) return false;
  const { signal } = request;
  const previous = state.progress;
  publish({ userId, progress: previous, save: 'saving', loaded: true });
  try {
    const progress = await operation(signal);
    if (!isCurrent(userId, signal)) return false;
    publish({ userId, progress, save: 'saved', loaded: true });
    return true;
  } catch {
    if (isCurrent(userId, signal)) publish({ userId, progress: previous, save: 'error', loaded: true });
    return false;
  }
}

export function saveCloudLesson(userId: string, lessonId: string, status: LessonStatus) {
  return write(userId, async (signal) => {
    const previous = state.progress[lessonId];
    const now = new Date().toISOString();
    const entry: LessonProgress = {
      lessonId,
      status,
      completedAt: status === 'completed' ? previous?.completedAt ?? now : null,
      lastVisitedAt: previous?.lastVisitedAt ?? null,
    };
    const query = await table();
    if (!isCurrent(userId, signal)) throw new Error('Account changed');
    const { error } = await query.upsert(row(userId, entry), { onConflict: 'user_id,lesson_id' }).abortSignal(signal);
    if (error) throw error;
    return { ...state.progress, [lessonId]: entry };
  });
}

export function importLocalProgress(userId: string, localProgress: Progress) {
  return write(userId, async (signal) => {
    const newRows = Object.values(localProgress)
      .filter((entry) => entry.status !== 'not_started' && !state.progress[entry.lessonId])
      .map((entry) => row(userId, entry));
    if (newRows.length === 0) return state.progress;

    const query = await table();
    if (!isCurrent(userId, signal)) throw new Error('Account changed');
    const { error } = await query.upsert(newRows, { onConflict: 'user_id,lesson_id', ignoreDuplicates: true }).abortSignal(signal);
    if (error) throw error;
    return read(userId, signal);
  });
}
