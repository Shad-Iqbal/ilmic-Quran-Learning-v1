export enum ExerciseType {
  LETTER = 'LETTER',
  WORD = 'WORD',
  VERSE = 'VERSE'
}

export interface Exercise {
  id: string;
  arabic: string;
  transliteration: string;
  banglaMeaning?: string;
  instructionBangla: string; 
  audioUrl?: string; 
  type: ExerciseType;
  makhrajGroup?: string; 
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  exercises: Exercise[];
  isLocked: boolean;
  stars: number; // 0-3
}

export interface AIAnalysisResult {
  score: number; // 0-100
  feedback: string;
  isCorrect: boolean;
  metrics?: {
    clarity: number;
    timing: number;
    makhraj: number;
  };
}

export enum AppView {
  HOME = 'HOME',
  LESSON = 'LESSON',
  PRACTICE = 'PRACTICE',
  RESULT = 'RESULT'
}