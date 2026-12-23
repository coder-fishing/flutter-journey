import { backupSchema, type LessonProgress, type PersonalNote, type PersistenceAdapter, type UserData, type UserPreferences } from './model';

type CloudRows = {
  progress: Pick<LessonProgress, 'status'> & { lesson_id: string; completed_at: string | null; last_visited_at: string | null };
  note: Pick<PersonalNote, 'id' | 'title' | 'content'> & { lesson_id: string; created_at: string; updated_at: string };
  preferences: { preferences: UserPreferences };
};

export interface SupabaseSession {
  url: string;
  publishableKey: string;
  accessToken: () => Promise<string>;
}

/** Invoke after explicit reconciliation of the local and cloud snapshots. */
export function supabasePersistence(session: SupabaseSession): PersistenceAdapter {
  async function request(functionName: string, body: unknown) {
    const token = await session.accessToken();
    const response = await fetch(new URL(`/rest/v1/rpc/${functionName}`, session.url), {
      method: 'POST',
      headers: { apikey: session.publishableKey, Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      cache: 'no-store',
    });
    if (!response.ok) throw new Error(`Supabase storage request failed (${response.status})`);
    return response;
  }

  return {
    async read() {
      const response = await request('read_journey_snapshot', {});
      const rows = await response.json() as { progress: CloudRows['progress'][]; notes: CloudRows['note'][]; preferences: CloudRows['preferences'] | null } | null;
      if (!rows?.preferences) return null;
      const progress = Object.fromEntries(rows.progress.map((row) => [row.lesson_id, {
        lessonId: row.lesson_id, status: row.status, completedAt: row.completed_at, lastVisitedAt: row.last_visited_at,
      }]));
      const notes = rows.notes.map((row) => ({
        id: row.id, lessonId: row.lesson_id, title: row.title, content: row.content, createdAt: row.created_at, updatedAt: row.updated_at,
      }));
      return backupSchema.parse({ version: 1, notes, progress, preferences: rows.preferences.preferences });
    },
    async write(data: UserData) {
      const snapshot = backupSchema.parse(data);
      await request('write_journey_snapshot', { snapshot });
    },
  };
}
