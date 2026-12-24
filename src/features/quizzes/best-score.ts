import { z } from 'zod';
import type { QuizBestScore } from './types';

const keyPrefix = 'flutter-journey:quiz-best:v1:';
const bestScoreSchema = z.object({ correct: z.int().min(0), total: z.int().min(1) })
  .refine(({ correct, total }) => correct <= total);

export function scoreKey(stageId: string, accountId?: string) {
  const scope = accountId ? `account:${accountId}` : 'guest';
  return `${keyPrefix}${scope}:${stageId}`;
}

export function parseBestScore(raw: string | null, total: number): QuizBestScore | null {
  if (!raw) return null;
  let parsed: unknown;
  try { parsed = JSON.parse(raw); } catch { return null; }
  const result = bestScoreSchema.safeParse(parsed);
  return result.success && result.data.total === total ? result.data : null;
}

export const scoreChanged = 'flutter-journey:quiz-score-changed';

export function saveBestScore(key: string, score: QuizBestScore) {
  const current = parseBestScore(localStorage.getItem(key), score.total);
  if (current && current.correct >= score.correct) return;
  localStorage.setItem(key, JSON.stringify(score));
  window.dispatchEvent(new Event(scoreChanged));
}
