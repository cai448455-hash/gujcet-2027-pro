import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DAILY_DIR = path.join(ROOT_DIR, 'src', 'data', 'daily');

const CHAPTER_GROUPS = [
  // Physics (14 chapters * 25 = 350 Qs)
  {
    subject: 'physics',
    fileKey: 'phy',
    chapters: [
      { id: 'phy-1', title: 'Electric Charges and Fields', topics: "Coulomb's Law, Electric Field & Dipole, Gauss's Law & Flux", count: 25 },
      { id: 'phy-2', title: 'Electrostatic Potential and Capacitance', topics: 'Equipotential Surfaces, Parallel Plate Capacitor, Dielectrics & Energy', count: 25 },
      { id: 'phy-3', title: 'Current Electricity', topics: "Drift Velocity & Ohm's Law, Kirchhoff's Rules, Wheatstone & Meter Bridge", count: 25 },
    ],
  },
  {
    subject: 'physics',
    fileKey: 'phy',
    chapters: [
      { id: 'phy-4', title: 'Moving Charges and Magnetism', topics: 'Biot-Savart & Ampere Law, Lorentz Force, Galvanometer Conversion', count: 25 },
      { id: 'phy-5', title: 'Magnetism and Matter', topics: 'Bar Magnet & Dipole, Dia/Para/Ferromagnetism, Magnetic Susceptibility', count: 25 },
      { id: 'phy-6', title: 'Electromagnetic Induction', topics: "Faraday's & Lenz's Law, Motional EMF, Self & Mutual Inductance", count: 25 },
    ],
  },
  {
    subject: 'physics',
    fileKey: 'phy',
    chapters: [
      { id: 'phy-7', title: 'Alternating Current', topics: 'LCR Series Resonance, Power Factor & RMS, Transformers', count: 25 },
      { id: 'phy-8', title: 'Electromagnetic Waves', topics: 'Displacement Current, EM Spectrum Order, E/B Ratio & Energy Density', count: 25 },
      { id: 'phy-9', title: 'Ray Optics and Optical Instruments', topics: 'TIR & Prism Formula, Lens Maker Formula, Microscope & Telescope', count: 25 },
      { id: 'phy-10', title: 'Wave Optics', topics: "Young's Double Slit, Single Slit Diffraction, Polarization & Malus' Law", count: 25 },
    ],
  },
  {
    subject: 'physics',
    fileKey: 'phy',
    chapters: [
      { id: 'phy-11', title: 'Dual Nature of Radiation and Matter', topics: 'Photoelectric Effect, Stopping Potential, de Broglie Wavelength', count: 25 },
      { id: 'phy-12', title: 'Atoms', topics: 'Bohr Model & Radius, Hydrogen Spectral Series, Energy Levels & Ionization', count: 25 },
      { id: 'phy-13', title: 'Nuclei', topics: 'Nuclear Radius & Density, Mass Defect & Binding Energy, Fission & Fusion', count: 25 },
      { id: 'phy-14', title: 'Semiconductor Electronics', topics: 'Intrinsic & Extrinsic Semiconductors, p-n Junction & Zener Diode, Rectifiers & Logic Gates', count: 25 },
    ],
  },
  // Chemistry (10 chapters * 34 = 340 Qs)
  {
    subject: 'chemistry',
    fileKey: 'chem',
    chapters: [
      { id: 'chem-1', title: 'Solutions', topics: "Molarity/Molality/Henry's Law, Raoult's Law & Azeotropes, Colligative Properties & van't Hoff Factor", count: 34 },
      { id: 'chem-2', title: 'Electrochemistry', topics: 'Nernst Equation & Cell EMF, Molar Conductivity & Kohlrausch Law, Faraday Laws & Batteries', count: 34 },
    ],
  },
  {
    subject: 'chemistry',
    fileKey: 'chem',
    chapters: [
      { id: 'chem-3', title: 'Chemical Kinetics', topics: 'Order & Molecularity, Zero & First Order Half-life, Arrhenius Equation', count: 34 },
      { id: 'chem-4', title: 'The d- and f- Block Elements', topics: 'Oxidation States & Magnetic Moment, KMnO4 & K2Cr2O7 Properties, Lanthanoid Contraction', count: 34 },
    ],
  },
  {
    subject: 'chemistry',
    fileKey: 'chem',
    chapters: [
      { id: 'chem-5', title: 'Coordination Compounds', topics: 'IUPAC Naming & Isomerism, Valence Bond Theory, Crystal Field Splitting & Color', count: 34 },
      { id: 'chem-6', title: 'Haloalkanes and Haloarenes', topics: 'SN1 vs SN2 Mechanisms, Optical Activity & Chirality, Aryl Halide Reactions', count: 34 },
    ],
  },
  {
    subject: 'chemistry',
    fileKey: 'chem',
    chapters: [
      { id: 'chem-7', title: 'Alcohols, Phenols and Ethers', topics: 'Lucas Test & Dehydration, Phenol Acidity & Reimer-Tiemann, Williamson Ether Synthesis', count: 34 },
      { id: 'chem-8', title: 'Aldehydes, Ketones and Carboxylic Acids', topics: 'Nucleophilic Addition & Tollens, Aldol & Cannizzaro Reactions, Acidity of Carboxylic Acids', count: 34 },
    ],
  },
  {
    subject: 'chemistry',
    fileKey: 'chem',
    chapters: [
      { id: 'chem-9', title: 'Amines', topics: 'Basicity Order (Gas & Aqueous), Gabriel Phthalimide & Hofmann Bromamide, Diazonium Salts & Coupling', count: 34 },
      { id: 'chem-10', title: 'Biomolecules', topics: 'Carbohydrates & Glycosidic Linkage, Amino Acids & Proteins, Vitamins & Nucleic Acids', count: 34 },
    ],
  },
  // Mathematics (13 chapters = 355 Qs)
  {
    subject: 'mathematics',
    fileKey: 'math',
    chapters: [
      { id: 'math-1', title: 'Relations and Functions', topics: 'Equivalence Relations, One-One & Onto Functions, Composition & Invertibility', count: 27 },
      { id: 'math-2', title: 'Inverse Trigonometric Functions', topics: 'Principal Value Branch, Domain & Range Identities, Simplification Formulas', count: 27 },
      { id: 'math-3', title: 'Matrices', topics: 'Matrix Algebra & Transpose, Symmetric & Skew-Symmetric, Invertible Matrices', count: 27 },
      { id: 'math-4', title: 'Determinants', topics: 'Area of Triangle & Minors, Adjoint & Inverse Properties, System of Linear Equations', count: 27 },
    ],
  },
  {
    subject: 'mathematics',
    fileKey: 'math',
    chapters: [
      { id: 'math-5', title: 'Continuity and Differentiability', topics: 'Continuity at a Point, Chain Rule & Implicit Differentiation, Logarithmic & Parametric Derivatives', count: 28 },
      { id: 'math-6', title: 'Application of Derivatives', topics: 'Rate of Change, Increasing & Decreasing Functions, Maxima & Minima', count: 28 },
      { id: 'math-7', title: 'Integrals', topics: 'Substitution & Partial Fractions, Integration by Parts, Properties of Definite Integrals', count: 28 },
      { id: 'math-8', title: 'Application of Integrals', topics: 'Area Under Simple Curves, Area Bounded by Lines & Parabolas, Ellipse & Circle Area', count: 28 },
    ],
  },
  {
    subject: 'mathematics',
    fileKey: 'math',
    chapters: [
      { id: 'math-9', title: 'Differential Equations', topics: 'Order & Degree, Variable Separable & Homogeneous, Linear Differential Equations', count: 27 },
      { id: 'math-10', title: 'Vector Algebra', topics: 'Dot & Cross Product, Projection & Unit Vectors, Area of Triangle & Parallelogram', count: 27 },
      { id: 'math-11', title: 'Three Dimensional Geometry', topics: 'Direction Cosines & Ratios, Line Equations in Space, Angle & Shortest Distance Between Lines', count: 27 },
      { id: 'math-12', title: 'Linear Programming', topics: 'Feasible Region & Corner Points, Bounded & Unbounded Optimization, LPP Formulation', count: 27 },
      { id: 'math-13', title: 'Probability', topics: "Conditional Probability, Independent Events & Multiplication Theorem, Bayes' Theorem", count: 27 },
    ],
  },
];

