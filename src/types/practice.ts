export interface Flashcard {
  id: string;
  topic: string;
  front: string;
  back: string;
  code?: string;
}

export interface QuizQuestion {
  id: string;
  topic: string;
  kind: 'teoria' | 'codigo' | 'error';
  question: string;
  code?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface CodingTestCase {
  id: string;
  description?: string;
  argsJson: string;
  expectedJson: string;
  floatTolerance?: number;
  hidden?: boolean;
}

export type ChallengeDifficulty = 'facil' | 'intermedio' | 'reto';

export interface CodingChallenge {
  id: string;
  title: string;
  topic: string;
  difficulty: ChallengeDifficulty;
  description: string;
  functionName: string;
  starterCode: string;
  hint?: string;
  tests: CodingTestCase[];
}

export interface ModulePractice {
  flashcards: Flashcard[];
  quizBank: QuizQuestion[];
  challenges: CodingChallenge[];
}

export interface TestCaseResult {
  passed: boolean;
  actualRepr: string;
  expectedRepr: string;
  error?: string;
  stdout?: string;
}

export interface TestRunSummary {
  elapsedMs: number;
  compileError?: string;
  results: TestCaseResult[];
}
