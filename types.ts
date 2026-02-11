
export interface Option {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface Question {
  id: number;
  text: string;
  options: Option[];
  imageUrl: string;
}

export type AppState = 'START' | 'QUIZ' | 'FEEDBACK' | 'RESULT';

export interface QuizResult {
  score: number;
  total: number;
  correctAnswers: number;
}
