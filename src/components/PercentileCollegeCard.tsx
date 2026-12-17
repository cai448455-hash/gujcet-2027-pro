import React, { useMemo, useState } from 'react';
import {
  Award,
  Building2,
  GraduationCap,
  Info,
  MapPin,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import {
  BranchCategory,
  matchGujaratColleges,
  PaperDifficultyEstimate,
  predictGujcet2027Performance,
} from '../utils/gujcetPredictor';

const BOARD_PCT_KEY = 'gujcet2027_board_pcm_pct_v1';

function loadSavedBoardPct(): number {
  try {
    const raw = localStorage.getItem(BOARD_PCT_KEY);
    const num = raw ? Number(raw) : 85;
    return Number.isFinite(num) && num >= 35 && num <= 100 ? num : 85;
  } catch {
    return 85;
  }
}

interface PercentileCollegeCardProps {
  rawScore: number;
  maxScore: number;
  heading?: string;
  allowScoreExplorer?: boolean;
}

export const PercentileCollegeCard: React.FC<PercentileCollegeCardProps> = ({
  rawScore,
  maxScore,
  heading = 'GUJCET 2027 Percentile, ACPC Merit Rank & College Predictor',
  allowScoreExplorer = false,
}) => {
  const initialOutOf120 =
    maxScore > 0 ? Number(Math.max(0, Math.min(120, (rawScore / maxScore) * 120)).toFixed(1)) : 80;

  const [difficulty, setDifficulty] = useState<PaperDifficultyEstimate>('balanced');
  const [boardPct, setBoardPct] = useState<number>(() => loadSavedBoardPct());
  const [branchFilter, setBranchFilter] = useState<BranchCategory | 'all'>('all');
  const [useCustomMarks, setUseCustomMarks] = useState(false);
  const [customMarks, setCustomMarks] = useState<number>(initialOutOf120);

  const effectiveRaw = allowScoreExplorer && useCustomMarks ? customMarks : rawScore;
  const effectiveMax = allowScoreExplorer && useCustomMarks ? 120 : maxScore;

  const prediction = useMemo(
    () =>
      predictGujcet2027Performance({
        rawScore: effectiveRaw,
        maxScore: effectiveMax,
        difficulty,
        boardPct,
      }),
    [effectiveRaw, effectiveMax, difficulty, boardPct]
  );

  const collegeMatches = useMemo(
    () => matchGujaratColleges(prediction.estimatedAcpcRank, branchFilter),
    [prediction.estimatedAcpcRank, branchFilter]
  );

  const handleBoardChange = (val: number) => {
    const clamped = Math.max(35, Math.min(100, val));
    setBoardPct(clamped);
    try {
      localStorage.setItem(BOARD_PCT_KEY, String(clamped));
    } catch {
      // ignore storage errors
    }
  };

  return (
    <section className="card predictor-card">
      <div className="predictor-head">
        <div>
          <span className="badge-pill">
            <Sparkles size={12} />
            ACPC &amp; GSEB Multi-Year Trend Engine (2022–2026 Research)
          </span>
          <h2 className="section-heading" style={{ marginTop: '8px', marginBottom: '4px' }}>
            <GraduationCap size={20} />
            {heading}
          </h2>
          <p className="muted-text" style={{ fontSize: '13px' }}>
            {prediction.isScaledFromSubtest && !(allowScoreExplorer && useCustomMarks) ? (
              <>
                Test score <strong>{prediction.originalScoreText}</strong> maps to an equivalent of{' '}
                <strong>{prediction.scoreOutOf120} / 120</strong> on full GUJCET scale.
              </>
            ) : (
              <>
                Predicted standing for <strong>{prediction.scoreOutOf120} / 120</strong> GUJCET Group A
                score + <strong>{prediction.boardPct}%</strong> Class 12 Board PCM.
              </>
            )}
          </p>
        </div>

        <div
          className="predictor-tier-badge"
          style={{
            borderColor: `${prediction.tierColor}55`,
            backgroundColor: `${prediction.tierColor}18`,
            color: prediction.tierColor,
          }}
        >
          <Award size={15} />
          <span>{prediction.tierLabel}</span>
        </div>
      </div>

      {/* Top 3 Aesthetic KPIs */}
      <div className="predictor-kpi-grid">
        <div className="predictor-kpi primary">
          <div className="pk-label">Predicted 2027 Percentile</div>
          <div className="pk-value">{prediction.selectedPercentile.toFixed(2)} PR</div>
          <div className="pk-sub">
            2027 Range: <strong>{prediction.percentileLow.toFixed(1)}</strong> –{' '}
            <strong>{prediction.percentileHigh.toFixed(2)} PR</strong>
          </div>
          <div className="progress-track" style={{ marginTop: '8px', height: '7px' }}>
            <div
              className="progress-fill"
              style={{
                width: `${Math.min(100, Math.max(2, prediction.selectedPercentile))}%`,
                background: 'linear-gradient(90deg, #6366f1, #22d3ee)',
              }}
            />
          </div>
        </div>

        <div className="predictor-kpi">
          <div className="pk-label">Estimated ACPC Merit Rank</div>
          <div className="pk-value">~Rank {prediction.estimatedAcpcRank.toLocaleString()}</div>
          <div className="pk-sub">
            ACPC Composite Score: <strong>{prediction.acpcCompositeScore} / 100</strong>
          </div>
          <div className="pk-formula muted-text">
            (60% Board {prediction.boardPct}% + 40% GUJCET {prediction.selectedPercentile.toFixed(1)} PR)
          </div>
        </div>

        <div className="predictor-kpi">
          <div className="pk-label">GUJCET-Only Standing</div>
          <div className="pk-value">
            ~#{prediction.gujcetOnlyStanding.toLocaleString()}
          </div>
          <div className="pk-sub">
            Out of ~{prediction.totalGroupACandidates.toLocaleString()} Group A candidates
          </div>
          <div className="pk-formula muted-text">
            {prediction.nextMilestoneMarks !== null ? (
              <>
                Next jump: <strong>+{prediction.nextMilestoneMarks} marks</strong> →{' '}
                {prediction.nextMilestoneLabel}
              </>
            ) : (
              <>Peak topper bracket (118–120/120)</>
            )}
          </div>
        </div>
      </div>

      {/* Rank System Note */}
      <div className="predictor-info-strip">
        <Info size={15} />
        <span>
          <strong>How GUJCET Rank Works:</strong> GSEB officially awards a{' '}
          <strong>Percentile Rank (PR)</strong>, not a standalone GUJCET rank. Your engineering
          admission <strong>State Merit Rank</strong> is allotted by <strong>ACPC Gujarat</strong>{' '}
          by combining <strong>60% Class 12 PCM Board theory + 40% GUJCET PR</strong>.
        </span>
      </div>

      {/* Interactive Simulator Controls */}
      <div className="predictor-controls">
        <div className="pc-group">
          <label>
            <SlidersHorizontal size={13} />
            Class 12 Board PCM %: <strong>{boardPct}%</strong>
          </label>
          <input
            type="range"
            min={45}
            max={100}
            step={1}
            value={boardPct}
            onChange={(e) => handleBoardChange(Number(e.target.value))}
          />
        </div>

        {allowScoreExplorer && (
          <div className="pc-group">
            <div className="pc-inline-head">
              <label>
                Explore GUJCET Score:{' '}
                <strong>{useCustomMarks ? `${customMarks} / 120` : 'Using App Projection'}</strong>
              </label>
              <button
                type="button"
                className={`pill-btn ${useCustomMarks ? 'active' : ''}`}
                onClick={() => setUseCustomMarks((v) => !v)}
              >
                {useCustomMarks ? 'Reset to My Score' : 'Try Custom Marks'}
              </button>
            </div>
            {useCustomMarks && (
              <input
                type="range"
                min={0}
                max={120}
                step={0.5}
                value={customMarks}
                onChange={(e) => setCustomMarks(Number(e.target.value))}
              />
            )}
          </div>
        )}

        <div className="pc-group">
          <label>2027 Paper Difficulty Assumption</label>
          <div className="pill-tabs">
            {(
              [
                ['easy', 'Easy Paper'],
                ['balanced', 'Balanced (Likely)'],
                ['tough', 'Tough / Tricky'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`pill-btn ${difficulty === key ? 'active' : ''}`}
                onClick={() => setDifficulty(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* College & Branch Match Grid */}
      <div className="predictor-colleges-section">
        <div className="builder-sec-head" style={{ marginBottom: '12px' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '15.5px' }}>
            <Building2 size={17} />
            Predicted Gujarat ACPC Colleges &amp; Branches
          </h3>
          <div className="pill-tabs">
            {(
              [
                ['all', 'All Branches'],
                ['cs-it', 'CSE / IT / ICT / AI'],
                ['ece-ee', 'EC / Electrical'],
                ['core', 'Mech / Chemical'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`pill-btn ${branchFilter === key ? 'active' : ''}`}
                onClick={() => setBranchFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="college-grid">
          {collegeMatches.map(({ item, chance }) => {
            const chanceClass =
              chance === 'Safe'
                ? 'chance-safe'
                : chance === 'Target'
                  ? 'chance-target'
                  : 'chance-reach';
            return (
              <div key={item.id} className={`college-card ${chanceClass}`}>
                <div className="cc-top">
                  <span className="cc-type-pill">{item.type}</span>
                  <span className={`cc-chance-pill ${chanceClass}`}>{chance}</span>
                </div>
                <strong className="cc-branch">{item.branch}</strong>
                <div className="cc-college">{item.college}</div>
                <div className="cc-meta">
                  <span>
                    <MapPin size={12} />
                    {item.city}
                  </span>
                  <span>
                    <TrendingUp size={12} />
                    Open Closing Rank: ~{item.closingRankLow.toLocaleString()}–
                    {item.closingRankHigh.toLocaleString()}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <p className="muted-text" style={{ fontSize: '11.5px', marginTop: '10px' }}>
          Note: College &amp; branch cutoff ranges are calibrated from ACPC Gujarat 2022–2025 Open
          (General Home-State) closing ranks (`acpc.gujarat.gov.in`). Reserved categories (SEBC /
          EWS / SC / ST / TFWS) typically receive wider cutoff relaxation in official ACPC rounds.
        </p>
      </div>
    </section>
  );
};
