// Programmatic, strictly in-syllabus GUJCET 2027 P+C+M question generator
// Used automatically if the cloud Gemini API hits quota, key limits, or returns fewer than target questions.
import { getExtraParametricFactories } from './parametric-pyq-bank2.mjs';

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a || 1;
}

function fmtFrac(num, den) {
  if (den === 0) return '0';
  if (num === 0) return '0';
  const sign = (num < 0) !== (den < 0) ? '-' : '';
  num = Math.abs(num);
  den = Math.abs(den);
  const g = gcd(num, den);
  const n = num / g;
  const d = den / g;
  if (d === 1) return `${sign}${n}`;
  return `${sign}\\frac{${n}}{${d}}`;
}

function makeSeededRng(seedNum) {
  let s = seedNum >>> 0 || 123456789;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function buildFourOptions(rng, correctStr, candidateWrongs) {
  const seen = new Set([correctStr]);
  const wrongs = [];
  for (const w of candidateWrongs) {
    if (w && !seen.has(w)) {
      seen.add(w);
      wrongs.push(w);
      if (wrongs.length === 3) break;
    }
  }
  let pad = 1;
  while (wrongs.length < 3) {
    const extra = `${correctStr} (${pad++})`;
    if (!seen.has(extra)) {
      seen.add(extra);
      wrongs.push(extra);
    }
  }
  const all = [correctStr, ...wrongs];
  // Fisher-Yates shuffle keeping track of correctIndex
  const order = [0, 1, 2, 3];
  for (let i = 3; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const options = order.map((idx) => all[idx]);
  const correctIndex = order.indexOf(0);
  return { options, correctIndex };
}

function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}

export function generateParametricQuestions(daySeed, targetCounts = { phy: 45, chem: 45, math: 45 }) {
  const rng = makeSeededRng(daySeed * 7919 + 17);

  const physicsFactories = [
    // phy-1: Coulomb force change
    () => {
      const f0 = pick(rng, [12, 16, 18, 24, 32, 36, 48, 54, 64, 72]);
      const qScale = pick(rng, [2, 3, 4]);
      const rScale = pick(rng, [2, 3]);
      const fNew = (f0 * qScale) / (rScale * rScale);
      const ans = `$${Number(fNew.toFixed(2))}\\text{ N}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number(((f0 * qScale) / rScale).toFixed(2))}\\text{ N}$`,
        `$${Number((f0 * qScale * rScale * rScale).toFixed(2))}\\text{ N}$`,
        `$${Number((f0 / (qScale * rScale)).toFixed(2))}\\text{ N}$`,
        `$${Number((f0 + qScale * rScale).toFixed(2))}\\text{ N}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-1',
        question: `Two point charges exert an electrostatic force of $${f0}\\text{ N}$ in air. If one charge is made $${qScale}$ times and the separation is increased to $${rScale}$ times the original distance, the new force is:`,
        options,
        correctIndex,
        explanation: `By Coulomb's law, $F \\propto \\frac{q_1 q_2}{r^2}$, so $F' = F_0 \\cdot \\frac{${qScale}}{${rScale}^2} = ${Number(fNew.toFixed(2))}\\text{ N}$.`,
        difficulty: 'Easy',
        topic: "Coulomb's Law",
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-1: Axial vs equatorial dipole field
    () => {
      const eAx = pick(rng, [24, 36, 40, 54, 64, 80, 96, 108, 128]);
      const distMult = pick(rng, [1, 2]);
      const eEq = eAx / (2 * Math.pow(distMult, 3));
      const ans = `$${eEq}\\text{ N/C}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${eAx * 2}\\text{ N/C}$`,
        `$${eAx / Math.pow(distMult, 3)}\\text{ N/C}$`,
        `$${eAx / (4 * distMult)}\\text{ N/C}$`,
        `$${eAx * distMult}\\text{ N/C}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-1',
        question: `At distance $r$ on the axial line of a short electric dipole, the electric field magnitude is $${eAx}\\text{ N/C}$. What is the electric field magnitude at distance $${distMult}r$ on its equatorial line?`,
        options,
        correctIndex,
        explanation: `For a short dipole, $E_{\\text{eq}}(r) = \\frac{E_{\\text{ax}}(r)}{2}$ and $E \\propto \\frac{1}{r^3}$, giving $E_{\\text{eq}}(${distMult}r) = \\frac{${eAx}}{2 \\cdot ${distMult}^3} = ${eEq}\\text{ N/C}$.`,
        difficulty: 'Moderate',
        topic: 'Electric Field & Dipole',
        source: 'Self-Made GUJCET 2027 Expected',
      };
    },
    // phy-2: Energy loss on connecting two capacitors
    () => {
      const c1 = pick(rng, [2, 3, 4, 6]);
      const c2 = pick(rng, [2, 4, 6, 8]);
      const v1 = pick(rng, [10, 20, 30, 40, 50]);
      const num = c1 * c2 * v1 * v1;
      const den = 2 * (c1 + c2);
      const loss = Number((num / den).toFixed(2));
      const ans = `$${loss}\\,\\mu\\text{J}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number((0.5 * c1 * v1 * v1).toFixed(2))}\\,\\mu\\text{J}$`,
        `$${Number((loss * 2).toFixed(2))}\\,\\mu\\text{J}$`,
        `$${Number((loss / 2).toFixed(2))}\\,\\mu\\text{J}$`,
        `$0\\,\\mu\\text{J}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-2',
        question: `A $${c1}\\,\\mu\\text{F}$ capacitor charged to $${v1}\\text{ V}$ is disconnected and connected in parallel to an uncharged $${c2}\\,\\mu\\text{F}$ capacitor. The electrostatic energy lost as heat is:`,
        options,
        correctIndex,
        explanation: `Energy loss $\\Delta U = \\frac{1}{2} \\frac{C_1 C_2}{C_1 + C_2}(V_1 - 0)^2 = \\frac{1}{2} \\cdot \\frac{${c1}\\times ${c2}}{${c1 + c2}} \\cdot ${v1}^2 = ${loss}\\,\\mu\\text{J}$.`,
        difficulty: 'Moderate',
        topic: 'Dielectrics & Energy',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-3: Wire stretched resistance scaling
    () => {
      const r0 = pick(rng, [4, 5, 8, 10, 12, 15, 20]);
      const n = pick(rng, [2, 3, 4, 5]);
      const rNew = r0 * n * n;
      const ans = `$${rNew}\\,\\Omega$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${r0 * n}\\,\\Omega$`,
        `$${r0 / n}\\,\\Omega$`,
        `$${r0 * n * 2}\\,\\Omega$`,
        `$${r0 * (n + 1)}\\,\\Omega$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-3',
        question: `A uniform metallic wire of resistance $${r0}\\,\\Omega$ is stretched uniformly at constant volume until its length becomes $${n}$ times its initial length. Its new resistance is:`,
        options,
        correctIndex,
        explanation: `At constant volume, $R \\propto L^2$, so $R' = n^2 R = ${n}^2 \\times ${r0} = ${rNew}\\,\\Omega$.`,
        difficulty: 'Easy',
        topic: 'Drift Velocity & Ohm Law',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-3: Terminal potential difference of cell
    () => {
      const emf = pick(rng, [6, 10, 12, 15, 18, 24]);
      const r = pick(rng, [1, 2, 3]);
      const extR = pick(rng, [4, 5, 7, 9, 11]);
      const I = emf / (extR + r);
      const V = Number((I * extR).toFixed(2));
      const ans = `$${V}\\text{ V}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${emf}\\text{ V}$`,
        `$${Number((I * r).toFixed(2))}\\text{ V}$`,
        `$${Number(((emf * extR) / (extR + 2 * r)).toFixed(2))}\\text{ V}$`,
        `$${Number((V * 0.5).toFixed(2))}\\text{ V}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-3',
        question: `A cell of EMF $${emf}\\text{ V}$ and internal resistance $${r}\\,\\Omega$ delivers current through an external $${extR}\\,\\Omega$ resistor. What is the terminal potential difference across the cell?`,
        options,
        correctIndex,
        explanation: `Current $I = \\frac{E}{R + r} = \\frac{${emf}}{${extR + r}}\\text{ A}$, so terminal voltage $V = I R = ${V}\\text{ V}$.`,
        difficulty: 'Easy',
        topic: 'Cells EMF & Internal Resistance',
        source: 'Self-Made GUJCET 2027 Expected',
      };
    },
    // phy-4: Shunt resistance for ammeter
    () => {
      const G = pick(rng, [45, 50, 90, 99, 100]);
      const n = pick(rng, [5, 10, 11, 20, 25]);
      const S = Number((G / (n - 1)).toFixed(2));
      const ans = `$${S}\\,\\Omega$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number((G / n).toFixed(2))}\\,\\Omega$`,
        `$${G * (n - 1)}\\,\\Omega$`,
        `$${Number((G / (n + 1)).toFixed(2))}\\,\\Omega$`,
        `$${G * n}\\,\\Omega$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-4',
        question: `A galvanometer of coil resistance $${G}\\,\\Omega$ is to be converted into an ammeter whose current range is $${n}$ times its full-scale deflection current $I_g$. The required parallel shunt resistance is:`,
        options,
        correctIndex,
        explanation: `For range $I = n I_g$, $S = \\frac{G}{n - 1} = \\frac{${G}}{${n - 1}} = ${S}\\,\\Omega$.`,
        difficulty: 'Moderate',
        topic: 'Galvanometer Conversion',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-5: Curie's law susceptibility
    () => {
      const t1 = pick(rng, [200, 250, 300, 400]);
      const k = pick(rng, [2, 3, 4]);
      const t2 = t1 / k;
      const chi1 = pick(rng, [1.2, 1.5, 2.0, 2.5, 3.0]);
      const chi2 = Number((chi1 * k).toFixed(2));
      const ans = `$${chi2} \\times 10^{-4}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number((chi1 / k).toFixed(2))} \\times 10^{-4}$`,
        `$${Number((chi1 * k * k).toFixed(2))} \\times 10^{-4}$`,
        `$${chi1} \\times 10^{-4}$`,
        `$${Number((chi2 + 1).toFixed(2))} \\times 10^{-4}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-5',
        question: `A paramagnetic salt follows Curie's law with magnetic susceptibility $${chi1} \\times 10^{-4}$ at $${t1}\\text{ K}$. Its susceptibility at $${t2}\\text{ K}$ will be:`,
        options,
        correctIndex,
        explanation: `By Curie's law, $\\chi \\propto \\frac{1}{T}$, so $\\chi_2 = \\chi_1 \\frac{T_1}{T_2} = ${chi1} \\times 10^{-4} \\times ${k} = ${chi2} \\times 10^{-4}$.`,
        difficulty: 'Easy',
        topic: 'Magnetic Intensity & Susceptibility',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-6: Motional EMF Blv
    () => {
      const B = pick(rng, [0.2, 0.4, 0.5, 0.8]);
      const l = pick(rng, [0.5, 1.0, 1.5, 2.0]);
      const v = pick(rng, [4, 5, 6, 8, 10]);
      const emf = Number((B * l * v).toFixed(2));
      const ans = `$${emf}\\text{ V}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number((emf * 2).toFixed(2))}\\text{ V}$`,
        `$${Number((emf / 2).toFixed(2))}\\text{ V}$`,
        `$${Number(((B * v) / l).toFixed(2))}\\text{ V}$`,
        `$${Number((B * l + v).toFixed(2))}\\text{ V}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-6',
        question: `A straight conductor of length $${l}\\text{ m}$ moves perpendicular to a uniform magnetic field of $${B}\\text{ T}$ at a steady speed of $${v}\\text{ m/s}$ perpendicular to its length. The induced motional EMF across its ends is:`,
        options,
        correctIndex,
        explanation: `Motional EMF $e = B l v = ${B} \\times ${l} \\times ${v} = ${emf}\\text{ V}$.`,
        difficulty: 'Easy',
        topic: 'Motional EMF',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-7: LCR resonance & Power factor
    () => {
      const R = pick(rng, [10, 12, 15, 20, 30, 40]);
      const diffX = pick(rng, [10, 15, 20, 30, 40]);
      const Z = Number(Math.sqrt(R * R + diffX * diffX).toFixed(2));
      const pf = Number((R / Z).toFixed(2));
      const ans = `$${pf}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number((diffX / Z).toFixed(2))}$`,
        `$1.00$`,
        `$${Number(Math.min(0.99, pf / 2).toFixed(2))}$`,
        `$${Number(Math.min(0.98, R / (R + diffX)).toFixed(2))}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-7',
        question: `In a series $LCR$ AC circuit, $R = ${R}\\,\\Omega$ and $|X_L - X_C| = ${diffX}\\,\\Omega$. What is the power factor of the circuit?`,
        options,
        correctIndex,
        explanation: `Impedance $Z = \\sqrt{R^2 + (X_L - X_C)^2} = ${Z}\\,\\Omega$, so power factor $\\cos\\phi = \\frac{R}{Z} = \\frac{${R}}{${Z}} \\approx ${pf}$.`,
        difficulty: 'Moderate',
        topic: 'Power Factor & RMS',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-8: EM wave E_0 / B_0 = c
    () => {
      const e0 = pick(rng, [30, 60, 90, 120, 150, 180, 240, 300]);
      const bVal = Number((e0 / 3).toFixed(1));
      const ans = `$${bVal} \\times 10^{-8}\\text{ T}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${bVal} \\times 10^{-6}\\text{ T}$`,
        `$${Number((bVal * 3).toFixed(1))} \\times 10^{-8}\\text{ T}$`,
        `$${bVal} \\times 10^{-10}\\text{ T}$`,
        `$${Number((bVal / 2).toFixed(1))} \\times 10^{-8}\\text{ T}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-8',
        question: `The electric field amplitude of a plane electromagnetic wave travelling in vacuum is $E_0 = ${e0}\\text{ V/m}$. Taking $c = 3 \\times 10^8\\text{ m/s}$, the corresponding magnetic field amplitude $B_0$ is:`,
        options,
        correctIndex,
        explanation: `In vacuum, $B_0 = \\frac{E_0}{c} = \\frac{${e0}}{3 \\times 10^8} = ${bVal} \\times 10^{-8}\\text{ T}$.`,
        difficulty: 'Easy',
        topic: 'E/B Ratio & Energy Density',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-9: Lenses in contact
    () => {
      const f1 = pick(rng, [10, 15, 20, 30]);
      const f2 = pick(rng, [-20, -30, -40, 20, 30, 60]);
      if (f1 + f2 === 0) {
        return {
          subject: 'physics',
          chapterId: 'phy-9',
          question: `Two thin lenses of focal lengths $+${f1}\\text{ cm}$ and $${f2}\\text{ cm}$ are kept coaxially in contact. What is the power of the combination?`,
          options: [`$0\\text{ D}$`, `$+5\\text{ D}$`, `$-5\\text{ D}$`, `$+10\\text{ D}$`],
          correctIndex: 0,
          explanation: `Net power $P = \\frac{100}{${f1}} + \\frac{100}{${f2}} = 0\\text{ D}$ (behaves like a plane glass plate).`,
          difficulty: 'Moderate',
          topic: 'Lens Maker Formula',
          source: 'Self-Made GUJCET 2027 Expected',
        };
      }
      const fEq = fmtFrac(f1 * f2, f1 + f2);
      const ans = `$${fEq}\\text{ cm}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${f1 + f2}\\text{ cm}$`,
        `$${fmtFrac(f1 + f2, f1 * f2)}\\text{ cm}$`,
        `$${fmtFrac(-f1 * f2, f1 + f2)}\\text{ cm}$`,
        `$${Math.round((f1 + Math.abs(f2)) / 2)}\\text{ cm}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-9',
        question: `Two thin coaxial lenses of focal lengths $+${f1}\\text{ cm}$ and $${f2 > 0 ? `+${f2}` : f2}\\text{ cm}$ are placed in contact. What is the equivalent focal length of the combination?`,
        options,
        correctIndex,
        explanation: `Using $\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} = \\frac{1}{${f1}} + \\frac{1}{${f2}}$, we obtain $F = ${fEq}\\text{ cm}$.`,
        difficulty: 'Easy',
        topic: 'Lens Maker Formula',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-10: YDSE fringe width
    () => {
      const lamNm = pick(rng, [400, 500, 600]);
      const D = pick(rng, [1, 1.5, 2]);
      const dMm = pick(rng, [0.5, 1, 1.5, 2]);
      const betaMm = Number(((lamNm * 1e-6 * D) / dMm).toFixed(2));
      const ans = `$${betaMm}\\text{ mm}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number((betaMm * 2).toFixed(2))}\\text{ mm}$`,
        `$${Number((betaMm / 2).toFixed(2))}\\text{ mm}$`,
        `$${Number((betaMm * 10).toFixed(2))}\\text{ mm}$`,
        `$${Number((betaMm * 0.1).toFixed(3))}\\text{ mm}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-10',
        question: `In Young's double-slit experiment using monochromatic light of wavelength $${lamNm}\\text{ nm}$, the slit separation is $${dMm}\\text{ mm}$ and the screen is placed $${D}\\text{ m}$ away. The fringe width is:`,
        options,
        correctIndex,
        explanation: `Fringe width $\\beta = \\frac{\\lambda D}{d} = \\frac{${lamNm}\\times 10^{-9} \\times ${D}}{${dMm}\\times 10^{-3}} = ${betaMm}\\text{ mm}$.`,
        difficulty: 'Easy',
        topic: "Young's Double Slit",
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-11: Photoelectric K_max
    () => {
      const ePhoton = pick(rng, [3.2, 3.8, 4.5, 5.0, 5.6, 6.2]);
      const phi = pick(rng, [1.8, 2.0, 2.1, 2.4, 2.5]);
      const kMax = Number((ePhoton - phi).toFixed(2));
      const ans = `$${kMax}\\text{ V}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number((ePhoton + phi).toFixed(2))}\\text{ V}$`,
        `$${ePhoton}\\text{ V}$`,
        `$${Number((kMax / 2).toFixed(2))}\\text{ V}$`,
        `$${phi}\\text{ V}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-11',
        question: `Photons of energy $${ePhoton}\\text{ eV}$ fall on a metal surface whose work function is $${phi}\\text{ eV}$. What stopping potential is needed to halt the most energetic photoelectrons?`,
        options,
        correctIndex,
        explanation: `By Einstein's photoelectric equation, $eV_0 = h\\nu - \\phi_0 = ${ePhoton} - ${phi} = ${kMax}\\text{ eV}$, so $V_0 = ${kMax}\\text{ V}$.`,
        difficulty: 'Easy',
        topic: 'Photoelectric Effect',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-12: Bohr orbit radius
    () => {
      const n = pick(rng, [2, 3, 4, 5]);
      const r = Number((0.53 * n * n).toFixed(2));
      const ans = `$${r}\\text{ \\AA}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number((0.53 * n).toFixed(2))}\\text{ \\AA}$`,
        `$${Number((0.53 / (n * n)).toFixed(3))}\\text{ \\AA}$`,
        `$${Number((0.53 * (n + 1) * (n + 1)).toFixed(2))}\\text{ \\AA}$`,
        `$${Number((r * 2).toFixed(2))}\\text{ \\AA}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-12',
        question: `If the first Bohr orbit radius of hydrogen is $0.53\\text{ \\AA}$, what is the radius of the $n = ${n}$ stationary orbit?`,
        options,
        correctIndex,
        explanation: `In Bohr's model, $r_n = n^2 r_1 = ${n}^2 \\times 0.53 = ${r}\\text{ \\AA}$.`,
        difficulty: 'Easy',
        topic: 'Bohr Model & Radius',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-13: Nuclear radius scaling
    () => {
      const a1 = pick(rng, [8, 27, 64]);
      const a2 = pick(rng, [27, 64, 125, 216]);
      const r1 = Math.round(Math.cbrt(a1));
      const r2 = Math.round(Math.cbrt(a2));
      const ratio = fmtFrac(r1, r2);
      const ans = `$${ratio}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${fmtFrac(a1, a2)}$`,
        `$${fmtFrac(r2, r1)}$`,
        `$${fmtFrac(r1 * r1, r2 * r2)}$`,
        `$1$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-13',
        question: `Two stable nuclei have mass numbers $A_1 = ${a1}$ and $A_2 = ${a2}$. What is the ratio of their nuclear radii $R_1 / R_2$?`,
        options,
        correctIndex,
        explanation: `Nuclear radius $R = R_0 A^{1/3}$, so $\\frac{R_1}{R_2} = \\left(\\frac{${a1}}{${a2}}\\right)^{1/3} = ${ratio}$.`,
        difficulty: 'Easy',
        topic: 'Nuclear Radius & Density',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-14: Intrinsic carrier law n_e * n_h = n_i^2
    () => {
      const ni = pick(rng, [1.5, 2.0, 2.5, 3.0]);
      const ne = pick(rng, [4.5, 5.0, 6.0, 9.0]);
      const nh = Number(((ni * ni) / ne).toFixed(2));
      const ans = `$${nh} \\times 10^{10}\\text{ m}^{-3}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number((ni / ne).toFixed(2))} \\times 10^{10}\\text{ m}^{-3}$`,
        `$${Number((ne / ni).toFixed(2))} \\times 10^{10}\\text{ m}^{-3}$`,
        `$${ni} \\times 10^{16}\\text{ m}^{-3}$`,
        `$${Number((nh * 10).toFixed(2))} \\times 10^{10}\\text{ m}^{-3}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-14',
        question: `A pure semiconductor has intrinsic carrier concentration $n_i = ${ni} \\times 10^{16}\\text{ m}^{-3}$. After pentavalent doping, the electron concentration becomes $n_e = ${ne} \\times 10^{22}\\text{ m}^{-3}$. What is the new hole concentration $n_h$?`,
        options,
        correctIndex,
        explanation: `By mass-action law, $n_e n_h = n_i^2 \\implies n_h = \\frac{(${ni} \\times 10^{16})^2}{${ne} \\times 10^{22}} = ${nh} \\times 10^{10}\\text{ m}^{-3}$.`,
        difficulty: 'Moderate',
        topic: 'Intrinsic & Extrinsic Semiconductors',
        source: 'GUJCET PYQ Pattern',
      };
    },
  ];

  const chemistryFactories = [
    // chem-1: Raoult's Law binary vapor pressure
    () => {
      const pa0 = pick(rng, [120, 150, 200, 240, 300]);
      const pb0 = pick(rng, [80, 100, 160, 400]);
      const xa = pick(rng, [0.25, 0.4, 0.5, 0.6, 0.75]);
      const xb = Number((1 - xa).toFixed(2));
      const pTot = Number((xa * pa0 + xb * pb0).toFixed(1));
      const ans = `$${pTot}\\text{ mmHg}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number((xb * pa0 + xa * pb0).toFixed(1))}\\text{ mmHg}$`,
        `$${pa0 + pb0}\\text{ mmHg}$`,
        `$${Number(((pa0 + pb0) / 2).toFixed(1))}\\text{ mmHg}$`,
        `$${Number((xa * pa0).toFixed(1))}\\text{ mmHg}$`,
      ]);
      return {
        subject: 'chemistry',
        chapterId: 'chem-1',
        question: `Two volatile liquids $A$ and $B$ form an ideal solution with $P_A^\\circ = ${pa0}\\text{ mmHg}$ and $P_B^\\circ = ${pb0}\\text{ mmHg}$ at $298\\text{ K}$. What is the total vapour pressure when mole fraction $x_A = ${xa}$?`,
        options,
        correctIndex,
        explanation: `By Raoult's law, $P_{\\text{total}} = x_A P_A^\\circ + x_B P_B^\\circ = (${xa})(${pa0}) + (${xb})(${pb0}) = ${pTot}\\text{ mmHg}$.`,
        difficulty: 'Easy',
        topic: "Raoult's Law & Azeotropes",
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-1: Colligative property van't Hoff factor
    () => {
      const salt = pick(rng, [
        { name: '\\text{CaCl}_2', iIdeal: 3 },
        { name: '\\text{K}_2\\text{SO}_4', iIdeal: 3 },
        { name: '\\text{AlCl}_3', iIdeal: 4 },
        { name: '\\text{NaCl}', iIdeal: 2 },
        { name: '\\text{K}_4[\\text{Fe(CN)}_6]', iIdeal: 5 },
      ]);
      const alphaPct = pick(rng, [60, 75, 80, 90]);
      const alpha = alphaPct / 100;
      const iActual = Number((1 + (salt.iIdeal - 1) * alpha).toFixed(2));
      const ans = `$${iActual}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${salt.iIdeal}$`,
        `$${Number((1 + salt.iIdeal * alpha).toFixed(2))}$`,
        `$${Number((salt.iIdeal * alpha).toFixed(2))}$`,
        `$${Number((iActual - 0.5).toFixed(2))}$`,
      ]);
      return {
        subject: 'chemistry',
        chapterId: 'chem-1',
        question: `What is the van't Hoff factor ($i$) for an aqueous solution of $${salt.name}$ assuming $${alphaPct}\\%$ dissociation into ions?`,
        options,
        correctIndex,
        explanation: `For an electrolyte giving $n = ${salt.iIdeal}$ ions, $i = 1 + (n - 1)\\alpha = 1 + (${salt.iIdeal - 1})(${alpha}) = ${iActual}$.`,
        difficulty: 'Moderate',
        topic: "Colligative Properties & van’t Hoff Factor",
        source: 'Self-Made GUJCET 2027 Expected',
      };
    },
    // chem-2: Standard Gibbs Energy from E^0
    () => {
      const n = pick(rng, [2, 3, 6]);
      const e0 = pick(rng, [0.5, 1.0, 1.1, 1.5, 2.0]);
      const dgKj = Number(((-n * 96.5 * e0)).toFixed(2));
      const ans = `$${dgKj}\\text{ kJ/mol}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$+${Math.abs(dgKj)}\\text{ kJ/mol}$`,
        `$${Number((dgKj / n).toFixed(2))}\\text{ kJ/mol}$`,
        `$${Number((dgKj * 2).toFixed(2))}\\text{ kJ/mol}$`,
        `$${Number((-n * 9.65 * e0).toFixed(2))}\\text{ kJ/mol}$`,
      ]);
      return {
        subject: 'chemistry',
        chapterId: 'chem-2',
        question: `A galvanic cell reaction transfers $n = ${n}$ electrons and has standard cell potential $E^\\circ_{\\text{cell}} = +${e0}\\text{ V}$. Taking $F = 96500\\text{ C/mol}$, $\\Delta_r G^\\circ$ is:`,
        options,
        correctIndex,
        explanation: `Using $\\Delta_r G^\\circ = -n F E^\\circ_{\\text{cell}} = -(${n})(96500)(${e0})\\text{ J/mol} = ${dgKj}\\text{ kJ/mol}$.`,
        difficulty: 'Moderate',
        topic: 'Nernst Equation & Cell EMF',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-2: Faraday electrolysis moles
    () => {
      const faradays = pick(rng, [2, 3, 4, 6]);
      const ion = pick(rng, [
        { sym: '\\text{Cu}^{2+}', n: 2, metal: 'Cu' },
        { sym: '\\text{Al}^{3+}', n: 3, metal: 'Al' },
        { sym: '\\text{Ag}^+', n: 1, metal: 'Ag' },
      ]);
      const moles = fmtFrac(faradays, ion.n);
      const ans = `$${moles}\\text{ mol}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${faradays * ion.n}\\text{ mol}$`,
        `$${fmtFrac(ion.n, faradays)}\\text{ mol}$`,
        `$${faradays}\\text{ mol}$`,
        `$${fmtFrac(faradays + 1, ion.n)}\\text{ mol}$`,
      ]);
      return {
        subject: 'chemistry',
        chapterId: 'chem-2',
        question: `How many moles of metallic $${ion.metal}$ are deposited at the cathode when $${faradays}\\text{ F}$ of charge is passed through an aqueous solution containing $${ion.sym}$ ions?`,
        options,
        correctIndex,
        explanation: `Since $${ion.n}\\text{ F}$ deposits $1\\text{ mol}$ of $${ion.metal}$, passing $${faradays}\\text{ F}$ deposits $\\frac{${faradays}}{${ion.n}} = ${moles}\\text{ mol}$.`,
        difficulty: 'Easy',
        topic: 'Faraday Laws & Batteries',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-3: First-order completion vs half-life
    () => {
      const tHalf = pick(rng, [10, 15, 20, 25, 30, 40]);
      const nHalves = pick(rng, [2, 3, 4]);
      const pct = Number(((1 - Math.pow(0.5, nHalves)) * 100).toFixed(2));
      const tReq = tHalf * nHalves;
      const ans = `$${tReq}\\text{ min}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${tHalf * (nHalves + 1)}\\text{ min}$`,
        `$${Math.round(tHalf * (pct / 50))}\\text{ min}$`,
        `$${tHalf}\\text{ min}$`,
        `$${tReq + tHalf}\\text{ min}$`,
      ]);
      return {
        subject: 'chemistry',
        chapterId: 'chem-3',
        question: `A first-order reaction has a half-life of $${tHalf}\\text{ min}$. How much time is required for $${pct}\\%$ of the reactant to be consumed?`,
        options,
        correctIndex,
        explanation: `Consuming $${pct}\\%$ leaves $\\left(\\frac{1}{2}\\right)^{${nHalves}}$ of reactant, which takes $${nHalves} \\times t_{1/2} = ${nHalves} \\times ${tHalf} = ${tReq}\\text{ min}$.`,
        difficulty: 'Easy',
        topic: 'Zero & First Order Half-life',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-4: Spin-only magnetic moment
    () => {
      const ion = pick(rng, [
        { label: '\\text{Ti}^{3+}', n: 1, mu: '1.73' },
        { label: '\\text{V}^{3+}', n: 2, mu: '2.83' },
        { label: '\\text{Cr}^{3+}', n: 3, mu: '3.87' },
        { label: '\\text{Mn}^{3+}', n: 4, mu: '4.90' },
        { label: '\\text{Fe}^{3+}', n: 5, mu: '5.92' },
        { label: '\\text{Ni}^{2+}', n: 2, mu: '2.83' },
        { label: '\\text{Co}^{2+}', n: 3, mu: '3.87' },
        { label: '\\text{Fe}^{2+}', n: 4, mu: '4.90' },
      ]);
      const ans = `$${ion.mu}\\text{ BM}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$1.73\\text{ BM}$`,
        `$2.83\\text{ BM}$`,
        `$3.87\\text{ BM}$`,
        `$4.90\\text{ BM}$`,
        `$5.92\\text{ BM}$`,
      ]);
      return {
        subject: 'chemistry',
        chapterId: 'chem-4',
        question: `What is the calculated spin-only magnetic moment of an aqueous $${ion.label}$ ion?`,
        options,
        correctIndex,
        explanation: `$${ion.label}$ has $n = ${ion.n}$ unpaired $3d$ electrons, so $\\mu = \\sqrt{n(n+2)} = \\sqrt{${ion.n * (ion.n + 2)}} \\approx ${ion.mu}\\text{ BM}$.`,
        difficulty: 'Easy',
        topic: 'Oxidation States & Magnetic Moment',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-5: Coordination number & AgCl precipitation
    () => {
      const item = pick(rng, [
        { formula: '[\\text{Co}(\\text{NH}_3)_6]\\text{Cl}_3', agcl: 3, cn: 6 },
        { formula: '[\\text{Co}(\\text{NH}_3)_5\\text{Cl}]\\text{Cl}_2', agcl: 2, cn: 6 },
        { formula: '[\\text{Co}(\\text{NH}_3)_4\\text{Cl}_2]\\text{Cl}', agcl: 1, cn: 6 },
        { formula: '[\\text{Pt}(\\text{NH}_3)_2\\text{Cl}_2]', agcl: 0, cn: 4 },
      ]);
      const molesComplex = pick(rng, [1, 2, 3]);
      const agclTotal = item.agcl * molesComplex;
      const ans = `$${agclTotal}\\text{ mol}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${(item.agcl + 1) * molesComplex}\\text{ mol}$`,
        `$${Math.max(0, agclTotal - 1)}\\text{ mol}$`,
        `$${molesComplex * item.cn}\\text{ mol}$`,
        `$${agclTotal + 2}\\text{ mol}$`,
      ]);
      return {
        subject: 'chemistry',
        chapterId: 'chem-5',
        question: `When $${molesComplex}\\text{ mol}$ of $${item.formula}$ is treated with excess aqueous $\\text{AgNO}_3$, how many moles of $\\text{AgCl}$ precipitate instantaneously?`,
        options,
        correctIndex,
        explanation: `Each formula unit has $${item.agcl}$ ionizable counter-ion $\\text{Cl}^-$ outside the coordination sphere, yielding $${molesComplex} \\times ${item.agcl} = ${agclTotal}\\text{ mol}$ of $\\text{AgCl}$.`,
        difficulty: 'Moderate',
        topic: 'IUPAC Naming & Isomerism',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-6/7/8/9/10: High-yield NCERT organic/biomolecule concepts
    () => {
      const scenario = pick(rng, [
        {
          ch: 'chem-6',
          topic: 'SN1 vs SN2 Mechanisms',
          q: 'Which alkyl halide reacts fastest with aqueous $\\text{KOH}$ via the $\\text{S}_\\text{N}1$ pathway?',
          a: '$(CH_3)_3C-I$',
          wrongs: ['$(CH_3)_3C-Cl$', '$CH_3CH_2-I$', '$CH_3-F$'],
          exp: 'A tertiary substrate forms the stable $3^\\circ$ carbocation and iodide ($\\text{I}^-$) is the best leaving group among halogens.',
        },
        {
          ch: 'chem-7',
          topic: 'Williamson Ether Synthesis',
          q: 'Which pair of reactants smoothly gives tert-butyl methyl ether via Williamson synthesis?',
          a: '$(CH_3)_3C-O^-\\text{Na}^+ + CH_3-Br$',
          wrongs: [
            '$CH_3-O^-\\text{Na}^+ + (CH_3)_3C-Br$',
            '$(CH_3)_3C-OH + CH_3-Cl$',
            '$CH_3-Br + (CH_3)_3C-Br$',
          ],
          exp: 'Williamson synthesis follows $\\text{S}_\\text{N}2$; using a $3^\\circ$ alkoxide with a $1^\\circ$ methyl halide avoids competing E2 elimination.',
        },
        {
          ch: 'chem-8',
          topic: 'Aldol & Cannizzaro Reactions',
          q: 'Which pair of carbonyl compounds can both give a positive iodoform test ($\\text{I}_2 / \\text{NaOH}$)?',
          a: 'Ethanal and propanone',
          wrongs: [
            'Methanal and benzaldehyde',
            'Pentan-3-one and propanal',
            'Benzophenone and ethanoic acid',
          ],
          exp: 'Only ethanal ($\\text{CH}_3\\text{CHO}$) and methyl ketones ($\\text{CH}_3\\text{CO}-$) such as propanone carry a $\\text{CH}_3\\text{CO}-$ group required for the iodoform reaction.',
        },
        {
          ch: 'chem-9',
          topic: 'Basicity Order (Gas & Aqueous)',
          q: 'In aqueous solution, which ethylamine derivative exhibits the highest $pK_a$ of its conjugate acid (strongest base)?',
          a: '$(C_2H_5)_2NH$',
          wrongs: ['$(C_2H_5)_3N$', '$C_2H_5NH_2$', '$NH_3$'],
          exp: 'Combined $+I$, solvation, and steric effects in water make secondary diethylamine $(C_2H_5)_2NH > (C_2H_5)_3N > C_2H_5NH_2 > NH_3$.',
        },
        {
          ch: 'chem-10',
          topic: 'Carbohydrates & Glycosidic Linkage',
          q: 'How many peptide linkages join $n = 4$ amino acid residues in a linear tetrapeptide molecule?',
          a: '$3$',
          wrongs: ['$4$', '$2$', '$5$'],
          exp: 'A linear chain of $n$ amino acids contains $(n - 1) = 4 - 1 = 3$ peptide ($-\\text{CO–NH}-$) linkages.',
        },
      ]);
      const { options, correctIndex } = buildFourOptions(rng, scenario.a, scenario.wrongs);
      return {
        subject: 'chemistry',
        chapterId: scenario.ch,
        question: scenario.q,
        options,
        correctIndex,
        explanation: scenario.exp,
        difficulty: 'Moderate',
        topic: scenario.topic,
        source: 'GUJCET PYQ Pattern',
      };
    },
  ];

  const mathFactories = [
    // math-1: Equivalence/Reflexive relation count
    () => {
      const n = pick(rng, [2, 3, 4]);
      const reflexiveCount = Math.pow(2, n * (n - 1));
      const ans = `$${reflexiveCount}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Math.pow(2, n * n)}$`,
        `$${Math.pow(2, n)}$`,
        `$${Math.pow(2, (n * (n + 1)) / 2)}$`,
        `$${n * n}$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-1',
        question: `If set $A$ contains $n(A) = ${n}$ elements, how many distinct reflexive relations can be defined on $A$?`,
        options,
        correctIndex,
        explanation: `All $${n}$ diagonal pairs $(a,a)$ are fixed, leaving $n^2 - n = ${n * (n - 1)}$ off-diagonal pairs free, giving $2^{${n * (n - 1)}} = ${reflexiveCount}$ reflexive relations.`,
        difficulty: 'Moderate',
        topic: 'Equivalence Relations',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-2: Principal value sum
    () => {
      const k = pick(rng, [2, 3, 4, 6]);
      const a = pick(rng, [1, -1]);
      const val = a === 1 ? `\\frac{\\pi}{${k}}` : `-\\frac{\\pi}{${k}}`;
      const expr = k === 6 ? (a === 1 ? '\\frac{1}{2}' : '-\\frac{1}{2}') : k === 4 ? (a === 1 ? '\\frac{1}{\\sqrt{2}}' : '-\\frac{1}{\\sqrt{2}}') : k === 3 ? (a === 1 ? '\\frac{\\sqrt{3}}{2}' : '-\\frac{\\sqrt{3}}{2}') : '1';
      const ans = `$${val}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${a === 1 ? `-\\frac{\\pi}{${k}}` : `\\frac{\\pi}{${k}}`}$`,
        `$\\frac{\\pi}{${k + 1}}$`,
        `$\\frac{2\\pi}{${k}}$`,
        `$0$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-2',
        question: `The principal value of $\\sin^{-1}\\left(${expr}\\right)$ in $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$ is:`,
        options,
        correctIndex,
        explanation: `Inside the principal branch $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, $\\sin\\left(${val}\\right) = ${expr}$.`,
        difficulty: 'Easy',
        topic: 'Principal Value Branch',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-3 & math-4: |k adj A| or |adj A|
    () => {
      const detA = pick(rng, [-3, -2, 2, 3, 4, 5]);
      const k = pick(rng, [2, 3]);
      const order = 3;
      const ansNum = Math.pow(k, order) * detA * detA; // |k * adj(A)| = k^3 * |A|^2
      const ans = `$${ansNum}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${k * detA * detA}$`,
        `$${Math.pow(k, order) * detA}$`,
        `$${Math.pow(detA, 2)}$`,
        `$${Math.pow(k, 2) * detA * detA}$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-4',
        question: `If $A$ is a non-singular $3 \\times 3$ square matrix with $|A| = ${detA}$, then the value of $|${k}\\,\\text{adj}(A)|$ is:`,
        options,
        correctIndex,
        explanation: `For order $n = 3$, $|${k}\\,\\text{adj}(A)| = ${k}^3 |\\text{adj}(A)| = ${Math.pow(k, 3)} |A|^{3-1} = ${Math.pow(k, 3)} (${detA})^2 = ${ansNum}$.`,
        difficulty: 'Moderate',
        topic: 'Adjoint & Inverse Properties',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-5: Continuity at jump point
    () => {
      const a = pick(rng, [2, 3, 4, 5]);
      const shift = pick(rng, [1, 2, 3, 4]);
      const kVal = 2 * a + shift;
      const ans = `$${kVal}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${a + shift}$`,
        `$${2 * a}$`,
        `$${shift}$`,
        `$${kVal + 2}$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-5',
        question: `If $f(x) = \\begin{cases} \\frac{x^2 - ${a * a}}{x - ${a}} + ${shift}, & x \\neq ${a} \\\\ k, & x = ${a} \\end{cases}$ is continuous at $x = ${a}$, then $k$ equals:`,
        options,
        correctIndex,
        explanation: `$\\lim_{x \\to ${a}} \\left((x + ${a}) + ${shift}\\right) = 2(${a}) + ${shift} = ${kVal} = k$.`,
        difficulty: 'Easy',
        topic: 'Continuity at a Point',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-6: Rate of change circle/sphere
    () => {
      const r = pick(rng, [3, 4, 5, 6, 7]);
      const dr = pick(rng, [2, 3, 4]);
      const dA = 2 * r * dr;
      const ans = `$${dA}\\pi\\text{ cm}^2/\\text{s}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${r * dr}\\pi\\text{ cm}^2/\\text{s}$`,
        `$${r * r * dr}\\pi\\text{ cm}^2/\\text{s}$`,
        `$${4 * r * dr}\\pi\\text{ cm}^2/\\text{s}$`,
        `$${2 * dr}\\pi\\text{ cm}^2/\\text{s}$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-6',
        question: `The radius of a circular ripple increases uniformly at $\\frac{dr}{dt} = ${dr}\\text{ cm/s}$. At the instant $r = ${r}\\text{ cm}$, the rate at which its area increases is:`,
        options,
        correctIndex,
        explanation: `Area $A = \\pi r^2 \\implies \\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt} = 2\\pi(${r})(${dr}) = ${dA}\\pi\\text{ cm}^2/\\text{s}$.`,
        difficulty: 'Easy',
        topic: 'Rate of Change',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-7: Odd + even definite integral
    () => {
      const a = pick(rng, [1, 2, 3]);
      const bOdd = pick(rng, [3, 5, 7]);
      const cEven = pick(rng, [3, 6, 9]);
      const ansNum = 2 * cEven * Math.pow(a, 3) / 3;
      const ans = `$${ansNum}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$0$`,
        `$${ansNum / 2}$`,
        `$${ansNum + 2 * bOdd}$`,
        `$${2 * ansNum}$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-7',
        question: `The value of the definite integral $\\int_{-${a}}^{${a}} (${bOdd}x^5 + ${cEven}x^2 + ${bOdd}\\sin x)\\,dx$ is:`,
        options,
        correctIndex,
        explanation: `The odd terms $${bOdd}x^5$ and $${bOdd}\\sin x$ integrate to $0$ over $[-${a},${a}]$, leaving $2\\int_0^{${a}} ${cEven}x^2\\,dx = ${ansNum}$.`,
        difficulty: 'Moderate',
        topic: 'Properties of Definite Integrals',
        source: 'Self-Made GUJCET 2027 Expected',
      };
    },
    // math-8: Ellipse area
    () => {
      const a = pick(rng, [3, 4, 5, 6]);
      const b = pick(rng, [2, 3, 5, 7]);
      if (a === b) return null;
      const area = a * b;
      const ans = `$${area}\\pi\\text{ sq. units}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${2 * area}\\pi\\text{ sq. units}$`,
        `$${fmtFrac(area, 2)}\\pi\\text{ sq. units}$`,
        `$${(a + b)}\\pi\\text{ sq. units}$`,
        `$${a * a}\\pi\\text{ sq. units}$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-8',
        question: `Using definite integration, the total area enclosed by the ellipse $\\frac{x^2}{${a * a}} + \\frac{y^2}{${b * b}} = 1$ is:`,
        options,
        correctIndex,
        explanation: `For $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, enclosed area $= \\pi a b = \\pi(${a})(${b}) = ${area}\\pi\\text{ sq. units}$.`,
        difficulty: 'Easy',
        topic: 'Ellipse & Circle Area',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-9: Order + Degree sum of DE
    () => {
      const pOrder = pick(rng, [2, 3]);
      const radDen = pick(rng, [2, 3, 4]);
      const powLeft = pick(rng, [1, 2]);
      const deg = radDen; // cleared power on highest derivative
      const sum = pOrder + deg;
      const ans = `$${sum}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${pOrder + 1}$`,
        `$${pOrder * deg}$`,
        `$${sum + 1}$`,
        `$${Math.max(1, sum - 2)}$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-9',
        question: `Let $m$ and $n$ be the order and degree respectively of $\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^{${powLeft}/${radDen}} = \\frac{d^${pOrder}y}{dx^${pOrder}}$. Then $m + n$ equals:`,
        options,
        correctIndex,
        explanation: `Raising both sides to power $${radDen}$ clears fractional powers, giving order $m = ${pOrder}$ and degree $n = ${deg}$, so $m + n = ${sum}$.`,
        difficulty: 'Moderate',
        topic: 'Order & Degree',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-10: Scalar projection
    () => {
      const x = pick(rng, [2, 3, 4]);
      const y = pick(rng, [-1, 1, 2]);
      const z = pick(rng, [1, 2, -2]);
      const dot = x * 1 + y * 2 + z * 2;
      const ans = `$${fmtFrac(dot, 3)}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${dot}$`,
        `$${fmtFrac(dot + 3, 3)}$`,
        `$${fmtFrac(-dot, 3)}$`,
        `$${fmtFrac(dot, 9)}$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-10',
        question: `What is the scalar projection of vector $\\vec{a} = ${x}\\hat{i} ${y >= 0 ? `+ ${y}` : `- ${Math.abs(y)}`}\\hat{j} ${z >= 0 ? `+ ${z}` : `- ${Math.abs(z)}`}\\hat{k}$ onto $\\vec{b} = \\hat{i} + 2\\hat{j} + 2\\hat{k}$?`,
        options,
        correctIndex,
        explanation: `Since $|\\vec{b}| = \\sqrt{1^2 + 2^2 + 2^2} = 3$, projection $= \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|} = \\frac{${dot}}{3} = ${fmtFrac(dot, 3)}$.`,
        difficulty: 'Easy',
        topic: 'Projection & Unit Vectors',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-11: Direction cosines check
    () => {
      const l = pick(rng, [1, 2, 3]);
      const m = pick(rng, [2, 4, 6]);
      const n = pick(rng, [2, 3, 6]);
      const norm = Math.sqrt(l * l + m * m + n * n);
      if (!Number.isInteger(norm)) {
        // Use guaranteed Pythagorean quadruple (1,2,2)->3, (2,3,6)->7, (1,4,8)->9
        const quad = pick(rng, [
          [1, 2, 2, 3],
          [2, 3, 6, 7],
          [1, 4, 8, 9],
        ]);
        const ans = `$\\left(\\frac{${quad[0]}}{${quad[3]}}, \\frac{${quad[1]}}{${quad[3]}}, \\frac{${quad[2]}}{${quad[3]}}\\right)$`;
        const { options, correctIndex } = buildFourOptions(rng, ans, [
          `$(${quad[0]}, ${quad[1]}, ${quad[2]})$`,
          `$\\left(\\frac{${quad[0]}}{${quad[3] * quad[3]}}, \\frac{${quad[1]}}{${quad[3] * quad[3]}}, \\frac{${quad[2]}}{${quad[3] * quad[3]}}\\right)$`,
          `$\\left(\\frac{${quad[2]}}{${quad[3]}}, \\frac{${quad[1]}}{${quad[3]}}, \\frac{${quad[0]}}{${quad[3]}}\\right)$`,
          `$(1, 1, 1)$`,
        ]);
        return {
          subject: 'mathematics',
          chapterId: 'math-11',
          question: `A line in space has direction ratios proportional to $(${quad[0]}, ${quad[1]}, ${quad[2]})$. Its direction cosines are:`,
          options,
          correctIndex,
          explanation: `Dividing by $\\sqrt{${quad[0]}^2 + ${quad[1]}^2 + ${quad[2]}^2} = ${quad[3]}$ yields ${ans}$.`,
          difficulty: 'Easy',
          topic: 'Direction Cosines & Ratios',
          source: 'GUJCET PYQ Pattern',
        };
      }
      const ans = `$\\left(\\frac{${l}}{${norm}}, \\frac{${m}}{${norm}}, \\frac{${n}}{${norm}}\\right)$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$(${l}, ${m}, ${n})$`,
        `$\\left(\\frac{${n}}{${norm}}, \\frac{${m}}{${norm}}, \\frac{${l}}{${norm}}\\right)$`,
        `$(${l / 2}, ${m / 2}, ${n / 2})$`,
        `$(1, 0, 0)$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-11',
        question: `Direction cosines of a line having direction ratios $(${l}, ${m}, ${n})$ are:`,
        options,
        correctIndex,
        explanation: `Magnitude $= \\sqrt{${l}^2 + ${m}^2 + ${n}^2} = ${norm}$, giving ${ans}$.`,
        difficulty: 'Easy',
        topic: 'Direction Cosines & Ratios',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-12: LPP corner point tie
    () => {
      const x1 = pick(rng, [2, 3, 4]);
      const y1 = pick(rng, [4, 5, 6]);
      const x2 = x1 + pick(rng, [3, 4]);
      const y2 = pick(rng, [1, 2]);
      const p = y1 - y2;
      const q = x2 - x1;
      const zVal = p * x1 + q * y1;
      const ans = `$${zVal}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${zVal + p}$`,
        `$${Math.max(1, zVal - q)}$`,
        `$${zVal + q}$`,
        `$${p * q}$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-12',
        question: `If the objective function $Z = ${p}x + ${q}y$ attains its optimal maximum value at two adjacent corner points $(${x1}, ${y1})$ and $(${x2}, ${y2})$ of a bounded feasible region, that maximum value is:`,
        options,
        correctIndex,
        explanation: `Evaluating $Z$ at $(${x1}, ${y1})$ gives $${p}(${x1}) + ${q}(${y1}) = ${zVal}$ (identical at $(${x2}, ${y2})$).`,
        difficulty: 'Moderate',
        topic: 'Feasible Region & Corner Points',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-13: Independent events neither occurs P(A'∩B')
    () => {
      const pA = pick(rng, [0.2, 0.3, 0.4, 0.5]);
      const pB = pick(rng, [0.2, 0.4, 0.5, 0.6]);
      const neither = Number(((1 - pA) * (1 - pB)).toFixed(2));
      const union = Number((pA + pB - pA * pB).toFixed(2));
      const ans = `$${neither}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${union}$`,
        `$${Number((pA * pB).toFixed(2))}$`,
        `$${Number((1 - pA * pB).toFixed(2))}$`,
        `$${Number(Math.max(0.01, Math.abs(pA - pB)).toFixed(2))}$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-13',
        question: `Events $A$ and $B$ are independent with $P(A) = ${pA}$ and $P(B) = ${pB}$. What is the probability that neither $A$ nor $B$ occurs?`,
        options,
        correctIndex,
        explanation: `By independence, $P(A' \\cap B') = P(A')P(B') = (1 - ${pA})(1 - ${pB}) = ${neither}$.`,
        difficulty: 'Easy',
        topic: 'Independent Events & Multiplication Theorem',
        source: 'GUJCET PYQ Pattern',
      };
    },
  ];

  const { physicsExtra, chemistryExtra, mathExtra } = getExtraParametricFactories(
    rng,
    pick,
    buildFourOptions,
    fmtFrac
  );
  const allPhy = [...physicsFactories, ...physicsExtra];
  const allChem = [...chemistryFactories, ...chemistryExtra];
  const allMath = [...mathFactories, ...mathExtra];

  const generateForSubject = (factories, target) => {
    const out = [];
    let guard = 0;
    const offset = Math.abs(daySeed) % factories.length;
    while (out.length < target && guard < target * 10) {
      const fn = factories[(offset + guard) % factories.length];
      guard++;
      const q = fn();
      if (q) out.push(q);
    }
    return out;
  };

  return {
    phy: generateForSubject(allPhy, targetCounts.phy ?? 45),
    chem: generateForSubject(allChem, targetCounts.chem ?? 45),
    math: generateForSubject(allMath, targetCounts.math ?? 45),
  };
}
