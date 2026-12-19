export interface CodeExample { language: 'dart' | 'tsx' | 'bash' | 'yaml' | 'kotlin' | 'swift'; file: string; code: string }
export interface FrameworkComparison { analogy: string; difference: string; example: CodeExample }
export interface Exercise { task: string; expected: string; solution: string }
export interface LessonMaterial {
  definition: string; theory: string; scenario: string; explanation: string; result: string;
  mistake: string; example: CodeExample; comparison?: FrameworkComparison;
  exercise: Exercise; summary: string; source: string;
}

export type MaterialRow = {
  id: string; definition: string; theory: string; use: string; code: string; explain: string;
  result: string; mistake: string; task: string; expected: string; solution: string; summary: string; source: string;
  file?: string; language?: CodeExample['language']; rn?: [analogy: string, difference: string, code: string];
};

export function material(row: MaterialRow): LessonMaterial {
  return {
    definition: row.definition, theory: row.theory, scenario: row.use, explanation: row.explain, result: row.result,
    mistake: row.mistake, example: { code: row.code, language: row.language ?? 'dart', file: row.file ?? 'example.dart' },
    exercise: { task: row.task, expected: row.expected, solution: row.solution }, summary: row.summary, source: row.source,
    comparison: row.rn ? { analogy: row.rn[0], difference: row.rn[1], example: { language: 'tsx', file: 'Example.tsx', code: row.rn[2] } } : undefined,
  };
}
