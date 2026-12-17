export type PaperDifficultyEstimate = 'easy' | 'balanced' | 'tough';

export type BranchCategory = 'cs-it' | 'ece-ee' | 'core';

export interface CollegeBranchCutoff {
  id: string;
  college: string;
  shortCollege: string;
  city: string;
  type: 'Government' | 'Grant-in-Aid' | 'Private Univ' | 'SFI';
  branch: string;
  category: BranchCategory;
  closingRankLow: number;
  closingRankHigh: number;
  note?: string;
}

export interface PercentilePrediction {
  scoreOutOf120: number;
  isScaledFromSubtest: boolean;
  originalScoreText: string;
  difficulty: PaperDifficultyEstimate;
  percentileLow: number;
  percentileMid: number;
  percentileHigh: number;
  selectedPercentile: number;
  gujcetOnlyStanding: number;
  totalGroupACandidates: number;
  boardPct: number;
  acpcCompositeScore: number;
  estimatedAcpcRank: number;
  tierLabel: string;
  tierColor: string;
  nextMilestoneMarks: number | null;
  nextMilestoneLabel: string;
}

export interface CollegeMatch {
  item: CollegeBranchCutoff;
  chance: 'Safe' | 'Target' | 'Reach (+Marks)';
  midClosingRank: number;
}

const TOTAL_GROUP_A_CANDIDATES = 48000;

// Calibrated from 2022-2025 ACPC/GSEB Group A historical marks-vs-percentile distributions
const CURVE_EASY: Array<[number, number]> = [
  [-10, 0.05],
  [0, 0.4],
  [10, 3.5],
  [20, 10.5],
  [30, 20.5],
  [40, 32.0],
  [50, 44.0],
  [60, 55.5],
  [70, 66.0],
  [80, 75.8],
  [90, 84.5],
  [100, 92.0],
  [105, 96.0],
  [110, 98.4],
  [115, 99.65],
  [120, 99.99],
];

const CURVE_BALANCED: Array<[number, number]> = [
  [-10, 0.08],
  [0, 0.8],
  [10, 5.0],
  [20, 13.5],
  [30, 24.5],
  [40, 37.5],
  [50, 49.5],
  [60, 60.4],
  [70, 70.5],
  [80, 79.8],
  [90, 88.2],
  [100, 94.1],
  [105, 97.4],
  [110, 99.1],
  [115, 99.78],
  [120, 99.997],
];

const CURVE_TOUGH: Array<[number, number]> = [
  [-10, 0.1],
  [0, 1.1],
  [10, 6.5],
  [20, 16.0],
  [30, 28.0],
  [40, 42.0],
  [50, 54.5],
  [60, 65.5],
  [70, 75.2],
  [80, 84.0],
  [90, 91.5],
  [100, 96.3],
  [106.5, 99.07],
  [110, 99.55],
  [115, 99.9],
  [120, 99.997],
];

function interpolateCurve(marks: number, curve: Array<[number, number]>): number {
  const clamped = Math.max(-10, Math.min(120, marks));
  for (let i = 0; i < curve.length - 1; i++) {
    const [x1, y1] = curve[i];
    const [x2, y2] = curve[i + 1];
    if (clamped >= x1 && clamped <= x2) {
      const ratio = (clamped - x1) / (x2 - x1);
      return Number((y1 + ratio * (y2 - y1)).toFixed(2));
    }
  }
  return clamped >= 120 ? 99.997 : 0.1;
}

