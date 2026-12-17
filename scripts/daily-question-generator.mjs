import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DAILY_DIR = path.join(ROOT_DIR, 'src', 'data', 'daily');

const MODELS_PRIORITY = [
  'gemini-2.5-flash',
  'gemini-2.5-flash-lite',
  'gemini-2.0-flash',
];

const ALL_CHAPTERS = {
  phy: [
    { id: 'phy-1', title: 'Electric Charges and Fields', topics: "Coulomb's Law vector form, Electric dipole axial/equatorial field, Gauss's Law spherical shell & line charge", weight: 2 },
    { id: 'phy-2', title: 'Electrostatic Potential and Capacitance', topics: 'Equipotential surfaces, Capacitor series-parallel networks, Dielectric insertion & stored energy', weight: 2 },
    { id: 'phy-3', title: 'Current Electricity', topics: "Drift velocity I=nAve, Kirchhoff's loop/junction rules, Cells EMF & internal resistance, Wheatstone bridge", weight: 2 },
    { id: 'phy-4', title: 'Moving Charges and Magnetism', topics: 'Radius r=mv/qB, Force between parallel conductors, Biot-Savart & Galvanometer conversion', weight: 2 },
    { id: 'phy-5', title: 'Magnetism and Matter', topics: 'Bar magnet dipole moment, Dia/Para/Ferromagnetism susceptibility & Curie law', weight: 1 },
    { id: 'phy-6', title: 'Electromagnetic Induction', topics: "Faraday's & Lenz's Law, Motional EMF Blv, Self & Mutual inductance of solenoids", weight: 2 },
    { id: 'phy-7', title: 'Alternating Current', topics: 'LCR series resonance XL=XC, Power factor cos(phi), RMS values & Transformer efficiency', weight: 2 },
    { id: 'phy-8', title: 'Electromagnetic Waves', topics: 'Displacement current, EM spectrum frequency/wavelength order, E/B=c & intensity', weight: 1 },
    { id: 'phy-9', title: 'Ray Optics and Optical Instruments', topics: 'Lens Maker formula, Prism minimum deviation, Microscope & Telescope magnification', weight: 2 },
    { id: 'phy-10', title: 'Wave Optics', topics: "Huygens principle & wavefront refraction, YDSE fringe width & intensity ratio, Single-slit diffraction", weight: 1 },
    { id: 'phy-11', title: 'Dual Nature of Radiation and Matter', topics: 'Photoelectric stopping potential & threshold frequency, de Broglie wavelength h/sqrt(2mE)', weight: 2 },
    { id: 'phy-12', title: 'Atoms', topics: 'Bohr radius r~n^2, Hydrogen spectral series transitions, Ionization & excitation energy', weight: 1 },
    { id: 'phy-13', title: 'Nuclei', topics: 'Nuclear radius R=R0 A^(1/3), Mass defect & Binding energy/nucleon, Fission/Fusion', weight: 1 },
    { id: 'phy-14', title: 'Semiconductor Electronics', topics: 'Intrinsic/Extrinsic doping, p-n junction barrier & forward/reverse bias, Half & Full-wave rectifiers', weight: 2 },
  ],
  chem: [
    { id: 'chem-1', title: 'Solutions', topics: "Molarity/Molality/Henry's law, Azeotropes & Raoult deviations, Colligative properties & van't Hoff i", weight: 2 },
    { id: 'chem-2', title: 'Electrochemistry', topics: 'Nernst equation EMF, Molar conductivity & Kohlrausch law, Faraday electrolysis & Lead storage/fuel cell', weight: 2 },
    { id: 'chem-3', title: 'Chemical Kinetics', topics: 'Order vs molecularity, Zero & First order t1/2, Arrhenius activation energy Ea', weight: 2 },
    { id: 'chem-4', title: 'The d- and f- Block Elements', topics: 'Spin-only magnetic moment sqrt(n(n+2)), KMnO4 & K2Cr2O7 oxidizing actions, Lanthanoid contraction', weight: 1 },
    { id: 'chem-5', title: 'Coordination Compounds', topics: 'IUPAC nomenclature, Geometrical/Optical isomerism, VBT hybridization & CFT splitting', weight: 2 },
    { id: 'chem-6', title: 'Haloalkanes and Haloarenes', topics: 'SN1 vs SN2 reactivity order, Swarts/Finkelstein/Wurtz-Fittig, Optical activity & Aryl halide', weight: 2 },
    { id: 'chem-7', title: 'Alcohols, Phenols and Ethers', topics: 'Lucas test, Phenol acidity, Reimer-Tiemann/Kolbe reaction, Williamson SN2 ether synthesis', weight: 2 },
    { id: 'chem-8', title: 'Aldehydes, Ketones and Carboxylic Acids', topics: 'Aldol vs Cannizzaro (alpha-H), Rosenmund/Clemmensen/Wolff-Kishner, Tollens/Fehling & pKa', weight: 2 },
    { id: 'chem-9', title: 'Amines', topics: 'Basicity in gas vs aqueous phase, Hoffmann bromamide degradation, Carbylamine test & Diazonium coupling', weight: 2 },
    { id: 'chem-10', title: 'Biomolecules', topics: 'Reducing vs non-reducing sugars, Glycosidic/Peptide linkage, Vitamins deficiency & DNA/RNA bases', weight: 1 },
  ],
  math: [
    { id: 'math-1', title: 'Relations and Functions', topics: 'Reflexive/Symmetric/Transitive & Equivalence relations count, One-one & Onto function checks', weight: 1 },
    { id: 'math-2', title: 'Inverse Trigonometric Functions', topics: 'Principal value branch range, sin^-1/cos^-1/tan^-1 domain & standard values', weight: 1 },
    { id: 'math-3', title: 'Matrices', topics: 'Symmetric & Skew-symmetric decomposition, A^2 or A^n patterns, Transpose & Invertible matrix algebra', weight: 2 },
    { id: 'math-4', title: 'Determinants', topics: '|adj A|=|A|^(n-1), |kA|=k^n|A|, Area of triangle & Consistency of linear equations', weight: 2 },
    { id: 'math-5', title: 'Continuity and Differentiability', topics: 'Continuity at point k-value, Logarithmic/Parametric differentiation & second-order derivative', weight: 2 },
    { id: 'math-6', title: 'Application of Derivatives', topics: 'Rate of change, Strictly increasing/decreasing intervals, Local maxima/minima word problems', weight: 2 },
    { id: 'math-7', title: 'Integrals', topics: 'Substitution & sec^2 x csc^2 x shortcuts, Partial fractions, King property & odd-even definite integrals', weight: 2 },
    { id: 'math-8', title: 'Application of Integrals', topics: 'Area under simple parabola/line/circle/ellipse single curves using definite integration', weight: 1 },
    { id: 'math-9', title: 'Differential Equations', topics: 'Order & degree, Variable separable & homogeneous, Linear DE dy/dx + Py = Q integrating factor', weight: 2 },
    { id: 'math-10', title: 'Vector Algebra', topics: 'Dot & Cross product angles, Scalar projection, Area of triangle/parallelogram', weight: 2 },
    { id: 'math-11', title: 'Three Dimensional Geometry', topics: 'Direction cosines l^2+m^2+n^2=1, Cartesian/Vector lines, Angle & Shortest distance between lines', weight: 2 },
    { id: 'math-12', title: 'Linear Programming', topics: 'Corner point optimization, Bounded feasible region Z=ax+by', weight: 1 },
    { id: 'math-13', title: 'Probability', topics: "Conditional probability P(A|B), Independent events P(A'∩B'), Total probability & Bayes' theorem", weight: 2 },
  ],
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function normalizeQuestionStem(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/\$+/g, '')
    .replace(/\\[a-z]+/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function tokenSet(normText) {
  return new Set(normText.split(/\s+/).filter((w) => w.length > 2));
}

function isTooSimilar(normCandidate, candTokens, existingStemsSet, existingChapterBuckets) {
  if (existingStemsSet.has(normCandidate)) return true;
  if (candTokens.size < 4) return false;
  for (const existingTokens of existingChapterBuckets) {
    let intersection = 0;
    for (const tok of candTokens) {
      if (existingTokens.has(tok)) intersection++;
    }
    const union = candTokens.size + existingTokens.size - intersection;
    if (union > 0 && intersection / union >= 0.72) {
      return true;
    }
  }
  return false;
}

function collectExistingBankState(dir) {
  const ids = new Set();
  const stems = new Set();
  const byChapterStems = new Map();
  const byChapterTokens = new Map();

  function walk(d) {
    if (!fs.existsSync(d)) return;
    for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, entry.name);
      if (entry.isDirectory()) {
        walk(full);
        continue;
      }
      if (!entry.name.endsWith('.ts') || entry.name === 'syllabus.ts' || entry.name === 'index.ts') {
        continue;
      }
      const content = fs.readFileSync(full, 'utf8');
      for (const m of content.matchAll(/id:\s*["'`]([^"'`]+)["'`]/g)) {
        ids.add(m[1]);
      }
      const qRegex =
        /chapterId:\s*["'`]([^"'`]+)["'`][\s\S]*?question:\s*(?:"((?:\\.|[^"\\])*)"|'((?:\\.|[^'\\])*)'|`([^`]*)`)/g;
      for (const m of content.matchAll(qRegex)) {
        const chId = m[1];
        const rawQ = m[2] ?? m[3] ?? m[4] ?? '';
        const norm = normalizeQuestionStem(rawQ);
        if (!norm) continue;
        stems.add(norm);
        if (!byChapterStems.has(chId)) byChapterStems.set(chId, []);
        byChapterStems.get(chId).push(rawQ.slice(0, 95));
        if (!byChapterTokens.has(chId)) byChapterTokens.set(chId, []);
        byChapterTokens.get(chId).push(tokenSet(norm));
      }
    }
  }

  walk(dir);
  return { ids, stems, byChapterStems, byChapterTokens };
}

const OUT_OF_SYLLABUS_BY_SUBJECT = {
  physics: /\b(van de graaff|potentiometer|meter\s*bridge|metre\s*bridge|colou?r\s*code|carbon\s*resistor|cyclotron|toroid|angle of dip|dip angle|magnetic declination|earth['’]?s magnetic|hysteresis|retentivity|coercivity|tangent galvanometer|eddy current|lc oscillation|oscillating lc|rayleigh scattering|scattering of light|myopia|hypermetropia|rainbow|resolving power|limit of resolution|brewster|fresnel distance|davisson|radioactiv|half[-\s]?life|decay constant|becquerel|nuclear reactor|transistor|common[-\s]?emitter|zener|photodiode|light emitting diode|\bled\b|solar cell|logic gate|\bnand\b|\bnor\b|\bxor\b|\bnot gate\b|\band gate\b|\bor gate\b|truth table|boolean|voltage regulator|amplifier)\b/i,
  chemistry: /\b(bragg|frenkel|schottky|unit cell|packing efficiency|\bfcc\b|\bbcc\b|octahedral void|tetrahedral void|freundlich|adsorption isotherm|tyndall|hardy[-\s]?schulze|peptization|peptisation|electrophoresis|critical micelle|froth float?ation|ellingham|hall[-\s]?heroult|mond['’]?s? process|van arkel|zone refining|blister copper|pig iron|group 15|group 16|group 17|group 18|ostwald process|xenon fluoride|XeF_|interhalogen|hypophosphorous|pyrophosphoric|aqua regia|bakelite|nylon[-\s]?6|buna[-\s]?[sn]|neoprene|dacron|terylene|teflon|novolac|melamine|vulcaniz|phbv|polymeriz|antacid|analgesic|antihistamine|antibiotic|disinfectant|tranquilizer|aspartame|saccharin|sucralose|alitame|detergent)\b/i,
  mathematics: /\b(binary operation|invertible|composition of function|f\s*\\circ\s*g|g\s*\\circ\s*f|elementary row|elementary column|rolle|lagrange['’]?s? mean value|mean value theorem|\bmvt\b|\blmvt\b|equation of tangent|equation of normal|tangent to the curve|normal to the curve|approximate value|limit of a sum|form the differential|differential equation representing|scalar triple product|box product|parallelepiped|tetrahedron|equation of plane|equation of the plane|angle between two planes|distance of point from plane|binomial distribution|bernoulli trial|random variable|probability distribution|variance of x)\b/i,
};

function hasBalancedMathDelimiters(text) {
  if (typeof text !== 'string') return false;
  let count = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '$' && text[i - 1] !== '\\') count++;
  }
  return count % 2 === 0;
}

function validateAndNormalizeQuestion(raw, allowedChapterIds, subject) {
  if (!raw || typeof raw !== 'object') return null;
  if (!allowedChapterIds.has(raw.chapterId)) return null;
  if (typeof raw.question !== 'string' || !raw.question.trim()) return null;
  if (typeof raw.explanation !== 'string' || !raw.explanation.trim()) return null;
  if (typeof raw.topic !== 'string' || !raw.topic.trim()) return null;
  if (!Array.isArray(raw.options) || raw.options.length !== 4) return null;

  const opts = raw.options.map((o) => String(o ?? '').trim());
  if (opts.some((o) => !o) || new Set(opts).size !== 4) return null;

  const correctIndex = Number(raw.correctIndex);
  if (![0, 1, 2, 3].includes(correctIndex)) return null;

  const difficulty = ['Easy', 'Moderate', 'Tricky'].includes(raw.difficulty)
    ? raw.difficulty
    : 'Moderate';
  const source =
    raw.source === 'GUJCET PYQ Pattern' ? 'GUJCET PYQ Pattern' : 'Self-Made GUJCET 2027 Expected';

  if (
    !hasBalancedMathDelimiters(raw.question) ||
    !hasBalancedMathDelimiters(raw.explanation) ||
    opts.some((o) => !hasBalancedMathDelimiters(o))
  ) {
    return null;
  }

  const syllabusGuard = OUT_OF_SYLLABUS_BY_SUBJECT[subject];
  const fullCheckText = `${raw.question} ${raw.topic} ${raw.explanation}`;
  if (syllabusGuard && syllabusGuard.test(fullCheckText)) {
    return null;
  }

  return {
    id: '',
    subject,
    chapterId: raw.chapterId,
    question: raw.question.trim(),
    options: opts,
    correctIndex,
    explanation: raw.explanation.trim(),
    difficulty,
    topic: raw.topic.trim(),
    source,
  };
}

function selectDailyChapters(subjectList, pickCount, dayNumber) {
  // Build weighted list so high-weightage GUJCET chapters appear more often, rotating cleanly
  const weighted = [];
  for (const ch of subjectList) {
    weighted.push(ch);
    if (ch.weight >= 2) weighted.push(ch);
  }
  const selected = [];
  const seen = new Set();
  let cursor = (dayNumber * 3) % weighted.length;
  while (selected.length < pickCount && seen.size < subjectList.length) {
    const ch = weighted[cursor % weighted.length];
    if (!seen.has(ch.id)) {
      seen.add(ch.id);
      selected.push(ch);
    }
    cursor++;
  }
  return selected;
}

async function callGeminiWithFallback(apiKey, prompt) {
  let lastErr = 'Unknown error';
  for (const model of MODELS_PRIORITY) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.8,
              responseMimeType: 'application/json',
            },
          }),
        });

        if (res.ok) {
          const data = await res.json();
          const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? '[]';
          return { ok: true, model, parsed: JSON.parse(rawText) };
        }

        const errSnippet = (await res.text()).slice(0, 220);
        lastErr = `${model} HTTP ${res.status}: ${errSnippet}`;
        if (res.status === 429 || res.status >= 500) {
          const waitMs = attempt === 1 ? 15000 : 30000;
          console.warn(`[RATE/RETRY] ${lastErr} -> waiting ${waitMs / 1000}s`);
          await sleep(waitMs);
          continue;
        }
        // For 400/403/404, break immediately to next fallback model (or fail clearly if invalid key)
        if (res.status === 400 || res.status === 403) {
          throw new Error(`API auth/request error (${lastErr})`);
        }
        break;
      } catch (err) {
        lastErr = err instanceof Error ? err.message : String(err);
        if (lastErr.includes('API auth/request error')) throw err;
        await sleep(5000);
      }
    }
  }
  return { ok: false, error: lastErr, parsed: [] };
}

async function generateHighYieldChapterBatch(apiKey, subject, chapter, count, avoidSnippets) {
  const avoidBlock =
    avoidSnippets.length > 0
      ? `STRICT ANTI-REPEAT RULE — DO NOT repeat, paraphrase, or reuse exact numbers from these existing questions:\n- ${avoidSnippets.slice(0, 12).join('\n- ')}`
      : '';

  const prompt = `You are a senior GSEB & GUJCET 2027 ${subject.toUpperCase()} paper setter specializing in Previous Year Questions (2015-2025) and expected 2027 patterns.
Generate EXACTLY ${count} HIGH-YIELD, NON-REPEATING GUJCET MCQs for chapter "${chapter.id}" (${chapter.title}).
Priority recurring GUJCET PYQ topics: ${chapter.topics}.

STRICT GUJCET 2027 RATIONALIZED NCERT SYLLABUS RULE (MUST FOLLOW):
- Include ONLY topics present in the rationalized GSEB/NCERT Class 12 Classbook (2024-2027).
- EXCLUDE ALL DELETED TOPICS: Physics (Meter Bridge, Potentiometer, Color Code/Carbon Resistor, Cyclotron, Toroid, Earth's Magnetism/Dip/Hysteresis, Eddy Currents, LC Oscillations, Scattering, Resolving Power, Brewster's Law, Fresnel Distance, Davisson-Germer, Radioactivity/Half-Life, Nuclear Reactor, Zener/LED/Photodiode/Solar Cell/Transistors/Logic Gates); Chemistry (Solid State, Surface Chem, Metallurgy, p-Block, Polymers, Chem in Everyday Life); Maths (Binary Ops, Composite/Invertible Functions, Elementary Matrix Ops, Rolle's/LMVT, Tangents & Normals, Approximations, Limit of a Sum, Formation of DE, Scalar Triple Product, 3D Planes, Random Variable/Binomial Distribution).

Focus strictly on **QUALITY and EXAM RELEVANCE**:
- Mix ~55% authentic GUJCET PYQ-style questions ("source": "GUJCET PYQ Pattern") and ~45% high-probability fresh GUJCET 2027 variations/numericals ("source": "Self-Made GUJCET 2027 Expected").
- Target GUJCET's 1-mark / 90-second speed level: direct formula twists, unit traps, exception cases, graph interpretations, and NCERT statement checks.
- Every question MUST be solvable cleanly with an unambiguous single correct option.

${avoidBlock}

Strict JSON format (output ONLY a valid JSON array of ${count} items, no markdown):
[
  {
    "chapterId": "${chapter.id}",
    "question": "...",
    "options": ["...", "...", "...", "..."],
    "correctIndex": 0,
    "explanation": "Crisp 1-3 sentence derivation/reason",
    "difficulty": "Easy" | "Moderate" | "Tricky",
    "topic": "Short topic label",
    "source": "GUJCET PYQ Pattern" | "Self-Made GUJCET 2027 Expected"
  }
]
Ensure balanced inline LaTeX "$...$" and 4 distinct plausible options.`;

  const res = await callGeminiWithFallback(apiKey, prompt);
  if (!res.ok) {
    console.warn(`[WARN] ${chapter.id} failed: ${res.error}`);
    return [];
  }
  if (!Array.isArray(res.parsed)) return [];

  const allowed = new Set([chapter.id]);
  const valid = [];
  for (const item of res.parsed) {
    const clean = validateAndNormalizeQuestion(item, allowed, subject);
    if (clean) valid.push(clean);
  }
  return valid;
}

function getTodayIstDate() {
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  return fmt.format(new Date());
}

function getIstDayNumber(istDate) {
  return Math.floor(Date.parse(`${istDate}T00:00:00Z`) / 86400000);
}

function rebuildDailyIndex(exportEntries) {
  const imports = exportEntries
    .map((e) => `import { ${e.exportName} } from './${e.moduleName}';`)
    .join('\n');
  const spreads = exportEntries.map((e) => `  ...${e.exportName},`).join('\n');
  const content = `import { Question } from '../../types/exam';\n${imports}\n\nexport const DAILY_QUESTIONS: Question[] = [\n${spreads}\n];\n`;
  fs.writeFileSync(path.join(DAILY_DIR, 'index.ts'), content, 'utf8');
}

function listAllDailyModules() {
  const entries = [];
  for (const file of fs.readdirSync(DAILY_DIR).sort()) {
    if (!file.endsWith('.ts') || file === 'index.ts') continue;
    const text = fs.readFileSync(path.join(DAILY_DIR, file), 'utf8');
    const match = text.match(/export const ([A-Z0-9_]+)\s*:\s*Question\[\]/);
    if (match) {
      entries.push({
        moduleName: file.replace(/\.ts$/, ''),
        exportName: match[1],
      });
    }
  }
  return entries;
}

async function run() {
  const args = new Set(process.argv.slice(2));
  const dryRun = args.has('--dry-run');
  const istDate = getTodayIstDate();
  const compactDate = istDate.replace(/-/g, '');
  const dayNum = getIstDayNumber(istDate);

  const bankState = collectExistingBankState(path.join(ROOT_DIR, 'src', 'data'));

  // Curated high-yield rotation: 5 Physics + 5 Chemistry + 5 Maths chapters/day * 9 Qs = 135 Qs/day (15 safe calls)
  const plan = [
    { fileKey: 'phy', subject: 'physics', chapters: selectDailyChapters(ALL_CHAPTERS.phy, 5, dayNum), perChapter: 9 },
    { fileKey: 'chem', subject: 'chemistry', chapters: selectDailyChapters(ALL_CHAPTERS.chem, 5, dayNum), perChapter: 9 },
    { fileKey: 'math', subject: 'mathematics', chapters: selectDailyChapters(ALL_CHAPTERS.math, 5, dayNum), perChapter: 9 },
  ];

  if (dryRun) {
    console.log(
      JSON.stringify(
        {
          dryRun: true,
          istDate,
          mode: 'High-Yield GUJCET 2027 Expected + PYQ Pattern (Zero Repeat)',
          existingUniqueIds: bankState.ids.size,
          existingFingerprints: bankState.stems.size,
          plannedQuestionsToday: plan.reduce((s, p) => s + p.chapters.length * p.perChapter, 0),
          plannedApiCalls: plan.reduce((s, p) => s + p.chapters.length, 0),
          selectedChapters: {
            physics: plan[0].chapters.map((c) => c.id),
            chemistry: plan[1].chapters.map((c) => c.id),
            mathematics: plan[2].chapters.map((c) => c.id),
          },
        },
        null,
        2
      )
    );
    return;
  }

  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  console.log(
    `[INIT] date=${istDate} | GEMINI_API_KEY present=${Boolean(apiKey)} (len=${apiKey.length}) | existingQs=${bankState.ids.size}`
  );
  if (!apiKey) {
    console.error(
      'ERROR: GEMINI_API_KEY is empty! Ensure it is saved under GitHub Repo Settings -> Secrets and variables -> Actions -> Repository secrets (NOT Environment secrets).'
    );
    process.exit(1);
  }

  const markerFile = path.join(DAILY_DIR, `drop_${compactDate}_phy.ts`);
  if (fs.existsSync(markerFile) && !args.has('--force')) {
    console.log(`Daily drop for ${istDate} already exists (${markerFile}). Skipping duplicate run.`);
    return;
  }

  const bySubject = { phy: [], chem: [], math: [] };
  let callIndex = 0;

  for (const group of plan) {
    for (const ch of group.chapters) {
      if (callIndex > 0) {
        // 5-second spacing keeps free-tier Gemini calls well below 12 RPM
        await sleep(5000);
      }
      callIndex++;

      const existingSnippets = bankState.byChapterStems.get(ch.id) ?? [];
      const existingTokenBuckets = bankState.byChapterTokens.get(ch.id) ?? [];
      const sampleAvoid = existingSnippets.slice(-12);

      const rawBatch = await generateHighYieldChapterBatch(
        apiKey,
        group.subject,
        ch,
        group.perChapter + 2, // ask for +2 buffer in case anti-repeat filters any near-duplicate
        sampleAvoid
      );

      let keptForChapter = 0;
      for (const q of rawBatch) {
        if (keptForChapter >= group.perChapter) break;
        const norm = normalizeQuestionStem(q.question);
        const toks = tokenSet(norm);
        if (isTooSimilar(norm, toks, bankState.stems, existingTokenBuckets)) {
          continue;
        }
        bankState.stems.add(norm);
        existingTokenBuckets.push(toks);
        bankState.byChapterTokens.set(ch.id, existingTokenBuckets);

        let seq = keptForChapter + 1;
        let candidateId = `D${compactDate}-${ch.id.toUpperCase()}-${String(seq).padStart(2, '0')}`;
        while (bankState.ids.has(candidateId)) {
          seq++;
          candidateId = `D${compactDate}-${ch.id.toUpperCase()}-${String(seq).padStart(2, '0')}`;
        }
        bankState.ids.add(candidateId);
        q.id = candidateId;
        bySubject[group.fileKey].push(q);
        keptForChapter++;
      }

      console.log(`[CHAPTER ${ch.id}] kept ${keptForChapter}/${group.perChapter} non-repeating Qs`);
    }
  }

  const phyCount = bySubject.phy.length;
  const chemCount = bySubject.chem.length;
  const mathCount = bySubject.math.length;
  const grandAdded = phyCount + chemCount + mathCount;

  if (grandAdded < 90) {
    console.error(
      `ERROR: Generated only ${grandAdded} valid non-repeating questions (minimum 90). Aborting write cleanly.`
    );
    process.exit(1);
  }

  const writeDropFile = (suffix, exportName, list) => {
    const filePath = path.join(DAILY_DIR, `drop_${compactDate}_${suffix}.ts`);
    const body = `import { Question } from '../../types/exam';\n\nexport const ${exportName}: Question[] = ${JSON.stringify(list, null, 2)};\n`;
    fs.writeFileSync(filePath, body, 'utf8');
  };

  writeDropFile('phy', `DROP_${compactDate}_PHY`, bySubject.phy);
  writeDropFile('chem', `DROP_${compactDate}_CHEM`, bySubject.chem);
  writeDropFile('math', `DROP_${compactDate}_MATH`, bySubject.math);

  rebuildDailyIndex(listAllDailyModules());

  const meta = {
    lastDropDate: istDate,
    addedToday: grandAdded,
    breakdown: {
      physics: phyCount,
      chemistry: chemCount,
      mathematics: mathCount,
    },
    notes: `Daily High-Yield Drop (${istDate}): Added +${grandAdded} non-repeating GUJCET 2027 Expected & PYQ-Pattern Qs (Physics: ${phyCount}, Chemistry: ${chemCount}, Maths: ${mathCount}).`,
  };
  fs.writeFileSync(path.join(DAILY_DIR, 'daily-meta.json'), JSON.stringify(meta, null, 2) + '\n', 'utf8');

  console.log(`SUCCESS: Generated +${grandAdded} non-repeating high-yield Qs (P:${phyCount} C:${chemCount} M:${mathCount}) for ${istDate}`);
}

run().catch((err) => {
  console.error('FATAL:', err);
  process.exit(1);
});
