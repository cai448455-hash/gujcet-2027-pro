import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

interface Segment {
  type: 'text' | 'inline-math' | 'block-math';
  content: string;
}

// Bounded in-memory cache avoids re-running KaTeX parser across tab switches & re-renders
const KATEX_CACHE = new Map<string, string>();
const MAX_KATEX_CACHE = 2000;

function renderCachedKatex(latex: string, displayMode: boolean): string {
  const key = `${displayMode ? 'D' : 'I'}:${latex}`;
  const hit = KATEX_CACHE.get(key);
  if (hit !== undefined) return hit;

  const html = katex.renderToString(latex, {
    displayMode,
    throwOnError: false,
    strict: false,
  });

  if (KATEX_CACHE.size >= MAX_KATEX_CACHE) {
    const oldestKey = KATEX_CACHE.keys().next().value;
    if (oldestKey !== undefined) KATEX_CACHE.delete(oldestKey);
  }
  KATEX_CACHE.set(key, html);
  return html;
}

function parseMathSegments(input: string): Segment[] {
  const segments: Segment[] = [];
  const regex = /\$\$([\s\S]+?)\$\$|\$((?:\\\$|[^$\n])+?)\$/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        type: 'text',
        content: input.slice(lastIndex, match.index),
      });
    }
    if (match[1] !== undefined) {
      segments.push({ type: 'block-math', content: match[1].trim() });
    } else if (match[2] !== undefined) {
      segments.push({ type: 'inline-math', content: match[2].trim() });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    segments.push({ type: 'text', content: input.slice(lastIndex) });
  }

  return segments;
}

export const MathText: React.FC<MathTextProps> = React.memo(({ text, className }) => {
  const renderedParts = useMemo(() => {
    const segments = parseMathSegments(text);
    return segments.map((seg, idx) => {
      if (seg.type === 'text') {
        const cleaned = seg.content.replace(/\\\$/g, '$');
        if (!cleaned.includes('**')) {
          return <React.Fragment key={idx}>{cleaned}</React.Fragment>;
        }
        const parts = cleaned.split(/(\*\*[^*]+\*\*)/g);
        return (
          <React.Fragment key={idx}>
            {parts.map((part, pIdx) =>
              part.startsWith('**') && part.endsWith('**') && part.length > 4 ? (
                <strong key={pIdx}>{part.slice(2, -2)}</strong>
              ) : (
                <React.Fragment key={pIdx}>{part}</React.Fragment>
              )
            )}
          </React.Fragment>
        );
      }
      const displayMode = seg.type === 'block-math';
      try {
        const html = renderCachedKatex(seg.content, displayMode);
        return (
          <span
            key={idx}
            className={displayMode ? 'math-block' : 'math-inline'}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      } catch {
        return <code key={idx}>{seg.content}</code>;
      }
    });
  }, [text]);

  return <span className={className}>{renderedParts}</span>;
});