// Researched 2024-2025 ACPC Gujarat Group A (Open / Home State) closing merit rank trends
export const GUJARAT_ACPC_CUTOFFS: CollegeBranchCutoff[] = [
  {
    id: 'daiict-mnc',
    college: 'Dhirubhai Ambani Institute (DA-IICT)',
    shortCollege: 'DA-IICT Gandhinagar',
    city: 'Gandhinagar',
    type: 'Private Univ',
    branch: 'Mathematics & Computing (MnC)',
    category: 'cs-it',
    closingRankLow: 60,
    closingRankHigh: 95,
  },
  {
    id: 'daiict-ict',
    college: 'Dhirubhai Ambani Institute (DA-IICT)',
    shortCollege: 'DA-IICT Gandhinagar',
    city: 'Gandhinagar',
    type: 'Private Univ',
    branch: 'ICT & ICT with Computational Science',
    category: 'cs-it',
    closingRankLow: 140,
    closingRankHigh: 280,
  },
  {
    id: 'nirma-cse',
    college: 'Institute of Technology, Nirma University',
    shortCollege: 'Nirma University',
    city: 'Ahmedabad',
    type: 'Private Univ',
    branch: 'Computer Science & Engineering (CSE)',
    category: 'cs-it',
    closingRankLow: 240,
    closingRankHigh: 380,
  },
  {
    id: 'nirma-aiml',
    college: 'Institute of Technology, Nirma University',
    shortCollege: 'Nirma University',
    city: 'Ahmedabad',
    type: 'Private Univ',
    branch: 'AI & Machine Learning / Data Science',
    category: 'cs-it',
    closingRankLow: 330,
    closingRankHigh: 510,
  },
  {
    id: 'ddu-ce',
    college: 'Dharmsinh Desai University (DDU)',
    shortCollege: 'DDU Nadiad',
    city: 'Nadiad',
    type: 'Grant-in-Aid',
    branch: 'Computer Engineering (GIA)',
    category: 'cs-it',
    closingRankLow: 400,
    closingRankHigh: 585,
  },
  {
    id: 'ldce-ce',
    college: 'L.D. College of Engineering (LDCE)',
    shortCollege: 'LDCE Ahmedabad',
    city: 'Ahmedabad',
    type: 'Government',
    branch: 'Computer Engineering',
    category: 'cs-it',
    closingRankLow: 350,
    closingRankHigh: 650,
  },
  {
    id: 'gec-surat-ce',
    college: 'Government Engineering College (GEC), Surat',
    shortCollege: 'GEC Surat',
    city: 'Surat',
    type: 'Government',
    branch: 'Computer Engineering / IT',
    category: 'cs-it',
    closingRankLow: 600,
    closingRankHigh: 950,
  },
  {
    id: 'pdeu-ce',
    college: 'Pandit Deendayal Energy University (PDEU)',
    shortCollege: 'PDEU Gandhinagar',
    city: 'Gandhinagar',
    type: 'Private Univ',
    branch: 'Computer Engineering',
    category: 'cs-it',
    closingRankLow: 710,
    closingRankHigh: 990,
  },
  {
    id: 'gec-rajkot-ce',
    college: 'Government Engineering College (GEC), Rajkot',
    shortCollege: 'GEC Rajkot',
    city: 'Rajkot',
    type: 'Government',
    branch: 'Computer Engineering',
    category: 'cs-it',
    closingRankLow: 700,
    closingRankHigh: 1200,
  },
  {
    id: 'ldce-it',
    college: 'L.D. College of Engineering (LDCE)',
    shortCollege: 'LDCE Ahmedabad',
    city: 'Ahmedabad',
    type: 'Government',
    branch: 'Information Technology (IT)',
    category: 'cs-it',
    closingRankLow: 650,
    closingRankHigh: 1300,
  },
  {
    id: 'ddu-it',
    college: 'Dharmsinh Desai University (DDU)',
    shortCollege: 'DDU Nadiad',
    city: 'Nadiad',
    type: 'SFI',
    branch: 'Information Technology (IT)',
    category: 'cs-it',
    closingRankLow: 820,
    closingRankHigh: 1490,
  },
  {
    id: 'vgec-ce',
    college: 'Vishwakarma Govt. Engg. College (VGEC)',
    shortCollege: 'VGEC Chandkheda',
    city: 'Ahmedabad',
    type: 'Government',
    branch: 'Computer Engineering',
    category: 'cs-it',
    closingRankLow: 1100,
    closingRankHigh: 1650,
  },
  {
    id: 'msu-cse',
    college: 'Maharaja Sayajirao University (MSU)',
    shortCollege: 'MSU Baroda',
    city: 'Vadodara',
    type: 'Government',
    branch: 'Computer Science & Engineering',
    category: 'cs-it',
    closingRankLow: 1450,
    closingRankHigh: 2060,
  },
  {
    id: 'ldce-ee',
    college: 'L.D. College of Engineering (LDCE)',
    shortCollege: 'LDCE Ahmedabad',
    city: 'Ahmedabad',
    type: 'Government',
    branch: 'Electrical Engineering',
    category: 'ece-ee',
    closingRankLow: 720,
    closingRankHigh: 2150,
  },
  {
    id: 'vgec-it',
    college: 'Vishwakarma Govt. Engg. College (VGEC)',
    shortCollege: 'VGEC Chandkheda',
    city: 'Ahmedabad',
    type: 'Government',
    branch: 'Information Technology (IT)',
    category: 'cs-it',
    closingRankLow: 1500,
    closingRankHigh: 2350,
  },
  {
    id: 'ldce-ec',
    college: 'L.D. College of Engineering (LDCE)',
    shortCollege: 'LDCE Ahmedabad',
    city: 'Ahmedabad',
    type: 'Government',
    branch: 'Electronics & Communication (EC)',
    category: 'ece-ee',
    closingRankLow: 1500,
    closingRankHigh: 2800,
  },
  {
    id: 'bvm-ce',
    college: 'Birla Vishvakarma Mahavidyalaya (BVM)',
    shortCollege: 'BVM Vidyanagar',
    city: 'Vallabh Vidyanagar',
    type: 'Grant-in-Aid',
    branch: 'Computer Engineering',
    category: 'cs-it',
    closingRankLow: 1740,
    closingRankHigh: 3000,
  },
  {
    id: 'gec-gandhinagar-ce',
    college: 'Government Engineering College (GEC), Gandhinagar',
    shortCollege: 'GEC Gandhinagar',
    city: 'Gandhinagar',
    type: 'Government',
    branch: 'Computer Engineering',
    category: 'cs-it',
    closingRankLow: 2450,
    closingRankHigh: 3450,
  },
  {
    id: 'ddu-chem',
    college: 'Dharmsinh Desai University (DDU)',
    shortCollege: 'DDU Nadiad',
    city: 'Nadiad',
    type: 'Grant-in-Aid',
    branch: 'Chemical Engineering (GIA)',
    category: 'core',
    closingRankLow: 1500,
    closingRankHigh: 3500,
  },
  {
    id: 'pdeu-ict',
    college: 'Pandit Deendayal Energy University (PDEU)',
    shortCollege: 'PDEU Gandhinagar',
    city: 'Gandhinagar',
    type: 'Private Univ',
    branch: 'Information & Comm. Technology (ICT)',
    category: 'cs-it',
    closingRankLow: 1700,
    closingRankHigh: 3800,
  },
  {
    id: 'ldce-chem',
    college: 'L.D. College of Engineering (LDCE)',
    shortCollege: 'LDCE Ahmedabad',
    city: 'Ahmedabad',
    type: 'Government',
    branch: 'Chemical Engineering',
    category: 'core',
    closingRankLow: 1220,
    closingRankHigh: 4150,
  },
  {
    id: 'ldce-mech',
    college: 'L.D. College of Engineering (LDCE)',
    shortCollege: 'LDCE Ahmedabad',
    city: 'Ahmedabad',
    type: 'Government',
    branch: 'Mechanical Engineering',
    category: 'core',
    closingRankLow: 1600,
    closingRankHigh: 4200,
  },
  {
    id: 'gec-gandhinagar-it',
    college: 'Government Engineering College (GEC), Gandhinagar',
    shortCollege: 'GEC Gandhinagar',
    city: 'Gandhinagar',
    type: 'Government',
    branch: 'Information Technology (IT)',
    category: 'cs-it',
    closingRankLow: 3000,
    closingRankHigh: 4330,
  },
  {
    id: 'bvm-it',
    college: 'Birla Vishvakarma Mahavidyalaya (BVM)',
    shortCollege: 'BVM Vidyanagar',
    city: 'Vallabh Vidyanagar',
    type: 'Grant-in-Aid',
    branch: 'Information Technology (IT)',
    category: 'cs-it',
    closingRankLow: 2900,
    closingRankHigh: 4800,
  },
  {
    id: 'ddu-ec',
    college: 'Dharmsinh Desai University (DDU)',
    shortCollege: 'DDU Nadiad',
    city: 'Nadiad',
    type: 'Grant-in-Aid',
    branch: 'Electronics & Communication (EC)',
    category: 'ece-ee',
    closingRankLow: 2000,
    closingRankHigh: 5100,
  },
  {
    id: 'scet-ce',
    college: 'Sarvajanik College of Engg. & Tech (SCET)',
    shortCollege: 'SCET Surat',
    city: 'Surat',
    type: 'SFI',
    branch: 'Computer Engineering',
    category: 'cs-it',
    closingRankLow: 3800,
    closingRankHigh: 5400,
  },
  {
    id: 'lj-ce',
    college: 'L.J. Institute of Engineering & Technology',
    shortCollege: 'LJ Ahmedabad',
    city: 'Ahmedabad',
    type: 'SFI',
    branch: 'Computer Engineering / IT',
    category: 'cs-it',
    closingRankLow: 3000,
    closingRankHigh: 6000,
  },
  {
    id: 'gec-surat-ec',
    college: 'Government Engineering College (GEC), Surat',
    shortCollege: 'GEC Surat',
    city: 'Surat',
    type: 'Government',
    branch: 'Electronics & Communication (EC)',
    category: 'ece-ee',
    closingRankLow: 2500,
    closingRankHigh: 5000,
  },
  {
    id: 'charusat-cse',
    college: 'CHARUSAT (CSPIT / DEPSTAR)',
    shortCollege: 'CHARUSAT Changa',
    city: 'Anand',
    type: 'Private Univ',
    branch: 'Computer Science / IT',
    category: 'cs-it',
    closingRankLow: 4800,
    closingRankHigh: 8800,
  },
  {
    id: 'scet-it',
    college: 'Sarvajanik College of Engg. & Tech (SCET)',
    shortCollege: 'SCET Surat',
    city: 'Surat',
    type: 'SFI',
    branch: 'Information Technology (IT)',
    category: 'cs-it',
    closingRankLow: 6600,
    closingRankHigh: 9900,
  },
  {
    id: 'vgec-mech',
    college: 'Vishwakarma Govt. Engg. College (VGEC)',
    shortCollege: 'VGEC Chandkheda',
    city: 'Ahmedabad',
    type: 'Government',
    branch: 'Mechanical Engineering',
    category: 'core',
    closingRankLow: 6500,
    closingRankHigh: 11200,
  },
  {
    id: 'bvm-mech',
    college: 'Birla Vishvakarma Mahavidyalaya (BVM)',
    shortCollege: 'BVM Vidyanagar',
    city: 'Vallabh Vidyanagar',
    type: 'Grant-in-Aid',
    branch: 'Mechanical Engineering',
    category: 'core',
    closingRankLow: 7000,
    closingRankHigh: 11150,
  },
  {
    id: 'gec-gandhinagar-mech',
    college: 'Government Engineering College (GEC), Gandhinagar',
    shortCollege: 'GEC Gandhinagar',
    city: 'Gandhinagar',
    type: 'Government',
    branch: 'Mechanical / Metallurgy / Bio-Med',
    category: 'core',
    closingRankLow: 12000,
    closingRankHigh: 19150,
  },
  {
    id: 'lj-core',
    college: 'L.J. Institute / State SFI Colleges',
    shortCollege: 'LJ & SFI Colleges',
    city: 'Ahmedabad / Vadodara',
    type: 'SFI',
    branch: 'Mechanical / Civil / Electrical',
    category: 'core',
    closingRankLow: 12000,
    closingRankHigh: 25000,
  },
  {
    id: 'charusat-mech',
    college: 'CHARUSAT / Parul University (Core & Allied)',
    shortCollege: 'CHARUSAT / Parul',
    city: 'Anand / Vadodara',
    type: 'Private Univ',
    branch: 'Mechanical / Civil / Allied Tech',
    category: 'core',
    closingRankLow: 18000,
    closingRankHigh: 32000,
  },
  {
    id: 'scet-core',
    college: 'SCET Surat & Regional Govt/SFI Rounds',
    shortCollege: 'SCET & Regional GEC/SFI',
    city: 'Surat / Gujarat State',
    type: 'SFI',
    branch: 'Mechanical / Civil / Core Branches',
    category: 'core',
    closingRankLow: 25000,
    closingRankHigh: 42000,
  },
];

