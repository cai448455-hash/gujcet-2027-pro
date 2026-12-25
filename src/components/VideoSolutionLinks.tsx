import React, { useMemo } from 'react';
import { ExternalLink, PlayCircle } from 'lucide-react';
import { Question } from '../types/exam';
import { getVideoSolutionLinks } from '../utils/videoSolution';

interface VideoSolutionLinksProps {
  question: Question;
}

/**
 * Renders question-specific online video solution links (exact question search
 * + similar topic video search fallback) inside any solution panel.
 */
export const VideoSolutionLinks: React.FC<VideoSolutionLinksProps> = ({ question }) => {
  const { primaryUrl, similarUrl } = useMemo(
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
        title="Search YouTube for a step-by-step video solution to this exact question"
      >
        <PlayCircle size={15} className="video-sol-icon" />
        <span>Watch Video Solution</span>
        <ExternalLink size={12} />
      </a>
      <a
        href={similarUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-ghost btn-sm video-sol-similar-btn"
        title={`Find similar ${question.topic} video solutions`}
      >
        <span>Similar Topic Videos</span>
        <ExternalLink size={12} />
      </a>
    </div>
  );
};
