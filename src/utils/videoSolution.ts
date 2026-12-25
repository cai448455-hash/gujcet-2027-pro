import { CHAPTER_MAP, SUBJECT_META } from '../data/syllabus';
import { Question } from '../types/exam';

export interface VideoSolutionLinksData {
  primaryUrl: string;
  similarUrl: string;
  queryPreview: string;
}

/**
 * Converts a LaTeX-rich question stem into a clean, searchable plain-text query
 * so YouTube / online search returns exact or closely matching video solutions.
 */
export function cleanQuestionForSearch(raw: string): string {
  let s = String(raw || '');

  // Strip display/inline math delimiters
  s = s.replace(/\$\$/g, ' ').replace(/\$/g, ' ');

  // Collapse matrix/determinant/cases environments into a searchable keyword
  s = s.replace(/\\begin\{[a-zA-Z*]+\}[\s\S]*?\\end\{[a-zA-Z*]+\}/g, ' matrix ');

  // Replace common LaTeX constructs with readable equivalents
  s = s
    .replace(/\\text\{([^}]*)\}/g, ' $1 ')
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, ' $1/$2 ')
    .replace(/\\sqrt\{([^}]*)\}/g, ' sqrt $1 ')
    .replace(/\\vec\{([^}]*)\}/g, ' vector $1 ')
    .replace(/\\hat\{([^}]*)\}/g, ' $1 ')
    .replace(/\\bar\{([^}]*)\}/g, ' $1 ')
    .replace(/\\(left|right|cdot|times|pm|mp|approx|equiv|implies|iff|to|rightarrow|Rightarrow)\b/g, ' ')
    .replace(/\\(sin|cos|tan|cot|sec|csc|log|ln|lim|int|sum|det|max|min)\b/g, ' $1 ')
    .replace(/\\(alpha|beta|gamma|theta|lambda|omega|Delta|Sigma|sigma|pi|infty|mu|varepsilon|rho|phi|tau)\b/g, ' $1 ')
    .replace(/\^\\circ|\\circ/g, ' degree ')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/[{}\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // Keep the first ~15 meaningful words (~110 chars) so search stays focused & accurate
  const words = s.split(' ').filter(Boolean).slice(0, 15);
  let joined = words.join(' ');
  if (joined.length > 110) {
    joined = joined.slice(0, 110).replace(/\s+\S*$/, '');
  }
  return joined;
}

/**
 * Generates dedicated online YouTube video solution links for ANY question across
 * the inside, outside, and daily question banks:
 * - primaryUrl: direct curated videoUrl if set, otherwise question-specific YouTube solution search
 * - similarUrl: YouTube search for similar GUJCET/NCERT Class 12 questions on the same topic
 */
export function getVideoSolutionLinks(q: Question): VideoSolutionLinksData {
  const ch = CHAPTER_MAP[q.chapterId];
  const subj = SUBJECT_META[q.subject];
  const cleanedStem = cleanQuestionForSearch(q.question);

  const exactQuery = `${cleanedStem} ${subj.name} GUJCET solution`.trim();
  const similarQuery = `${q.topic} ${ch?.shortTitle || ''} ${subj.name} GUJCET Class 12 MCQ video solution`
    .replace(/\s+/g, ' ')
    .trim();

  const primaryUrl =
    q.videoUrl && q.videoUrl.trim().length > 0
      ? q.videoUrl.trim()
      : `https://www.youtube.com/results?search_query=${encodeURIComponent(exactQuery)}`;

  const similarUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(similarQuery)}`;

  return {
    primaryUrl,
    similarUrl,
    queryPreview: exactQuery,
  };
}