// Estimate ACPC merit rank from composite score = 0.60 * boardPct + 0.40 * gujcetPR
function estimateRankFromComposite(compositeScore: number): number {
  const c = Math.max(0, Math.min(100, compositeScore));
  // Smooth calibrated curve across ~48,000 Group A ACPC applicants
  const anchors: Array<[number, number]> = [
    [99.5, 50],
    [98.0, 220],
    [96.0, 550],
    [94.0, 1050],
    [91.0, 2100],
    [88.0, 3800],
    [84.0, 6800],
    [79.0, 11500],
    [73.0, 18500],
    [66.0, 27000],
    [58.0, 36000],
    [45.0, 44000],
    [25.0, 47500],
    [0, 48000],
  ];
  for (let i = 0; i < anchors.length - 1; i++) {
    const [s1, r1] = anchors[i];
    const [s2, r2] = anchors[i + 1];
    if (c <= s1 && c >= s2) {
      const t = (s1 - c) / (s1 - s2);
      return Math.max(1, Math.round(r1 + t * (r2 - r1)));
    }
  }
  return c > 99.5 ? Math.max(1, Math.round((100 - c) * 100)) : 48000;
}

export function predictGujcet2027Performance(params: {
  rawScore: number;
  maxScore: number;
  difficulty: PaperDifficultyEstimate;
  boardPct: number;
}): PercentilePrediction {
  const safeMax = Math.max(1, params.maxScore);
  const isScaledFromSubtest = safeMax !== 120;
  const scoreOutOf120 = Number(
    Math.max(-30, Math.min(120, (params.rawScore / safeMax) * 120)).toFixed(2)
  );

  const easyPr = interpolateCurve(scoreOutOf120, CURVE_EASY);
  const balancedPr = interpolateCurve(scoreOutOf120, CURVE_BALANCED);
  const toughPr = interpolateCurve(scoreOutOf120, CURVE_TOUGH);

  const selectedPercentile =
    params.difficulty === 'easy'
      ? easyPr
      : params.difficulty === 'tough'
        ? toughPr
        : balancedPr;

  const percentileLow = Math.min(easyPr, balancedPr, toughPr);
  const percentileHigh = Math.max(easyPr, balancedPr, toughPr);

  const gujcetOnlyStanding = Math.max(
    1,
    Math.round(((100 - selectedPercentile) / 100) * TOTAL_GROUP_A_CANDIDATES)
  );

  const cleanBoard = Math.max(35, Math.min(100, params.boardPct));
  const acpcCompositeScore = Number(
    (cleanBoard * 0.6 + selectedPercentile * 0.4).toFixed(2)
  );
  const estimatedAcpcRank = estimateRankFromComposite(acpcCompositeScore);

  let tierLabel = 'Foundation Tier';
  let tierColor = '#94a3b8';
  if (selectedPercentile >= 99) {
    tierLabel = 'Top 1% Elite (DA-IICT / Nirma / LDCE CE)';
    tierColor = '#34d399';
  } else if (selectedPercentile >= 95) {
    tierLabel = 'Top 5% Premier Govt & Univ Tier';
    tierColor = '#60a5fa';
  } else if (selectedPercentile >= 90) {
    tierLabel = 'Top 10% Strong Govt / GIA Tier';
    tierColor = '#a78bfa';
  } else if (selectedPercentile >= 75) {
    tierLabel = 'Competitive State Counselling Tier';
    tierColor = '#f59e0b';
  }

  let nextMilestoneMarks: number | null = null;
  let nextMilestoneLabel = '';
  const milestones: Array<[number, string]> = [
    [70, '70+ marks (~70–75 PR)'],
    [85, '85+ marks (~84–88 PR)'],
    [95, '95+ marks (~90–94 PR)'],
    [105, '105+ marks (~96–99 PR)'],
    [112, '112+ marks (~99.3+ PR)'],
    [118, '118+ marks (~99.8+ PR)'],
  ];
  for (const [m, lbl] of milestones) {
    if (scoreOutOf120 < m) {
      nextMilestoneMarks = Number((m - scoreOutOf120).toFixed(1));
      nextMilestoneLabel = lbl;
      break;
    }
  }

  return {
    scoreOutOf120,
    isScaledFromSubtest,
    originalScoreText: `${params.rawScore} / ${safeMax}`,
    difficulty: params.difficulty,
    percentileLow,
    percentileMid: balancedPr,
    percentileHigh,
    selectedPercentile,
    gujcetOnlyStanding,
    totalGroupACandidates: TOTAL_GROUP_A_CANDIDATES,
    boardPct: cleanBoard,
    acpcCompositeScore,
    estimatedAcpcRank,
    tierLabel,
    tierColor,
    nextMilestoneMarks,
    nextMilestoneLabel,
  };
}

