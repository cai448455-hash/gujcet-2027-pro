import {
  CHAPTER_DIRECT_VIDEOS,
  DirectVideoEntry,
  TOPIC_DIRECT_VIDEOS,
} from '../data/videoLinks';
import { Question } from '../types/exam';

export interface VideoSolutionLinksData {
  primaryUrl: string;
  primaryTitle: string;
  altUrl?: string;
  altTitle?: string;
}

function stableHash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function extractKeywords(raw: string): string[] {
  return String(raw || '')
    .replace(/\$\$?/g, ' ')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 4);
}

function pickBestAndAltVideo(
  q: Question,
  candidates: DirectVideoEntry[]
): { best: DirectVideoEntry; alt?: DirectVideoEntry } {
  if (candidates.length === 1) {
    return { best: candidates[0] };
  }
  const qWords = new Set(extractKeywords(q.question));
  const scored = candidates.map((v, idx) => {
    const tLower = v.title.toLowerCase();
    let score = 0;
    for (const w of qWords) {
      if (tLower.includes(w)) score += 2;
    }
    if (/\bgujcet\b|\bpyq\b|\bmcq\b|\bsolution\b/.test(tLower)) score += 1;
    return { v, score, idx };
  });

  // Sort by highest keyword relevance, breaking ties deterministically by question id
  const h = stableHash(q.id);
  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return ((a.idx + h) % candidates.length) - ((b.idx + h) % candidates.length);
  });

  return {
    best: scored[0].v,
    alt: scored[1]?.v,
  };
}

/**
 * Returns a direct YouTube video URL (`https://www.youtube.com/watch?v=...`) for EVERY
 * question across the inside, outside, and daily PCM question banks.
 */
export function getVideoSolutionLinks(q: Question): VideoSolutionLinksData {
  if (q.videoUrl && q.videoUrl.trim().length > 0) {
    return {
      primaryUrl: q.videoUrl.trim(),
      primaryTitle: `${q.topic} — Direct Video Solution`,
    };
  }

  const topicKey = `${q.chapterId}::${q.topic}`;
  const candidates =
    TOPIC_DIRECT_VIDEOS[topicKey] ??
    CHAPTER_DIRECT_VIDEOS[q.chapterId] ??
    [];

  if (candidates.length > 0) {
    const { best, alt } = pickBestAndAltVideo(q, candidates);
    return {
      primaryUrl: `https://www.youtube.com/watch?v=${best.id}`,
      primaryTitle: best.title,
      altUrl: alt ? `https://www.youtube.com/watch?v=${alt.id}` : undefined,
      altTitle: alt?.title,
    };
  }

  // Fallback should never be reached because 37/37 chapters are populated
  const fallback = Object.values(CHAPTER_DIRECT_VIDEOS)[0]?.[0];
  return {
    primaryUrl: fallback
      ? `https://www.youtube.com/watch?v=${fallback.id}`
      : 'https://www.youtube.com/watch?v=Noh6m5A92wg',
    primaryTitle: fallback?.title || `${q.topic} — Video Solution`,
  };
}
