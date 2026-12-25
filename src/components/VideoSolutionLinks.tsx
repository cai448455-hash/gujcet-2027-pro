import React, { useMemo } from 'react';
import { ExternalLink, PlayCircle } from 'lucide-react';
import { Question } from '../types/exam';
import { getVideoSolutionLinks } from '../utils/videoSolution';

interface VideoSolutionLinksProps {
  question: Question;
}

/**
 * Renders direct YouTube video solution links (`watch?v=...`) for every question
 * across the inside, outside, and daily question banks.
 */
export const VideoSolutionLinks: React.FC<VideoSolutionLinksProps> = ({ question }) => {
  const { primaryUrl, primaryTitle, altUrl, altTitle } = useMemo(
    () => getVideoSolutionLinks(question),
    [question]
  );

  return (
    <div className="video-sol-bar">
      <a
        href={primaryUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-secondary btn-sm video-sol-btn"
        title={primaryTitle}
      >
        <PlayCircle size={15} className="video-sol-icon" />
        <span>Watch Video Solution</span>
        <ExternalLink size={12} />
      </a>
      {altUrl && (
        <a
          href={altUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost btn-sm video-sol-similar-btn"
          title={altTitle}
        >
          <span>Similar Video Solution</span>
          <ExternalLink size={12} />
        </a>
      )}
    </div>
  );
};
