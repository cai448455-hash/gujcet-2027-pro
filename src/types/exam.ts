export type SubjectId = 'physics' | 'chemistry' | 'mathematics';

export type Difficulty = 'Easy' | 'Moderate' | 'Tricky';

export interface Question {
  id: string;
  subject: SubjectId;
  chapterId: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  difficulty: Difficulty;
  topic: string;
  source?: string;
  videoUrl?: string;
}

export interface ChapterInfo {
  id: string;
  subject: SubjectId;
  number: number;
  title: string;
  shortTitle: string;
  weightage: 'High' | 'Medium' | 'Core';
  expectedQuestions: string;
  keyTopics: string[];
}

export type TestMode =
  | 'chapter-exam'
  | 'chapter-practice'
  | 'subject-mock'
  | 'paper1-mock'
  | 'paper2-mock'
  | 'full-mock'
  | 'custom-mix';

export type PaletteState =
  | 'not-visited'
  | 'not-answered'
  | 'answered'
  | 'marked-review'
  | 'answered-marked';

export interface ActiveTestConfig {
  id: string;
  title: string;
  mode: TestMode;
  subjectScope: SubjectId | 'paper1' | 'group-a';
  chapterId?: string;
  questions: Question[];
  timeLimitSeconds: number; // 0 for untimed practice
  instantFeedback: boolean;
  negativeMarking: boolean; // +1 / -0.25 when true, +1 / 0 when false
}

export interface TestAttempt {
  id: string;
  title: string;
  mode: TestMode;
  subjectScope: SubjectId | 'paper1' | 'group-a';
  chapterId?: string;
  startedAt: string;
  completedAt: string;
  durationSeconds: number;
  timeLimitSeconds: number;
  questionIds: string[];
  answers: Record<string, number | null>;
  correctMap: Record<string, boolean>;
  timePerQuestion: Record<string, number>;
  score: number;
  maxScore: number;
  correctCount: number;
  wrongCount: number;
  skippedCount: number;
  negativeMarking: boolean;
}

export interface CorrectionEntry {
  questionId: string;
  wrongCount: number;
  lastWrongOptionIndex: number | null;
  lastStatus?: 'wrong' | 'skipped';
  lastTestTitle: string;
  lastWrongAt: string;
  note: string;
}

export interface SavedTestSession {
  config: ActiveTestConfig;
  currentIdx: number;
  answers: Record<string, number | null>;
  visitedIds: string[];
  markedIds: string[];
  revealedIds: string[];
  elapsedSeconds: number;
  timePerQuestion: Record<string, number>;
  startedAt: string;
  savedAt: string;
}

export interface WeakTopicEntry {
  key: string; // `${subject}::${chapterId}::${topic}`
  subject: SubjectId;
  chapterId: string;
  topic: string;
  wrongCount: number;
  skippedCount: number;
  lastTestTitle: string;
  updatedAt: string;
}

export interface UserAccount {
  id: string;
  name: string;
  username: string; // normalized lowercase username or email
  salt: string;
  passwordHash: string;
  createdAt: string;
  lastLoginAt: string;
}
