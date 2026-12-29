import type { ModulePractice } from './practice';

export interface CodeExample {
  title?: string;
  description?: string;
  code: string;
}

export interface LessonSection {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
  codeExample?: CodeExample;
  codeExamples?: CodeExample[];
  tip?: string;
}

export interface LessonExercise {
  title: string;
  prompt: string;
  hint?: string;
  starterCode?: string;
}

export interface Lesson {
  id: string;
  number: string;
  title: string;
  summary?: string;
  objectives?: string[];
  sections: LessonSection[];
  starterCode?: string;
  exercise?: LessonExercise;
}

export type ModuleTheme = 'default' | 'chemistry';

export interface CourseModule {
  id: string;
  number: number;
  label?: string;
  shortLabel?: string;
  theme?: ModuleTheme;
  title: string;
  description: string;
  lessons: Lesson[];
  practice?: ModulePractice;
}
