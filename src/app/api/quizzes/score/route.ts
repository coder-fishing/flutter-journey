import { z } from 'zod';
import { questionsPerQuiz, scoreQuiz } from '@/features/quizzes/bank';

const submission = z.strictObject({
  stageId: z.string().min(1).max(64),
  answers: z.array(z.strictObject({ questionId: z.string().min(1).max(80), choiceId: z.enum(['a', 'b', 'c', 'd']) })).length(questionsPerQuiz),
});

export async function POST(request: Request) {
  const parsed = submission.safeParse(await request.json().catch(() => null));
  const result = parsed.success ? scoreQuiz(parsed.data.stageId, parsed.data.answers) : null;
  if (!result) return Response.json({ error: 'Bài làm không hợp lệ. Hãy kiểm tra lại các câu trả lời.' }, { status: 400 });
  return Response.json(result, { headers: { 'Cache-Control': 'no-store' } });
}
