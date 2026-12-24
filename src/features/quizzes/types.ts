export interface QuizChoice {
  id: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  choices: readonly QuizChoice[];
}

export interface QuizAnswer {
  questionId: string;
  choiceId: string;
}

export interface QuizReview {
  questionId: string;
  selectedChoiceId: string;
  correctChoiceId: string;
  explanation: string;
  lessonId: string;
  lessonTitle: string;
}

export interface QuizResult {
  correct: number;
  total: number;
  review: QuizReview[];
}

export interface QuizBestScore {
  correct: number;
  total: number;
}
