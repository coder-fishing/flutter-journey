export type QuestionRow = readonly [
  id: string,
  lessonId: string,
  prompt: string,
  choices: readonly [string, string, string, string],
  answer: 'a' | 'b' | 'c' | 'd',
  explanation: string,
];