function collectExistingQuestionIds(dir) {
  const ids = new Set();
  if (!fs.existsSync(dir)) return ids;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      for (const id of collectExistingQuestionIds(full)) ids.add(id);
    } else if (entry.name.endsWith('.ts') && entry.name !== 'syllabus.ts' && entry.name !== 'index.ts') {
      const content = fs.readFileSync(full, 'utf8');
      for (const m of content.matchAll(/id:\s*["'`]([^"'`]+)["'`]/g)) {
        ids.add(m[1]);
      }
    }
  }
  return ids;
}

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
    raw.source === 'GUJCET PYQ Pattern' ? 'GUJCET PYQ Pattern' : 'Self-Made GUJCET 2027 Daily';

  if (
    !hasBalancedMathDelimiters(raw.question) ||
    !hasBalancedMathDelimiters(raw.explanation) ||
    opts.some((o) => !hasBalancedMathDelimiters(o))
  ) {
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

async function generateChapterBatch(apiKey, group, chapter, neededCount, existingSnippets) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;

  const prompt = `You are a strict GSEB Class 12 & GUJCET 2027 ${group.subject.toUpperCase()} exam paper setter.
Generate EXACTLY ${neededCount} distinct, crisp, mathematically verified MCQs for chapter "${chapter.id}" (${chapter.title}).
Topics to cover evenly: ${chapter.topics}.

Strict JSON rules:
- Output ONLY a valid JSON array of ${neededCount} objects (no markdown fences).
- Each object MUST match:
  {
    "chapterId": "${chapter.id}",
    "question": "...",
    "options": ["...", "...", "...", "..."],
    "correctIndex": 0,
    "explanation": "1-3 sentence solution",
    "difficulty": "Easy" | "Moderate" | "Tricky",
    "topic": "Short topic label",
    "source": "GUJCET PYQ Pattern" | "Self-Made GUJCET 2027 Daily"
  }
- Mix ~45% "GUJCET PYQ Pattern" and ~55% "Self-Made GUJCET 2027 Daily".
- Use inline LaTeX "$...$" cleanly (balanced $ pairs). Double-check arithmetic and units so correctIndex (0..3) is 100% accurate.
- All 4 options must be distinct. Avoid repeating these recent prompts: ${existingSnippets.slice(0, 6).join(' | ')}`;

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.85,
        responseMimeType: 'application/json',
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API HTTP ${res.status}: ${errText.slice(0, 300)}`);
  }

  const data = await res.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? '[]';
  const parsed = JSON.parse(rawText);
  if (!Array.isArray(parsed)) return [];

  const allowed = new Set([chapter.id]);
  const valid = [];
  for (const item of parsed) {
    const clean = validateAndNormalizeQuestion(item, allowed, group.subject);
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
  return fmt.format(new Date()); // YYYY-MM-DD in IST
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
  const existingIds = collectExistingQuestionIds(path.join(ROOT_DIR, 'src', 'data'));

  const totalPlanned = CHAPTER_GROUPS.reduce(
    (sum, g) => sum + g.chapters.reduce((s, c) => s + c.count, 0),
    0
  );

  if (dryRun) {
    console.log(
      JSON.stringify(
        {
          dryRun: true,
          istDate,
          existingQuestionCount: existingIds.size,
          plannedDailyQuestions: totalPlanned,
          chaptersCovered: CHAPTER_GROUPS.reduce((s, g) => s + g.chapters.length, 0),
          dailyModulesFound: listAllDailyModules().length,
        },
        null,
        2
      )
    );
    return;
  }

  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    console.error('Missing GEMINI_API_KEY secret. Add GEMINI_API_KEY in GitHub Repo Settings -> Secrets -> Actions.');
    process.exit(1);
  }

  // Skip if today's drop file already exists so re-runs on the same IST day stay idempotent
  const markerFile = path.join(DAILY_DIR, `drop_${compactDate}_phy.ts`);
  if (fs.existsSync(markerFile) && !args.has('--force')) {
    console.log(`Daily drop for ${istDate} already exists (${markerFile}). Skipping duplicate run.`);
    return;
  }

  const bySubject = { phy: [], chem: [], math: [] };
  const usedQuestions = new Set();

  for (const group of CHAPTER_GROUPS) {
    for (const ch of group.chapters) {
      let collected = [];
      for (let attempt = 1; attempt <= 2 && collected.length < ch.count; attempt++) {
        const remaining = ch.count - collected.length;
        try {
          const batch = await generateChapterBatch(
            apiKey,
            group,
            ch,
            remaining,
            collected.map((q) => q.question.slice(0, 60))
          );
          for (const q of batch) {
            const normQ = q.question.toLowerCase();
            if (!usedQuestions.has(normQ) && collected.length < ch.count) {
              usedQuestions.add(normQ);
              collected.push(q);
            }
          }
        } catch (err) {
          console.warn(`[WARN] Attempt ${attempt} failed for ${ch.id}:`, err.message);
        }
      }

      collected.forEach((q, idx) => {
        let seq = idx + 1;
        let candidateId = `D${compactDate}-${ch.id.toUpperCase()}-${String(seq).padStart(2, '0')}`;
        while (existingIds.has(candidateId)) {
          seq++;
          candidateId = `D${compactDate}-${ch.id.toUpperCase()}-${String(seq).padStart(2, '0')}`;
        }
        existingIds.add(candidateId);
        q.id = candidateId;
        bySubject[group.fileKey].push(q);
      });
    }
  }

  const phyCount = bySubject.phy.length;
  const chemCount = bySubject.chem.length;
  const mathCount = bySubject.math.length;
  const grandAdded = phyCount + chemCount + mathCount;

  if (grandAdded < 900) {
    console.error(`Generated only ${grandAdded} valid questions (below minimum threshold). Aborting write.`);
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
    notes: `Daily Drop (${istDate}): Added +${grandAdded.toLocaleString('en-US')} GUJCET 2027 P+C+M questions (Physics: ${phyCount}, Chemistry: ${chemCount}, Maths: ${mathCount} — PYQ Pattern & Self-Made across all 37 chapters).`,
  };
  fs.writeFileSync(path.join(DAILY_DIR, 'daily-meta.json'), JSON.stringify(meta, null, 2) + '\n', 'utf8');

  console.log(`SUCCESS: Generated +${grandAdded} questions (P:${phyCount} C:${chemCount} M:${mathCount}) for ${istDate}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