export function matchGujaratColleges(
  estimatedAcpcRank: number,
  branchFilter: BranchCategory | 'all' = 'all'
): CollegeMatch[] {
  const pool =
    branchFilter === 'all'
      ? GUJARAT_ACPC_CUTOFFS
      : GUJARAT_ACPC_CUTOFFS.filter((c) => c.category === branchFilter);

  const safeOrTarget: CollegeMatch[] = [];
  const reach: CollegeMatch[] = [];

  for (const item of pool) {
    const midClosingRank = Math.round((item.closingRankLow + item.closingRankHigh) / 2);
    if (estimatedAcpcRank <= item.closingRankHigh * 0.92) {
      safeOrTarget.push({ item, chance: 'Safe', midClosingRank });
    } else if (estimatedAcpcRank <= item.closingRankHigh * 1.25) {
      safeOrTarget.push({ item, chance: 'Target', midClosingRank });
    } else {
      reach.push({ item, chance: 'Reach (+Marks)', midClosingRank });
    }
  }

  // Sort Safe/Target closest-to-best first, plus show up to 2 ambitious reach options just above rank
  const nearestReach = reach
    .sort((a, b) => b.item.closingRankHigh - a.item.closingRankHigh)
    .slice(0, 2)
    .reverse();

  return [...nearestReach, ...safeOrTarget.slice(0, 10)];
}
