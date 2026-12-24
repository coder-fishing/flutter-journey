import 'server-only';

import { lessonById, stageById, stages } from '@/features/lessons/curriculum';
import { questionRows } from './questions';
import type { QuestionRow } from './question-row';
import type { QuizAnswer, QuizQuestion, QuizResult } from './types';

interface GradedQuestion extends QuizQuestion {
  lessonId: string;
  correctChoiceId: string;
  explanation: string;
}

interface StageQuiz {
  stageId: string;
  questions: GradedQuestion[];
}

const choiceIds = ['a', 'b', 'c', 'd'] as const;
export const questionsPerQuiz = 10;

function buildQuiz(stageId: string, rows: readonly QuestionRow[]): StageQuiz {
  const stage = stageById.get(stageId);
  if (!stage || rows.length !== questionsPerQuiz) throw new Error(`Invalid quiz size or stage: ${stageId}`);

  const questionIds = new Set<string>();
  const coveredLessons = new Set<string>();
  const questions = rows.map(([id, lessonId, prompt, options, correctChoiceId, explanation]) => {
    const distinctOptions = new Set(options.map((option) => option.trim().toLowerCase()));
    if (!id || questionIds.has(id) || lessonById.get(lessonId)?.stageId !== stageId
      || !prompt.trim() || !explanation.trim() || options.length !== choiceIds.length
      || distinctOptions.size !== choiceIds.length || distinctOptions.has('') || !choiceIds.includes(correctChoiceId)) {
      throw new Error(`Invalid question: ${stageId}/${id}`);
    }
    questionIds.add(id);
    coveredLessons.add(lessonId);
    return { id, prompt, choices: options.map((text, index) => ({ id: choiceIds[index], text })), lessonId, correctChoiceId, explanation };
  });

  if (stage.lessons.some((lesson) => !coveredLessons.has(lesson.id))) throw new Error(`Missing lesson coverage: ${stageId}`);
  return { stageId, questions };
}

const quizzes = new Map(Object.entries(questionRows).map(([stageId, rows]) => [stageId, buildQuiz(stageId, rows)]));
if (stages.some((stage) => !quizzes.has(stage.id))) throw new Error('Every learning stage needs a quiz');

export function publicQuestions(stageId: string): QuizQuestion[] | undefined {
  return quizzes.get(stageId)?.questions.map(({ id, prompt, choices }) => ({ id, prompt, choices }));
}

export function scoreQuiz(stageId: string, answers: readonly QuizAnswer[]): QuizResult | null {
  const quiz = quizzes.get(stageId);
  if (!quiz || answers.length !== quiz.questions.length) return null;
  const byQuestion = new Map(answers.map(({ questionId, choiceId }) => [questionId, choiceId]));
  if (byQuestion.size !== answers.length) return null;

  const review: QuizResult['review'] = [];
  for (const question of quiz.questions) {
    const selectedChoiceId = byQuestion.get(question.id);
    if (!selectedChoiceId || !question.choices.some(({ id }) => id === selectedChoiceId)) return null;
    const { id, correctChoiceId, explanation, lessonId } = question;
    review.push({ questionId: id, selectedChoiceId, correctChoiceId, explanation, lessonId, lessonTitle: lessonById.get(lessonId)!.title });
  }
  return {
    correct: review.filter((entry) => entry.selectedChoiceId === entry.correctChoiceId).length,
    total: review.length,
    review,
  };
}
