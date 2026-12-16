import {
  ActiveTestConfig,
  Difficulty,
  Question,
  SubjectId,
  TestAttempt,
  WeakTopicEntry,
} from '../types/exam';
import { CHAPTER_MAP } from '../data/syllabus';
import { QuestionPerformanceMap } from './storage';

export function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function sampleSubjectBalanced(
  subjectQuestions: Question[],
  targetCount: number
): Question[] {
  if (subjectQuestions.length <= targetCount) {
    return shuffleArray(subjectQuestions);
  }

  const byChapter = new Map<string, Question[]>();
  for (const q of subjectQuestions) {
    const list = byChapter.get(q.chapterId) ?? [];
    list.push(q);
    byChapter.set(q.chapterId, list);
  }

  // Shuffle questions within each chapter
  const chapterBuckets = shuffleArray(
    Array.from(byChapter.values()).map((qs) => shuffleArray(qs))
  );

  const selected: Question[] = [];
  let round = 0;
  while (selected.length < targetCount) {
    let addedInRound = false;
    for (const bucket of chapterBuckets) {
      if (selected.length >= targetCount) break;
      if (round < bucket.length) {
        selected.push(bucket[round]);
        addedInRound = true;
      }
    }
    if (!addedInRound) break;
    round++;
  }

  return shuffleArray(selected);
}

export function buildChapterTest(
  chapterId: string,
  allQuestions: Question[],
  mode: 'chapter-exam' | 'chapter-practice',
  shuffle = false
): ActiveTestConfig {
  const chapter = CHAPTER_MAP[chapterId];
  const raw = allQuestions.filter((q) => q.chapterId === chapterId);
  const questions = shuffle ? shuffleArray(raw) : raw;
  const isPractice = mode === 'chapter-practice';

  return {
    id: `test-${Date.now()}`,
    title: `${chapter ? `Ch ${chapter.number}: ${chapter.shortTitle}` : chapterId} (${
      isPractice ? 'Practice' : 'Timed Exam'
    })`,
    mode,
    subjectScope: chapter?.subject ?? 'physics',
    chapterId,
    questions,
    timeLimitSeconds: isPractice ? 0 : Math.max(10, questions.length) * 90,
    instantFeedback: isPractice,
    negativeMarking: !isPractice,
  };
}

export function buildSubjectMock(
  subject: SubjectId,
  allQuestions: Question[]
): ActiveTestConfig {
  const subjectQs = allQuestions.filter((q) => q.subject === subject);
  const questions = sampleSubjectBalanced(subjectQs, 40);
  const label =
    subject === 'physics'
      ? 'Physics'
      : subject === 'chemistry'
        ? 'Chemistry'
        : 'Mathematics';

  return {
    id: `mock-${subject}-${Date.now()}`,
    title: `GUJCET 2027 ${label} Section Mock (40 Qs)`,
    mode: 'subject-mock',
    subjectScope: subject,
    questions,
    timeLimitSeconds: 60 * 60,
    instantFeedback: false,
    negativeMarking: true,
  };
}

export function buildPaper1Mock(allQuestions: Question[]): ActiveTestConfig {
  const phy = sampleSubjectBalanced(
    allQuestions.filter((q) => q.subject === 'physics'),
    40
  );
  const chem = sampleSubjectBalanced(
    allQuestions.filter((q) => q.subject === 'chemistry'),
    40
  );
  return {
    id: `mock-paper1-${Date.now()}`,
    title: 'GUJCET 2027 Paper 1 Mock (Physics + Chemistry)',
    mode: 'paper1-mock',
    subjectScope: 'paper1',
    questions: [...phy, ...chem],
    timeLimitSeconds: 120 * 60,
    instantFeedback: false,
    negativeMarking: true,
  };
}

export function buildPaper2Mock(allQuestions: Question[]): ActiveTestConfig {
  const math = sampleSubjectBalanced(
    allQuestions.filter((q) => q.subject === 'mathematics'),
    40
  );
  return {
    id: `mock-paper2-${Date.now()}`,
    title: 'GUJCET 2027 Paper 2 Mock (Mathematics — Group A)',
    mode: 'paper2-mock',
    subjectScope: 'mathematics',
    questions: math,
    timeLimitSeconds: 60 * 60,
    instantFeedback: false,
    negativeMarking: true,
  };
}

export function buildFullGroupAMock(allQuestions: Question[]): ActiveTestConfig {
  const phy = sampleSubjectBalanced(
    allQuestions.filter((q) => q.subject === 'physics'),
    40
  );
  const chem = sampleSubjectBalanced(
    allQuestions.filter((q) => q.subject === 'chemistry'),
    40
  );
  const math = sampleSubjectBalanced(
    allQuestions.filter((q) => q.subject === 'mathematics'),
    40
  );
  return {
    id: `mock-full-a-${Date.now()}`,
    title: 'GUJCET 2027 Full Group A Mock (120 Marks — PCM)',
    mode: 'full-mock',
    subjectScope: 'group-a',
    questions: [...phy, ...chem, ...math],
    timeLimitSeconds: 180 * 60,
    instantFeedback: false,
    negativeMarking: true,
  };
}

export type DifficultyPreset = 'easy' | 'medium' | 'hard' | 'balanced' | 'custom';

export interface CustomMixOptions {
  title: string;
  chapterIds: string[];
  difficultyPreset: DifficultyPreset;
  customRatio: { easy: number; medium: number; hard: number }; // percentage or relative weights
  filterMode: 'all' | 'unattempted' | 'mistakes' | 'bookmarked';
  questionCount: number;
  timeLimitMinutes: number;
  negativeMarking: boolean;
  instantFeedback: boolean;
}

