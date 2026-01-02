
export interface Question {
  definition: string;
  options: string[];
  correctAnswer: string;
}

export type GameStatus = 'not-started' | 'in-progress' | 'completed';