function getTargetDifficulties(preset: DifficultyPreset): Difficulty[] {
  if (preset === 'easy') return ['Easy'];
  if (preset === 'medium') return ['Moderate'];
  if (preset === 'hard') return ['Tricky'];
  return ['Easy', 'Moderate', 'Tricky'];
}

export function filterCustomQuestions(
  options: CustomMixOptions,
  poolQuestions: Question[],
  perf: QuestionPerformanceMap,
  bookmarks: string[]
): Question[] {
  const bookmarkSet = new Set(bookmarks);
  const chapterSet = new Set(options.chapterIds);
  const diffSet = new Set(getTargetDifficulties(options.difficultyPreset));

  return poolQuestions.filter((q) => {
    if (chapterSet.size > 0 && !chapterSet.has(q.chapterId)) return false;
    if (diffSet.size > 0 && !diffSet.has(q.difficulty)) return false;
    if (options.filterMode === 'unattempted' && perf.attemptedIds.has(q.id)) return false;
    if (options.filterMode === 'mistakes' && !perf.wrongIds.has(q.id)) return false;
    if (options.filterMode === 'bookmarked' && !bookmarkSet.has(q.id)) return false;
    return true;
  });
}

export function buildCustomMixTest(
  options: CustomMixOptions,
  poolQuestions: Question[],
  perf: QuestionPerformanceMap,
  bookmarks: string[]
): ActiveTestConfig {
  const matching = filterCustomQuestions(options, poolQuestions, perf, bookmarks);
  const target = Math.min(options.questionCount, matching.length);

  let selected: Question[];

  if (options.difficultyPreset === 'balanced' || options.difficultyPreset === 'custom') {
    const weights =
      options.difficultyPreset === 'balanced'
        ? { easy: 30, medium: 50, hard: 20 }
        : options.customRatio;
    const totalW = Math.max(1, weights.easy + weights.medium + weights.hard);

    const easyPool = shuffleArray(matching.filter((q) => q.difficulty === 'Easy'));
    const medPool = shuffleArray(matching.filter((q) => q.difficulty === 'Moderate'));
    const hardPool = shuffleArray(matching.filter((q) => q.difficulty === 'Tricky'));

    const wantEasy = Math.round((target * weights.easy) / totalW);
    const wantMed = Math.round((target * weights.medium) / totalW);
    const wantHard = Math.max(0, target - wantEasy - wantMed);

    const pickedEasy = easyPool.slice(0, wantEasy);
    const pickedMed = medPool.slice(0, wantMed);
    const pickedHard = hardPool.slice(0, wantHard);

    const usedIds = new Set([...pickedEasy, ...pickedMed, ...pickedHard].map((q) => q.id));
    const combined = [...pickedEasy, ...pickedMed, ...pickedHard];

    if (combined.length < target) {
      const leftovers = shuffleArray(matching.filter((q) => !usedIds.has(q.id)));
      combined.push(...leftovers.slice(0, target - combined.length));
    }
    selected = shuffleArray(combined);
  } else {
    selected = shuffleArray(matching).slice(0, target);
  }

  return {
    id: `custom-${Date.now()}`,
    title: options.title || 'Custom GUJCET Mix Test',
    mode: 'custom-mix',
    subjectScope: 'group-a',
    questions: selected,
    timeLimitSeconds: options.instantFeedback ? 0 : options.timeLimitMinutes * 60,
    instantFeedback: options.instantFeedback,
    negativeMarking: options.negativeMarking,
  };
}

export function buildReattemptFromAttempt(
  attempt: TestAttempt,
  questionLookup: Map<string, Question>
): ActiveTestConfig {
  const questions = attempt.questionIds
    .map((id) => questionLookup.get(id))
    .filter((q): q is Question => Boolean(q));

  const isPractice = attempt.mode === 'chapter-practice';

  return {
    id: `reattempt-${Date.now()}`,
    title: attempt.title.startsWith('Re-attempt:')
      ? attempt.title
      : `Re-attempt: ${attempt.title}`,
    mode: attempt.mode,
    subjectScope: attempt.subjectScope,
    chapterId: attempt.chapterId,
    questions,
    timeLimitSeconds: attempt.timeLimitSeconds,
    instantFeedback: isPractice,
    negativeMarking: attempt.negativeMarking,
  };
}

export function getQuestionsForWeakTopics(
  entries: WeakTopicEntry[],
  combinedPool: Question[]
): Question[] {
  const keys = new Set(
    entries.map((e) => `${e.subject}::${e.chapterId}::${e.topic}`)
  );
  return combinedPool.filter((q) =>
    keys.has(`${q.subject}::${q.chapterId}::${q.topic}`)
  );
}

export function buildWeakTopicsTest(
  entries: WeakTopicEntry[],
  combinedPool: Question[],
  timed: boolean
): ActiveTestConfig {
  const matching = shuffleArray(getQuestionsForWeakTopics(entries, combinedPool)).slice(0, 60);
  const title =
    entries.length === 1
      ? `Topic Focus: ${entries[0].topic} (${matching.length} Qs)`
      : `Weak Topics Focused Test (${entries.length} Topics · ${matching.length} Qs)`;

  const uniqueSubjects = new Set(entries.map((e) => e.subject));
  const subjectScope =
    uniqueSubjects.size === 1 ? Array.from(uniqueSubjects)[0] : 'group-a';

  return {
    id: `topic-focus-${Date.now()}`,
    title,
    mode: 'custom-mix',
    subjectScope,
    questions: matching,
    timeLimitSeconds: timed ? matching.length * 90 : 0,
    instantFeedback: !timed,
    negativeMarking: timed,
  };
}
